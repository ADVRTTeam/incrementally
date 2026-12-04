/* Page builders and the sample calendar. Shared by the build (server render) and the browser (hydration). */
(function (root) {
  var React = root.React;
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTH_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function nextMonday(from) {
    var d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    var add = (8 - d.getDay()) % 7 || 7;
    d.setDate(d.getDate() + add);
    return iso(d);
  }
  function weekdays(startIso) {
    var p = startIso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var out = [];
    for (var i = 0; i < 5; i++) {
      var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      out.push({ label: DAY[x.getDay()], num: String(x.getDate()), month: MONTH[x.getMonth()], monthLong: MONTH_LONG[x.getMonth()], year: x.getFullYear() });
    }
    return out;
  }

  /* Stands in for the booking tool until calendarEmbedUrl is set. Days start on the Monday after the build date,
     then move to the Monday after the visit once the page is interactive. */
  function MockCalendar(props) {
    var I = root.Incrementally;
    var startState = useState(props.start || '2026-12-07'); var start = startState[0]; var setStart = startState[1];
    var dayState = useState(1); var day = dayState[0]; var setDay = dayState[1];
    var slotState = useState(-1); var slot = slotState[0]; var setSlot = slotState[1];
    useEffect(function () { var s = nextMonday(new Date()); if (s !== start) { setStart(s); } }, []);
    var days = weekdays(start);
    var can = slot >= 0;
    var when = can ? days[day].label + ' ' + days[day].num + ' ' + days[day].month + ', ' + SLOTS[slot] : '';
    return h('div', { className: 'inc-mockcal' },
      h('div', { className: 'inc-mockcal__head' },
        h('div', { className: 'inc-mockcal__month' }, days[0].monthLong + ' ' + days[0].year),
        h('span', { className: 'inc-mockcal__tz' }, 'UK time')),
      h('div', { className: 'inc-mockcal__days', role: 'radiogroup', 'aria-label': 'Day' }, days.map(function (d, i) {
        return h(I.OptionTile, { key: i, label: d.label, hint: d.num, compact: true, selected: i === day, onSelect: function () { setDay(i); setSlot(-1); } });
      })),
      h('div', { className: 'inc-mockcal__label' }, 'Times on ' + days[day].label + ' ' + days[day].num + ' ' + days[day].month + ' (20 minutes)'),
      h('div', { className: 'inc-mockcal__slots', role: 'radiogroup', 'aria-label': 'Time' }, SLOTS.map(function (s, i) {
        return h(I.OptionTile, { key: i, label: s, compact: true, selected: i === slot, onSelect: function () { setSlot(i); } });
      })),
      can
        ? h(I.Button, { href: '/thanks/?when=' + encodeURIComponent(when), full: true, icon: 'arrow', onClick: function () { if (props.onConfirm) { props.onConfirm(when); } } }, 'Confirm ' + when)
        : h('div', { className: 'inc-btn inc-btn--ghost inc-btn--lg inc-btn--full inc-mockcal__wait', 'aria-disabled': 'true' }, h('span', null, 'Pick a day and a time')),
      h('p', { className: 'inc-mockcal__note' }, 'Sample calendar. The live booking tool goes here.'));
  }

  function landing(opts) {
    var I = root.Incrementally;
    return h(I.LandingPage, { copy: root.IncSite.copy(I), onSubmit: opts && opts.onSubmit, scrollOnStep: false });
  }
  function booking(opts) {
    var I = root.Incrementally;
    var cfg = root.INC_CONFIG || {};
    var copy = root.IncSite.copy(I);
    if (cfg.calendarEmbedUrl) { return h(I.BookingPage, { copy: copy, embedUrl: cfg.calendarEmbedUrl }); }
    return h(I.BookingPage, { copy: copy }, h(MockCalendar, { start: opts && opts.start, onConfirm: opts && opts.onConfirm }));
  }
  function thanks() {
    var I = root.Incrementally;
    var cfg = root.INC_CONFIG || {};
    return h(I.ThankYouPage, { copy: root.IncSite.copy(I), videoUrl: cfg.videoEmbedUrl || undefined, sample: true });
  }
  function notfound() {
    var I = root.Incrementally;
    var c = root.IncSite.copy(I);
    return h('div', { className: 'inc-page' },
      h(I.TopBar, { note: c.brand.topbarNote, cta: { label: 'Back to the start', href: '/' } }),
      h(I.Section, { glow: 'soft' },
        h('div', { className: 'inc-page-head inc-center' },
          h('div', null, h(I.Eyebrow, { tone: 'signal', live: true }, '404')),
          h('h1', { className: 'inc-display-2' }, 'That page isn’t here.'),
          h('p', { className: 'inc-body-lg inc-page-head__sub' }, 'The link may be old. Head back and check if we’re a fit for your leads.'),
          h('div', { style: { marginTop: '24px' } }, h(I.Button, { href: '/', icon: 'arrow' }, 'Back to the landing page')))),
      h(I.Footer, c.footer));
  }

  root.IncSite = root.IncSite || {};
  root.IncSite.MockCalendar = MockCalendar;
  root.IncSite.nextMonday = nextMonday;
  root.IncSite.pages = { landing: landing, booking: booking, thanks: thanks, notfound: notfound };
})(typeof window !== 'undefined' ? window : globalThis);
