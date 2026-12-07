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
  function postNetlifyForm(fields) {
    var body = new URLSearchParams();
    body.set('form-name', 'lead');
    Object.keys(fields).forEach(function (k) { body.set(k, fields[k] == null ? '' : String(fields[k])); });
    return fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
  }
  function sendLead(payload) {
    var tasks = [];
    if (cfg.netlifyForms !== false) {
      var flat = { name: payload.details.name, email: payload.details.email, phone: payload.details.phone, page: payload.page, submittedAt: payload.submittedAt };
      Object.keys(payload.answers || {}).forEach(function (k) { flat[k] = payload.answers[k]; });
      tasks.push(postNetlifyForm(flat).catch(function () { /* keep going */ }));
    }
    if (cfg.leadWebhook) {
      tasks.push(fetch(cfg.leadWebhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(function () { /* keep going */ }));
    }
    return Promise.all(tasks);
  }

  var opts = { start: app.getAttribute('data-start') || undefined };
  if (page === 'landing') {
    opts.onSubmit = function (data) {
      var payload = { answers: data.answers || {}, details: data.details || {}, page: window.location.href, submittedAt: new Date().toISOString() };
      try { window.sessionStorage.setItem('inc.lead', JSON.stringify(payload)); } catch (e) { /* private mode */ }
      var lead = track('Lead', { email: payload.details.email, phone: payload.details.phone, name: payload.details.name });
      return Promise.all([sendLead(payload), lead]).then(function () { window.location.assign('/book/'); });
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
