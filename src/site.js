/* Browser entry: hydrates the pre-rendered page and wires lead delivery, booking hand-off and pixel events. */
(function () {
  var I = window.Incrementally, S = window.IncSite, cfg = window.INC_CONFIG || {};
  var app = document.getElementById('app');
  if (!app || !I || !S || !window.ReactDOM) { return; }
  var page = app.getAttribute('data-page');

  function cookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function eventId() {
    try { return window.crypto.randomUUID(); } catch (e) { return 'ev-' + Date.now() + '-' + Math.random().toString(16).slice(2); }
  }
  /* Fires a Meta standard event twice with one event_id: in the browser pixel and through the Conversions API relay. */
  function track(event, userData) {
    var id = eventId();
    try { if (typeof window.fbq === 'function') { window.fbq('track', event, {}, { eventID: id }); } } catch (e) { /* no pixel */ }
    if (!cfg.metaCapiEndpoint) { return Promise.resolve(); }
    var u = userData || {};
    var payload = { event_name: event, event_id: id, event_source_url: window.location.href, user_data: { email: u.email || '', phone: u.phone || '', name: u.name || '', fbp: cookie('_fbp'), fbc: cookie('_fbc') } };
    return fetch(cfg.metaCapiEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(function () { /* never block the funnel */ });
  }
  /* Campaign attribution. First touch wins and is kept for the session, so a lead submitted after a few
     page moves still carries the parameters the ad arrived with. */
  var ATTR_KEY = 'inc.attr';
  var TAG_KEYS = [
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
    'fbclid', 'gclid', 'ttclid', 'msclkid',
    /* Meta fills these from its own dynamic parameters, so a renamed campaign still reconciles by id. */
    'fb_source', 'fb_placement', 'fb_campaign_id', 'fb_adset_id', 'fb_ad_id'
  ];
  function attribution() {
    var stored = {};
    try { stored = JSON.parse(window.sessionStorage.getItem(ATTR_KEY) || '{}') || {}; } catch (e) { /* private mode */ }
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return stored; }
    var changed = false;
    TAG_KEYS.forEach(function (k) {
      var v = params.get(k);
      if (v && !stored[k]) { stored[k] = v; changed = true; }
    });
    if (!stored.landing_page) { stored.landing_page = window.location.href; changed = true; }
    if (!stored.referrer && document.referrer) { stored.referrer = document.referrer; changed = true; }
    if (changed) { try { window.sessionStorage.setItem(ATTR_KEY, JSON.stringify(stored)); } catch (e) { /* private mode */ } }
    return stored;
  }

  /* One flat object, because that is what automation tools map cleanly onto fields. */
  function leadBody(payload) {
    var a = payload.answers || {}, d = payload.details || {}, at = payload.attribution || {};
    var body = {
      name: d.name || '', company: d.company || '', email: d.email || '', phone: d.phone || '',
      pays: a.pays || '', volume: a.volume || '', pain: a.pain || '',
      page: payload.page || '', submitted_at: payload.submittedAt || '',
      landing_page: at.landing_page || '', referrer: at.referrer || '',
      fbp: cookie('_fbp'), fbc: cookie('_fbc'),
      /* Stripped before the automation hook; the partner CRM labels each answer with its question. */
      question_labels: payload.questionLabels || {},
      answer_labels: payload.answerLabels || {}
    };
    TAG_KEYS.forEach(function (k) { body[k] = at[k] || ''; });
    return body;
  }

  function postNetlifyForm(fields) {
    var body = new URLSearchParams();
    body.set('form-name', 'lead');
    Object.keys(fields).forEach(function (k) { body.set(k, fields[k] == null ? '' : String(fields[k])); });
    return fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
  }
  function sendLead(payload) {
    var tasks = [], body = leadBody(payload);
    if (cfg.netlifyForms !== false) {
      var flat = { name: body.name, email: body.email, phone: body.phone, page: body.page, submittedAt: body.submitted_at };
      Object.keys(payload.answers || {}).forEach(function (k) { flat[k] = payload.answers[k]; });
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fb_source', 'fb_placement', 'fb_campaign_id', 'fb_adset_id', 'fb_ad_id'].forEach(function (k) { flat[k] = body[k]; });
      tasks.push(postNetlifyForm(flat).catch(function () { /* keep going */ }));
    }
    var json = JSON.stringify(body);
    if (cfg.leadEndpoint) {
      tasks.push(fetch(cfg.leadEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: json, keepalive: true }).catch(function () { /* keep going */ }));
    }
    if (cfg.leadWebhook) {
      tasks.push(fetch(cfg.leadWebhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: json, keepalive: true }).catch(function () { /* keep going */ }));
    }
    return Promise.all(tasks);
  }

  attribution(); /* record first touch on whichever page the visitor arrives at */

  var opts = { start: app.getAttribute('data-start') || undefined };
  if (page === 'landing') {
    opts.onSubmit = function (data) {
      var payload = { answers: data.answers || {}, details: data.details || {},
        questionLabels: data.questionLabels || {}, answerLabels: data.answerLabels || {},
        attribution: attribution(), page: window.location.href, submittedAt: new Date().toISOString() };
      try { window.sessionStorage.setItem('inc.lead', JSON.stringify(payload)); } catch (e) { /* private mode */ }
      var lead = track('Lead', { email: payload.details.email, phone: payload.details.phone, name: payload.details.name });
      var next = cfg.bookingUrl || '/book/'; /* '' restores the built-in /book/ then /thanks/ flow */
      return Promise.all([sendLead(payload), lead]).then(function () { window.location.assign(next); });
    };
  }
  if (page === 'booking') {
    window.addEventListener('message', function (e) {
      var d = e && e.data;
      var scheduled = d && (d.event === 'calendly.event_scheduled' || (d.type === 'hsFormCallback' && d.eventName === 'onFormSubmitted') || d.action === 'bookingSuccessful');
      if (scheduled) { window.location.assign('/thanks/'); }
    });
  }
  if (page === 'thanks') {
    /* Landing here means a call was booked: one Schedule event per browser session, with the lead's details for matching. */
    var already = false, lead = null;
    try { already = window.sessionStorage.getItem('inc.schedule') === '1'; lead = JSON.parse(window.sessionStorage.getItem('inc.lead') || 'null'); } catch (e) { /* private mode */ }
    if (!already) {
      try { window.sessionStorage.setItem('inc.schedule', '1'); } catch (e) { /* private mode */ }
      var d = (lead && lead.details) || {};
      track('Schedule', { email: d.email, phone: d.phone, name: d.name });
    }
  }

  var build = S.pages[page];
  if (!build) { return; }
  window.ReactDOM.hydrateRoot(app, build(opts));
})();
