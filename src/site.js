/* Browser entry: hydrates the pre-rendered page and wires lead delivery, booking hand-off and pixel events. */
(function () {
  var I = window.Incrementally, S = window.IncSite, cfg = window.INC_CONFIG || {};
  var app = document.getElementById('app');
  if (!app || !I || !S || !window.ReactDOM) { return; }
  var page = app.getAttribute('data-page');

  function track(event, data) {
    try { if (typeof window.fbq === 'function') { window.fbq('track', event, data || {}); } } catch (e) { /* no pixel */ }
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
      track('Lead');
      return sendLead(payload).then(function () { window.location.assign('/book/'); });
    };
  }
  if (page === 'booking') {
    opts.onConfirm = function () { track('Schedule'); };
    window.addEventListener('message', function (e) {
      var d = e && e.data;
      var scheduled = d && (d.event === 'calendly.event_scheduled' || (d.type === 'hsFormCallback' && d.eventName === 'onFormSubmitted') || d.action === 'bookingSuccessful');
      if (scheduled) { track('Schedule'); window.location.assign('/thanks/'); }
    });
  }
  if (page === 'thanks') { track('CompleteRegistration'); }

  var build = S.pages[page];
  if (!build) { return; }
  window.ReactDOM.hydrateRoot(app, build(opts));
})();
