/* @ds-bundle: {"format":4,"namespace":"Incrementally","components":[{"name":"Button"},{"name":"Wordmark"},{"name":"Mark"},{"name":"Icon"},{"name":"Eyebrow"},{"name":"Pill"},{"name":"Stat"},{"name":"TextField"},{"name":"OptionTile"},{"name":"StepBar"},{"name":"LeadForm"},{"name":"TopBar"},{"name":"Hero"},{"name":"ProofStrip"},{"name":"LogoStrip"},{"name":"HowItWorks"},{"name":"Benefits"},{"name":"DealBlock"},{"name":"Testimonial"},{"name":"FAQ"},{"name":"FinalCTA"},{"name":"StickyCTA"},{"name":"Footer"},{"name":"BookingPanel"},{"name":"VideoBlock"},{"name":"ResultsSlides"},{"name":"Dashboards"},{"name":"NextSteps"},{"name":"Section"},{"name":"LandingPage"},{"name":"BookingPage"},{"name":"ThankYouPage"}]} */
(function () {
  var React = window.React;
  if (!React) { return; }
  var h = React.createElement;
  var useState = React.useState;
  var useRef = React.useRef;
  var useEffect = React.useEffect;

  function cx() { var out = []; for (var i = 0; i < arguments.length; i++) { if (arguments[i]) { out.push(arguments[i]); } } return out.join(' '); }
  function merge(base, over) {
    if (over === undefined) { return base; }
    if (over === null) { return over; }
    if (Array.isArray(base) || Array.isArray(over)) { return over; }
    if (typeof base !== 'object' || typeof over !== 'object' || base === null) { return over; }
    var out = {}; var k;
    for (k in base) { out[k] = base[k]; }
    for (k in over) { out[k] = merge(base[k], over[k]); }
    return out;
  }

  /* ---------- Icon ---------- */
  var ICONS = {
    check: 'M5 12.5l4.5 4.5L19 7',
    quote: 'M5.5 6.5H11v5.5a4.5 4.5 0 0 1-4.5 4.5H6V14h.5a2 2 0 0 0 2-2v-.5h-3v-5Zm9 0H20v5.5a4.5 4.5 0 0 1-4.5 4.5H15V14h.5a2 2 0 0 0 2-2v-.5h-3v-5Z',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    'arrow-left': 'M19 12H5M11 18l-6-6 6-6',
    chevron: 'M6 9l6 6 6-6',
    plus: 'M12 5v14M5 12h14',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
    play: 'M8 5v14l11-7z',
    alert: 'M12 8v5M12 16h.01M10.3 3.9L2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z',
    pound: 'M15 5.5A3.5 3.5 0 0 0 9 8v4M7 12h7M6 19h12M9 12v3c0 2-1 3-2 4',
    video: 'M3 7h12v10H3zM15 10l6-3v10l-6-3'
  };
  function Icon(props) {
    var size = props.size || 20;
    var fill = props.name === 'play' || props.name === 'quote';
    return h('svg', { className: cx('inc-icon', props.className), width: size, height: size, viewBox: '0 0 24 24', fill: fill ? 'currentColor' : 'none', stroke: fill ? 'none' : 'currentColor', strokeWidth: props.strokeWidth || 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false' }, h('path', { d: ICONS[props.name] || ICONS.check }));
  }

  /* ---------- Primitives ---------- */
  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'lg';
    var ref = useRef(null);
    var shineState = useState(false); var shine = shineState[0]; var setShine = shineState[1];
    useEffect(function () {
      var el = ref.current;
      if (!el || variant !== 'primary' || props.shine === false || typeof IntersectionObserver === 'undefined') { return undefined; }
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) { if (entries[i].isIntersecting) { setShine(true); io.disconnect(); break; } }
      }, { threshold: 0.6 });
      io.observe(el);
      return function () { io.disconnect(); };
    }, [variant]);
    var cls = cx('inc-btn', 'inc-btn--' + variant, 'inc-btn--' + size, props.full && 'inc-btn--full', props.loading && 'inc-btn--loading', shine && 'inc-btn--shine', props.className);
    var inner = [
      props.iconLeft ? h(Icon, { key: 'l', name: props.iconLeft, size: 18 }) : null,
      h('span', { key: 't' }, props.children),
      props.icon ? h(Icon, { key: 'r', name: props.icon, size: 18 }) : null
    ];
    function onAnimationEnd(e) { if (e && e.animationName === 'inc-btn-shine') { setShine(false); } }
    if (props.href) { return h('a', { ref: ref, className: cls, href: props.href, onClick: props.onClick, onAnimationEnd: onAnimationEnd, 'aria-disabled': props.disabled ? 'true' : undefined }, inner); }
    return h('button', { ref: ref, className: cls, type: props.type || 'button', onClick: props.onClick, onAnimationEnd: onAnimationEnd, disabled: props.disabled || props.loading, 'aria-busy': props.loading ? 'true' : undefined }, inner);
  }

  /* The mark: the exact geometry of incrementally.io's favicon.svg (a 32-grid square outline with the dot and stem of a lowercase i), in currentColor. */
  function Mark(props) {
    var size = props.size || 24;
    return h('svg', { className: cx('inc-mark', props.className), width: size, height: size, viewBox: '0 0 32 32', 'aria-hidden': 'true', focusable: 'false' },
      props.filled ? h('rect', { width: 32, height: 32, fill: 'var(--ground)' }) : null,
      h('rect', { x: 3.5, y: 3.5, width: 25, height: 25, fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 }),
      h('circle', { cx: 16, cy: 10.5, r: 1.2, fill: 'currentColor' }),
      h('rect', { x: 15.1, y: 13.5, width: 1.8, height: 8.5, fill: 'currentColor' }));
  }
  function Wordmark(props) {
    var Tag = props.href ? 'a' : 'span';
    var lg = props.size === 'lg';
    if (props.src) {
      return h(Tag, { className: cx('inc-wordmark', 'inc-wordmark--img', lg && 'inc-wordmark--lg', props.className), href: props.href, 'aria-label': 'Incrementally' },
        h('img', { className: 'inc-wordmark__img', src: props.src, alt: 'Incrementally', width: props.width || 1037, height: props.height || 200, decoding: 'async' }));
    }
    return h(Tag, { className: cx('inc-wordmark', lg && 'inc-wordmark--lg', props.className), href: props.href, 'aria-label': 'Incrementally' },
      props.mark !== false ? h(Mark, { size: lg ? 32 : 24 }) : null,
      h('span', { className: 'inc-wordmark__text' }, 'incrementally'));
  }

  function Eyebrow(props) {
    return h('span', { className: cx('inc-eyebrow', props.tone === 'signal' && 'inc-eyebrow--signal', props.className) },
      props.live ? h('span', { className: 'inc-eyebrow__dot', 'aria-hidden': 'true' }) : null,
      props.children);
  }

  function Pill(props) {
    return h('span', { className: cx('inc-pill', props.tone && props.tone !== 'neutral' && 'inc-pill--' + props.tone, props.mono && 'inc-pill--mono', props.className) },
      props.icon ? h(Icon, { name: props.icon, size: 14 }) : null, props.children);
  }

  function Stat(props) {
    return h('div', { className: cx('inc-statblock', props.className) },
      h('div', { className: cx('inc-stat', 'inc-statblock__value', props.tone === 'ink' && 'inc-statblock__value--ink') }, props.value),
      props.label ? h('div', { className: 'inc-statblock__label' }, props.label) : null,
      props.note ? h('div', { className: 'inc-statblock__note' }, props.note) : null);
  }

  /* ---------- Form controls ---------- */
  function TextField(props) {
    var id = props.id || ('inc-f-' + props.name);
    return h('div', { className: cx('inc-field', props.error && 'inc-field--error', props.className) },
      h('label', { className: 'inc-field__label', htmlFor: id }, props.label, props.optional ? h('small', null, '(optional)') : null),
      h('input', { id: id, className: 'inc-field__input', name: props.name, type: props.type || 'text', placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue, onChange: props.onChange, onBlur: props.onBlur, autoComplete: props.autoComplete, inputMode: props.inputMode, required: props.required, 'aria-invalid': props.error ? 'true' : undefined, 'aria-describedby': props.error ? id + '-err' : (props.hint ? id + '-hint' : undefined) }),
      props.error ? h('div', { className: 'inc-field__error', id: id + '-err', role: 'alert' }, h(Icon, { name: 'alert', size: 16 }), props.error)
        : (props.hint ? h('div', { className: 'inc-field__hint', id: id + '-hint' }, props.hint) : null));
  }

  function OptionTile(props) {
    return h('button', { type: 'button', role: props.role || 'radio', 'aria-checked': props.selected ? 'true' : 'false', className: cx('inc-option', props.selected && 'inc-option--selected', props.size === 'lg' && 'inc-option--lg', props.compact && 'inc-option--compact', props.className), onClick: props.onSelect },
      props.compact ? null : h('span', { className: 'inc-option__mark', 'aria-hidden': 'true' }, h(Icon, { name: 'check', size: 14, strokeWidth: 3 })),
      h('span', { className: 'inc-option__text' }, h('span', null, props.label), props.hint ? h('span', { className: 'inc-option__hint' }, props.hint) : null));
  }

  function StepBar(props) {
    var total = props.total || 3; var current = props.current || 1; var segs = [];
    for (var i = 1; i <= total; i++) { segs.push(h('span', { key: i, className: cx('inc-stepbar__seg', i < current && 'inc-stepbar__seg--done', i === current && 'inc-stepbar__seg--current') })); }
    var text = current >= total ? (props.lastLabel || 'Nearly there') : (props.label || 'Step') + ' ' + current + ' of ' + total;
    return h('div', { className: cx('inc-stepbar', props.shimmer && 'inc-stepbar--shimmer', props.className), role: 'progressbar', 'aria-valuemin': 1, 'aria-valuemax': total, 'aria-valuenow': current, 'aria-label': text },
      h('div', { className: 'inc-stepbar__meta' }, h('span', null, text), props.note ? h('span', null, props.note) : null),
      h('div', { className: 'inc-stepbar__track' }, segs));
  }

  /* ---------- LeadForm ---------- */
  function validate(fields, values) {
    var errors = {}; var any = false;
    fields.forEach(function (f) {
      var v = (values[f.name] || '').trim();
      if (f.required !== false && !v) { errors[f.name] = f.errorRequired || 'Please add your ' + f.label.toLowerCase() + '.'; any = true; return; }
      if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { errors[f.name] = f.errorFormat || 'That email doesn’t look right.'; any = true; }
      if (f.type === 'tel' && v && v.replace(/[^0-9]/g, '').length < 10) { errors[f.name] = f.errorFormat || 'Please add a number we can call.'; any = true; }
    });
    return any ? errors : null;
  }

  function LeadForm(props) {
    var questions = props.questions || [];
    var details = props.details || { fields: [] };
    var total = questions.length + 1;
    var stepState = useState(props.step || 1);
    var step = stepState[0]; var setStep = stepState[1];
    var ansState = useState(props.answers || {});
    var answers = ansState[0]; var setAnswers = ansState[1];
    var valState = useState(props.values || {});
    var values = valState[0]; var setValues = valState[1];
    var errState = useState(props.errors || null);
    var errors = errState[0]; var setErrors = errState[1];
    var busyState = useState(false);
    var busy = busyState[0]; var setBusy = busyState[1];
    var doneState = useState(!!props.done);
    var done = doneState[0]; var setDone = doneState[1];
    var modalState = useState(!!props.modalOpen);
    var modalOpen = modalState[0]; var setModalOpen = modalState[1];
    var tickState = useState(0);
    var tick = tickState[0]; var setTick = tickState[1];
    var rootRef = useRef(null);
    var modal = props.modal !== false;
    var shineState = useState(false); var shine = shineState[0]; var setShine = shineState[1];

    useEffect(function () {
      var el = rootRef.current;
      if (!el || props.shine === false || typeof IntersectionObserver === 'undefined') { return undefined; }
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) { if (entries[i].isIntersecting) { setShine(true); io.disconnect(); break; } }
      }, { threshold: 0.5 });
      io.observe(el);
      return function () { io.disconnect(); };
    }, []);

    useEffect(function () {
      if (!(modal && modalOpen && !done) || typeof document === 'undefined') { return undefined; }
      var prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return function () { document.body.style.overflow = prev; };
    }, [modal, modalOpen, done]);

    function go(n) {
      setStep(n);
      setTick(tick + 1);
      if (modal && n > 1) { setModalOpen(true); }
      if (props.onStepChange) { props.onStepChange(n); }
      if (rootRef.current && rootRef.current.scrollIntoView && props.scrollOnStep !== false) {
        try { rootRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* noop */ }
      }
    }
    function choose(q, opt) {
      var next = merge(answers, {}); next[q.id] = opt.value !== undefined ? opt.value : opt.label;
      setAnswers(next);
      window.setTimeout(function () { go(step + 1); }, 160);
    }
    function submit(ev) {
      if (ev && ev.preventDefault) { ev.preventDefault(); }
      var errs = validate(details.fields || [], values);
      setErrors(errs);
      if (errs) { return; }
      var labels = {}, chosen = {};
      questions.forEach(function (q) {
        labels[q.id] = q.question;
        /* The stored answer is the option's value ('no'); the partner CRM should show what was
           actually clicked ('Not yet'), which is not the same thing. */
        (q.options || []).forEach(function (o) {
          if ((o.value !== undefined ? o.value : o.label) === answers[q.id]) { chosen[q.id] = o.label; }
        });
      });
      var payload = { answers: answers, details: values, questionLabels: labels, answerLabels: chosen };
      var result = props.onSubmit ? props.onSubmit(payload) : null;
      if (result && typeof result.then === 'function') {
        setBusy(true);
        result.then(function () { setBusy(false); setDone(true); }, function (e) { setBusy(false); setErrors({ _form: (e && e.message) || 'Something went wrong. Please try again.' }); });
      } else { setDone(true); }
    }

    var micro = props.micro ? h('div', { className: 'inc-form__micro' }, props.micro.map(function (m, i) { return h('span', { key: i }, h(Icon, { name: 'check', size: 14 }), m); })) : null;
    var body;

    if (done) {
      body = h('div', { className: 'inc-form__body' },
        h(Pill, { tone: 'signal', icon: 'check' }, 'Sent'),
        h('div', { className: 'inc-form__q' }, props.successTitle || 'Thanks. We’re on it.'),
        props.successBody ? h('p', { className: 'inc-muted' }, props.successBody) : null);
    } else if (step <= questions.length) {
      var q = questions[step - 1];
      body = h('div', { className: 'inc-form__body', key: q.id },
        h('div', null, h('div', { className: 'inc-form__q', id: 'inc-q-' + q.id }, q.question), q.hint ? h('div', { className: 'inc-form__hint' }, q.hint) : null),
        h('div', { className: cx('inc-option-group', q.layout === 'grid' && 'inc-option-group--2'), role: 'radiogroup', 'aria-labelledby': 'inc-q-' + q.id },
          q.options.map(function (opt, i) {
            var val = opt.value !== undefined ? opt.value : opt.label;
            return h(OptionTile, { key: i, label: opt.label, hint: opt.hint, size: q.layout === 'grid' ? 'lg' : undefined, selected: answers[q.id] === val, onSelect: function () { choose(q, opt); } });
          })),
        step > 1 ? h(Button, { variant: 'ghost', size: 'sm', iconLeft: 'arrow-left', className: 'inc-form__back', onClick: function () { go(step - 1); } }, 'Back') : null);
    } else {
      body = h('form', { className: 'inc-form__body', onSubmit: submit, noValidate: true },
        h('div', null, h('div', { className: 'inc-form__q' }, details.title || 'Where should we send it?'), details.hint ? h('div', { className: 'inc-form__hint' }, details.hint) : null),
        h('div', { className: 'inc-field-grid' }, (details.fields || []).map(function (f) {
          return h(TextField, { key: f.name, name: f.name, label: f.label, type: f.type, placeholder: f.placeholder, autoComplete: f.autoComplete, inputMode: f.inputMode, value: values[f.name] || '', error: errors && errors[f.name], onChange: function (e) { var nv = merge(values, {}); nv[f.name] = e.target.value; setValues(nv); if (errors && errors[f.name]) { var ne = merge(errors, {}); delete ne[f.name]; setErrors(ne); } } });
        })),
        errors && errors._form ? h('div', { className: 'inc-field__error', role: 'alert' }, h(Icon, { name: 'alert', size: 16 }), errors._form) : null,
        h('div', { className: 'inc-form__actions' },
          h(Button, { type: 'submit', full: true, icon: 'arrow', loading: busy }, details.submitLabel || 'Send'),
          details.consent ? h('p', { className: 'inc-form__consent' }, details.consent) : null),
        questions.length ? h(Button, { variant: 'ghost', size: 'sm', iconLeft: 'arrow-left', className: 'inc-form__back', onClick: function () { go(step - 1); } }, 'Back') : null);
    }

    var bar = !done ? h(StepBar, { key: 'sb' + tick, total: total, current: Math.min(step, total), note: props.stepNote, shimmer: tick > 0, className: 'inc-form__step' }) : null;
    var open = modal && modalOpen && !done;
    var quote = (!done && step === 1 && props.quote && props.quote.text) ? h('p', { className: 'inc-form__quote' },
      h('span', { className: 'inc-form__quote-mark', 'aria-hidden': 'true' }, '\u201C'), props.quote.text, '\u201D ',
      h('span', { className: 'inc-form__quote-who' }, props.quote.name + (props.quote.role ? ', ' + props.quote.role : ''))) : null;
    var card = h('div', { className: cx('inc-form', props.bare && 'inc-form--bare', open && 'inc-form--modal', shine && !open && 'inc-form--shine', props.className), id: open ? undefined : props.id, ref: open ? undefined : rootRef, onAnimationEnd: function (e) { if (e && e.animationName === 'inc-form-ring') { setShine(false); } } },
      body,
      bar,
      !done ? micro : null,
      quote);
    if (!open) { return card; }
    var current = step <= questions.length ? questions[step - 1].question : (details.title || 'Where should we send it?');
    function close() { setModalOpen(false); }
    return h(React.Fragment, null,
      h('div', { className: cx('inc-form', 'inc-form--ghost', props.bare && 'inc-form--bare', props.className), id: props.id, ref: rootRef, 'aria-hidden': 'true' },
        h('div', { className: 'inc-form__body' }, h('div', { className: 'inc-form__q' }, current), h(Button, { variant: 'secondary', onClick: function () { setModalOpen(true); } }, 'Continue')),
        h(StepBar, { total: total, current: Math.min(step, total), note: props.stepNote, className: 'inc-form__step' })),
      h('div', { className: 'inc-form-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': current },
        h('div', { className: 'inc-form-modal__scrim', onClick: close }),
        h('div', { className: 'inc-form-modal__panel' },
          h('button', { type: 'button', className: 'inc-form-modal__close', 'aria-label': 'Close', onClick: close }, h(Icon, { name: 'plus', size: 20 })),
          card)));
  }

  /* ---------- Layout ---------- */
  function Dashboards(props) {
    var items = props.items || [];
    return h('div', { className: cx('inc-dash-grid', props.className) }, items.map(function (d, i) {
      return h('figure', { key: i, className: 'inc-dash' },
        h('figcaption', { className: 'inc-dash__head' },
          h('div', { className: 'inc-dash__firm' }, d.firm),
          h('div', { className: 'inc-dash__meta' },
            d.period ? h('span', null, d.period) : null,
            d.signed ? h('span', { className: 'inc-dash__signed' }, d.signed + ' signed') : null)),
        h('div', { className: 'inc-dash__frame' },
          h('div', { className: 'inc-dash__scroll' },
            d.src ? h('img', { src: d.src, alt: d.alt || '', width: d.width || 1600, height: d.height || 500, loading: 'lazy', decoding: 'async' }) : null)),
        h('div', { className: 'inc-dash__hint', 'aria-hidden': 'true' }, 'Swipe to see the full dashboard \u2192'));
    }));
  }

  function Section(props) {
    var head = props.head;
    return h('section', { className: cx('inc-section', props.tone === 'raised' && 'inc-section--raised', props.tight && 'inc-section--tight', props.glow && 'inc-section--glow', props.className), id: props.id },
      props.glow ? h('div', { className: cx('inc-glow', props.glow === 'soft' && 'inc-glow--soft'), 'aria-hidden': 'true' }, h('span'), h('span')) : null,
      h('div', { className: cx('inc-container', props.narrow && 'inc-narrow') },
        head ? h('div', { className: cx('inc-section__head', head.center && 'inc-center inc-section__head--center', 'inc-copy') },
          head.eyebrow ? h('div', null, h(Eyebrow, { tone: head.eyebrowTone, live: head.live }, head.eyebrow)) : null,
          head.headline ? h('h2', { className: 'inc-display-2 inc-h' }, head.headline) : null,
          head.sub ? h('p', { className: 'inc-body-lg inc-muted' }, head.sub) : null) : null,
        props.children));
  }

  function TopBar(props) {
    return h('header', { className: cx('inc-topbar', props.className) },
      h('div', { className: 'inc-container inc-topbar__inner' },
        h(Wordmark, { href: props.logoHref || '#', src: props.logo, width: props.logoWidth, height: props.logoHeight }),
        props.note ? h('span', { className: 'inc-topbar__note' }, props.note) : null,
        props.cta ? h(Button, { size: 'sm', variant: props.cta.variant || 'primary', href: props.cta.href, onClick: props.cta.onClick }, props.cta.label) : null));
  }

  function Footer(props) {
    return h('footer', { className: cx('inc-footer', props.className) },
      h('div', { className: 'inc-container inc-footer__inner' },
        h('div', { className: 'inc-stack' }, h(Wordmark, { src: props.logo, width: props.logoWidth, height: props.logoHeight }), props.legal ? h('p', { className: 'inc-footer__legal' }, props.legal) : null),
        props.links ? h('nav', { className: 'inc-footer__links', 'aria-label': 'Footer' }, props.links.map(function (l, i) { return h('a', { key: i, href: l.href }, l.label); })) : null));
  }

  function StickyCTA(props) {
    return h('div', { className: cx('inc-sticky', props.static && 'inc-sticky--static', props.className) },
      props.note ? h('span', { className: 'inc-sticky__note' }, props.note) : null,
      h(Button, { href: props.href, onClick: props.onClick, icon: 'arrow', size: 'md' }, props.label));
  }

  /* ---------- Landing sections ---------- */
  function headlineParts(headline, highlight) {
    var text = String(headline || '');
    if (!highlight || text.indexOf(highlight) === -1) { return text; }
    var i = text.indexOf(highlight);
    var before = text.slice(0, i), after = text.slice(i + highlight.length);
    return [before || null, h('mark', { key: 'hl', className: 'inc-hl' }, highlight), after || null];
  }

  function Hero(props) {
    return h('section', { className: cx('inc-hero', props.layout === 'stack' && 'inc-hero--stack', props.className), id: props.id },
      props.glow !== false ? h('div', { className: 'inc-glow', 'aria-hidden': 'true' }, h('span'), h('span')) : null,
      h('div', { className: 'inc-container inc-hero__grid' },
        h('div', { className: 'inc-hero__copy' },
          props.eyebrow ? h('div', null, h(Eyebrow, { live: props.live !== false, tone: 'signal' }, props.eyebrow)) : null,
          h('h1', { className: 'inc-display-1' }, headlineParts(props.headline, props.highlight)),
          props.subhead ? h('p', { className: 'inc-body-lg inc-hero__sub' }, props.subhead) : null,
          props.proof && !props.proofBelow ? h('ul', { className: 'inc-hero__proof' }, props.proof.map(function (p, i) { return h('li', { key: i }, h(Icon, { name: 'check', size: 16 }), p); })) : null),
        h('div', { className: 'inc-hero__form' }, props.children,
          props.image ? h('div', { className: 'inc-hero__media' }, h('img', { src: props.image.src || props.image, alt: props.image.alt || '', loading: 'lazy' })) : null),
        props.proof && props.proofBelow ? h('ul', { className: 'inc-hero__proof' }, props.proof.map(function (p, i) { return h('li', { key: i }, h(Icon, { name: 'check', size: 16 }), p); })) : null));
  }

  function ProofStrip(props) {
    return h('div', { className: cx('inc-proof', props.className) }, (props.items || []).map(function (s, i) {
      return h('div', { key: i, className: 'inc-proof__item' }, h(Stat, { value: s.value, label: s.label, note: s.note, tone: s.tone }));
    }));
  }

  function LogoStrip(props) {
    var logos = props.logos || [];
    var reps = Math.max(1, Math.ceil(8 / Math.max(1, logos.length)));
    var half = []; for (var r = 0; r < reps; r++) { logos.forEach(function (l) { half.push(l); }); }
    var all = half.concat(half);
    return h('div', { className: cx('inc-logos', props.className) },
      props.label ? h(Eyebrow, null, props.label) : null,
      logos.length ? h('div', { className: 'inc-logos__marquee' },
        h('ul', { className: 'inc-logos__track', style: { animationDuration: (props.seconds || Math.round(half.length * 3.2)) + 's' } }, all.map(function (l, i) {
          var dup = i >= half.length;
          return h('li', { key: i, 'aria-hidden': dup ? 'true' : undefined }, h('img', { src: l.src, alt: dup ? '' : l.alt,
            loading: dup ? 'lazy' : 'eager', decoding: 'async', fetchPriority: 'low',
            width: l.w, height: l.h, style: l.h ? { '--lh': l.h } : undefined }));
        }))) : null,
      props.note ? h('p', { className: 'inc-logos__note' }, props.note) : null);
  }

  function HowItWorks(props) {
    var list = h('ol', { className: cx('inc-steps', !props.image && props.className) }, (props.steps || []).map(function (s, i) {
      return h('li', { key: i, className: 'inc-steps__item' },
        h('span', { className: 'inc-steps__num', 'aria-hidden': 'true' }, '0' + (i + 1)),
        h('div', null, h('h3', { className: 'inc-h2 inc-steps__title' }, s.title), h('p', { className: 'inc-steps__body' }, s.body)));
    }));
    if (!props.image) { return list; }
    return h('div', { className: cx('inc-how', 'inc-how--media', props.className) },
      h('div', { className: 'inc-how__media' }, h('img', { src: props.image, alt: props.imageAlt || '', loading: 'lazy' })),
      list);
  }

  function Benefits(props) {
    var img = props.image;
    return h('div', { className: cx('inc-benefits', props.mediaRight && 'inc-benefits--media-right', props.className) },
      img ? h('div', { className: 'inc-benefits__media' }, img.src ? h('img', { src: img.src, alt: img.alt || '', loading: 'lazy' }) : null) : null,
      h('ul', { className: 'inc-benefits__list' }, (props.items || []).map(function (b, i) {
        return h('li', { key: i, className: 'inc-benefits__item' },
          h(Icon, { name: b.icon || 'check', size: 22 }),
          h('div', null, h('h3', { className: 'inc-h2 inc-benefits__title' }, b.title), h('p', { className: 'inc-benefits__body' }, b.body)));
      })));
  }

  function DealBlock(props) {
    var a = props.aside;
    return h('div', { className: cx('inc-deal', props.className) },
      h('div', { className: 'inc-stack' },
        props.eyebrow ? h('div', null, h(Eyebrow, null, props.eyebrow)) : null,
        h('h2', { className: 'inc-display-2' }, props.headline),
        props.body ? h('p', { className: 'inc-body-lg inc-muted' }, props.body) : null,
        props.terms ? h('ul', { className: 'inc-deal__terms' }, props.terms.map(function (t, i) { return h('li', { key: i }, h(Icon, { name: 'check', size: 20 }), t); })) : null,
        props.cta ? h('div', { className: 'inc-btn-row' }, h(Button, { href: props.cta.href, onClick: props.cta.onClick, icon: 'arrow' }, props.cta.label)) : null),
      a ? h('div', { className: 'inc-deal__aside' },
        a.eyebrow ? h(Eyebrow, null, a.eyebrow) : null,
        h(Stat, { value: a.value, label: a.label, note: a.note })) : null);
  }

  function Testimonial(props) {
    return h('figure', { className: cx('inc-quote', props.className) },
      h('blockquote', { className: 'inc-quote__text' }, props.quote),
      h('figcaption', { className: 'inc-quote__who' },
        h('span', { className: 'inc-quote__avatar', 'aria-hidden': 'true' }, props.avatar ? h('img', { src: props.avatar, alt: '' }) : (props.initials || '')),
        h('span', null, h('div', { className: 'inc-quote__name' }, props.name), props.role ? h('div', { className: 'inc-quote__role' }, props.role) : null)));
  }

  function FAQ(props) {
    var openState = useState(props.defaultOpen === undefined ? 0 : props.defaultOpen);
    var open = openState[0]; var setOpen = openState[1];
    if (props.layout === 'cards') {
      return h('div', { className: cx('inc-faq', 'inc-faq--cards', props.className) }, (props.items || []).map(function (it, i) {
        return h('article', { key: i, className: 'inc-faq__card' },
          h(Icon, { name: 'quote', size: 28, className: 'inc-faq__quote' }),
          h('h3', { className: 'inc-h2 inc-faq__card-q' }, it.q),
          h('p', { className: 'inc-faq__card-a' }, it.a));
      }));
    }
    return h('div', { className: cx('inc-faq', props.className) }, (props.items || []).map(function (it, i) {
      var isOpen = open === i;
      return h('div', { key: i, className: cx('inc-faq__item', isOpen && 'inc-faq__item--open') },
        h('button', { type: 'button', className: 'inc-faq__q', 'aria-expanded': isOpen ? 'true' : 'false', 'aria-controls': 'inc-faq-' + i, onClick: function () { setOpen(isOpen ? -1 : i); } }, h('span', null, it.q), h(Icon, { name: 'plus', size: 20 })),
        h('div', { className: 'inc-faq__a', id: 'inc-faq-' + i }, it.a));
    }));
  }

  function FinalCTA(props) {
    return h('div', { className: cx('inc-page-head inc-center', props.className) },
      props.eyebrow ? h('div', null, h(Eyebrow, null, props.eyebrow)) : null,
      h('h2', { className: 'inc-display-2' }, props.headline),
      props.subhead ? h('p', { className: 'inc-body-lg inc-page-head__sub' }, props.subhead) : null,
      h('div', { className: 'inc-btn-row', style: { justifyContent: 'center' } }, h(Button, { href: props.href, onClick: props.onClick, icon: 'arrow' }, props.label)));
  }

  /* ---------- Funnel pages 2 and 3 ---------- */
  function BookingPanel(props) {
    var embed = props.children || (props.embedUrl ? h('iframe', { src: props.embedUrl, title: props.embedTitle || 'Book a call', loading: 'lazy' })
      : h('div', { className: 'inc-booking__placeholder' }, h(Icon, { name: 'calendar', size: 28 }), h('span', null, props.placeholder || 'Calendar embed')));
    return h('div', { className: cx('inc-booking', props.className) },
      h('div', { className: 'inc-booking__side' },
        h('div', { className: 'inc-page-head' },
          props.eyebrow ? h('div', null, h(Eyebrow, { tone: 'signal', live: true }, props.eyebrow)) : null,
          h('h1', { className: 'inc-display-2' }, props.headline),
          props.subhead ? h('p', { className: 'inc-body-lg inc-page-head__sub' }, props.subhead) : null,
          props.meta ? h('div', { className: 'inc-hero__proof', style: { display: 'flex' } }, props.meta.map(function (m, i) { return h('span', { key: i, style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } }, h(Icon, { name: m.icon || 'check', size: 16 }), m.text); })) : null),
        props.reassurance ? h('ul', { className: 'inc-booking__reassure' }, props.reassurance.map(function (r, i) { return h('li', { key: i }, h(Icon, { name: 'check', size: 18 }), r); })) : null),
      h('div', { className: 'inc-booking__embed' }, embed));
  }

  function VideoBlock(props) {
    var playState = useState(false); var playing = playState[0]; var setPlaying = playState[1];
    var frame;
    if (playing && props.embedUrl) { frame = h('iframe', { src: props.embedUrl + (props.embedUrl.indexOf('?') > -1 ? '&' : '?') + 'autoplay=1', title: props.title || 'Video', allow: 'autoplay; fullscreen; picture-in-picture', allowFullScreen: true }); }
    else if (playing && props.src) { frame = h('video', { src: props.src, controls: true, autoPlay: true, playsInline: true }); }
    else {
      frame = [props.poster ? h('img', { key: 'p', src: props.poster, alt: '' }) : null,
        h('button', { key: 'b', type: 'button', className: 'inc-video__play', 'aria-label': 'Play: ' + (props.title || 'video'), onClick: function () { setPlaying(true); if (props.onPlay) { props.onPlay(); } } }, h('span', null, h(Icon, { name: 'play', size: 28 }))),
        props.duration ? h(Pill, { key: 'd', mono: true, className: 'inc-video__duration', tone: 'solid' }, props.duration) : null];
    }
    return h('div', { className: cx('inc-video', props.className) },
      (props.eyebrow || props.title) ? h('div', { className: 'inc-page-head' }, props.eyebrow ? h('div', null, h(Eyebrow, null, props.eyebrow)) : null, props.title ? h('h2', { className: 'inc-h1' }, props.title) : null) : null,
      h('div', { className: 'inc-video__frame' }, frame),
      props.caption ? h('p', { className: 'inc-video__caption' }, props.caption) : null);
  }

  function ResultsSlides(props) {
    var trackRef = useRef(null);
    var idxState = useState(0); var idx = idxState[0]; var setIdx = idxState[1];
    var slides = props.slides || [];
    function scrollTo(i) {
      var el = trackRef.current; if (!el) { return; }
      var n = Math.max(0, Math.min(slides.length - 1, i)); setIdx(n);
      var card = el.children[n]; if (card) { el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' }); }
    }
    function onScroll() {
      var el = trackRef.current; if (!el || !el.children.length) { return; }
      var w = el.children[0].offsetWidth + 12; setIdx(Math.round(el.scrollLeft / w));
    }
    return h('div', { className: cx('inc-results', props.className) },
      h('div', { className: 'inc-results__track', ref: trackRef, onScroll: onScroll }, slides.map(function (s, i) {
        return h('article', { key: i, className: 'inc-results__card' },
          h('div', { className: 'inc-results__firm' }, h('div', null, h('strong', null, s.firm), s.region ? h('span', null, ' · ' + s.region) : null), props.sample ? h(Pill, { mono: true }, 'Example') : null),
          h('div', { className: 'inc-results__nums' },
            h('div', { className: 'inc-results__num' }, h('span', { className: 'inc-stat inc-muted' }, s.before.value), h('small', null, s.before.label)),
            h(Icon, { name: 'arrow', size: 24, className: 'inc-results__arrow' }),
            h('div', { className: 'inc-results__num' }, h('span', { className: 'inc-stat inc-signal' }, s.after.value), h('small', null, s.after.label))),
          s.quote ? h('p', { className: 'inc-results__quote' }, s.quote) : null);
      })),
      slides.length > 1 ? h('div', { className: 'inc-results__nav' },
        h('div', { className: 'inc-results__dots', 'aria-hidden': 'true' }, slides.map(function (s, i) { return h('span', { key: i, className: i === idx ? 'is-active' : '' }); })),
        h('div', { className: 'inc-results__arrows' },
          h('button', { type: 'button', 'aria-label': 'Previous', onClick: function () { scrollTo(idx - 1); } }, h(Icon, { name: 'arrow-left', size: 18 })),
          h('button', { type: 'button', 'aria-label': 'Next', onClick: function () { scrollTo(idx + 1); } }, h(Icon, { name: 'arrow', size: 18 })))) : null);
  }

  function NextSteps(props) {
    return h('ol', { className: cx('inc-next', props.className) }, (props.steps || []).map(function (s, i) {
      return h('li', { key: i, className: cx('inc-next__item', s.done && 'inc-next__item--done') },
        h('span', { className: 'inc-next__dot', 'aria-hidden': 'true' }, s.done ? h(Icon, { name: 'check', size: 14, strokeWidth: 3 }) : String(i + 1)),
        h('div', null, s.when ? h('div', { className: 'inc-next__when' }, s.when) : null, h('h2', { className: 'inc-h2 inc-next__title' }, s.title), s.body ? h('p', { className: 'inc-next__body' }, s.body) : null));
    }));
  }

  /* ---------- Default copy (the "shared leads" angle) ---------- */
  var COPY = {
    brand: {
      legalName: 'Incrementally AI Limited',
      logo: '',
      topbarNote: 'The outsourced sales team for building surveyors',
      topbarCta: { label: 'Check if we’re a fit', href: '#fit' }
    },
    landing: {
      hero: {
        layout: 'stack',
        eyebrow: 'For UK building surveyors',
        headline: 'You only pay when the survey is booked',
        highlight: 'booked',
        subhead: 'We call all of your leads within five minutes, quote them properly and book the survey in your diary. No retainer, no risk, no upfront fees.',
        proofBelow: true,
        proof: ['Nothing to pay if the survey cancels', '13–25% of leads become instructions (industry average: 5%)', 'Every lead called in under 5 minutes', '40+ UK surveying firms already with us']
      },
      form: {
        questions: [
          { id: 'pays', question: 'Do you currently pay for leads from comparison sites?', hint: 'Quote-matching sites, directories or any feed you pay per lead for.', layout: 'grid', options: [{ label: 'Yes', value: 'yes' }, { label: 'Not yet', value: 'no' }] },
          { id: 'volume', question: 'Roughly how many leads do you get a month?', layout: 'stack', options: [{ label: 'Under 20' }, { label: '20 to 50' }, { label: '50 to 150' }, { label: 'More than 150' }] },
          { id: 'pain', question: 'What’s the biggest problem right now?', layout: 'stack', options: [{ label: 'We’re slow to call them back' }, { label: 'We call, but they’ve already booked elsewhere' }, { label: 'No time to chase them while we’re on site' }, { label: 'We’re not getting enough enquiries' }, { label: 'Something else' }] }
        ],
        quote: { text: 'We have doubled our sales conversion rate, and the business is growing thanks to Incrementally.', name: 'Martin Dennis', role: 'Kingsley Surveyors' },
        details: {
          title: 'Nearly there. Where can we reach you?',
          hint: 'We’ll be in touch to show you how many more surveys you could be booking from the leads you already pay for.',
          fields: [
            { name: 'name', label: 'Your name', autoComplete: 'name', placeholder: 'Jane Smith' },
            { name: 'company', label: 'Company name', autoComplete: 'organization', placeholder: 'Smith Surveyors Ltd' },
            { name: 'email', label: 'Work email address', type: 'email', autoComplete: 'email', inputMode: 'email', placeholder: 'jane@yourfirm.co.uk' },
            { name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '07700 900000' }
          ],
          submitLabel: 'Proceed to next step',
          consent: 'By continuing you agree to be contacted about your enquiry. No newsletters, no list. See our privacy policy.'
        },
        micro: ['Takes 30 seconds', 'No retainer', 'Pay on results'],
        successTitle: 'Thanks. Taking you to the calendar.',
        successBody: 'Pick a time that suits you on the next page.'
      },
      logos: {
        label: 'Trusted by',
        note: '40+ surveying firms already with the team',
        logos: [
          { src: '/_blob/f2d8060ffec832ec65449b21b8c67fd6', alt: 'PW Surveyors' },
          { src: '/_blob/6dbc9b5b8168579b390217e6c3653432', alt: 'Kingsley Surveyors' },
          { src: '/_blob/a8637b4033b2c194ffb005f94f151b76', alt: 'Farrow & Gould' }
        ]
      },
      proof: [
        { value: '40+', label: 'Surveyors already trust us to deliver', note: 'Firms across the UK already running their leads through us.' },
        { value: '5 min', label: 'Or less to the first call', note: 'A trained closer rings every lead inside five minutes, then chases it for at least two weeks.' },
        { value: '13–25%', label: 'Of leads turned into instructions', note: 'Across the surveyors we work for. The industry average is around 5%.' }
      ],
      how: {
        eyebrow: 'How it works',
        headline: 'Plug us into the leads you already pay for.',
        image: '/_blob/63d584f40394ebd2914ba41f891f977e',
        imageAlt: 'A member of the team on a call, booking a survey into a surveyor’s calendar',
        steps: [
          { title: 'We take the feed', body: 'Your comparison-site leads land with our team the moment they come in. Nothing changes on your side.' },
          { title: 'We call first', body: 'A trained closer is on the phone in under 5 minutes, and every lead is chased for at least two weeks before we call it lost. On a shared lead, first to call wins.' },
          { title: 'It lands in your diary', body: 'We quote, confirm and book the survey into your calendar, then send a handover email with the customer, property and agent details. You turn up and do the job.' }
        ]
      },
      benefits: {
        eyebrow: 'Why surveyors use us',
        headline: 'More surveys from the same lead spend. Without living on the phone.',
        items: [
          { icon: 'bolt', title: 'First to call, every time', body: 'Shared leads go to whoever gets there first. We get there in minutes, even when you’re mid-survey.' },
          { icon: 'calendar', title: 'Booked, not just answered', body: 'We don\u2019t hand you a warm lead to chase. A closer quotes it properly (surveyors with the team see up to 22% higher price per job) and confirms the survey in your calendar.' },
          { icon: 'phone', title: 'Off the phone, on the job', body: 'No more pulling over to return a missed call. Your day stays on site. The team does the rest.' },
          { icon: 'pound', title: 'Pay only for work that completes', body: 'No retainer, no set-up fee. A percentage of each survey you complete, invoiced after the job. If it cancels, there is nothing to pay.' }
        ],
        image: { src: '/_blob/2c79ccda551eb3493f9accc62a372f55', alt: 'A building surveyor on a residential job site' }
      },
      deal: {
        eyebrow: 'The deal',
        headline: 'No retainer. No upfront fees. A cut of the work we win you.',
        body: 'We only make money when you do, so we only take on firms where the numbers work. If your lead flow isn’t a fit, we’ll tell you on the first call.',
        terms: ['No set-up fee or monthly retainer', 'Straightforward terms, agreed up front', 'A fixed percentage of each survey you complete', 'Invoiced after the job, not before', 'Nothing to pay if the survey cancels'],
        aside: { eyebrow: 'Cost to start today', value: '£0', label: 'Nothing up front. Nothing monthly.', note: 'You pay a percentage of each survey you complete, invoiced after the job. If a booking cancels, you pay nothing. The percentage is agreed on the call and written into a one-page agreement.' },
        cta: { label: 'Check if we’re a fit', href: '#fit' }
      },
      dashboards: {
        eyebrow: 'Real numbers',
        headline: 'Three firms. One month each. \u00a325.9k of signed work.',
        sub: 'Screenshots from our reporting dashboard. Each one covers a single 30-day window, and \u201cvalue signed\u201d is the work booked into that firm\u2019s diary.',
        items: [
          { key: 'kingsley', firm: 'Kingsley Surveyors', period: '1\u201330 Sep 2026', signed: '\u00a38.6k', alt: 'Reporting dashboard for Kingsley Surveyors, 1 to 30 September 2026: 75 deals created, \u00a38.6k value signed from 10 deals won, \u00a3856 average deal size, one minute average response time.' },
          { key: 'pw', firm: 'PW Surveyors', period: '1\u201331 Oct 2026', signed: '\u00a37.0k', alt: 'Reporting dashboard for PW Surveyors, 1 to 31 October 2026: 26 deals created, \u00a37.0k value signed from 5 deals won, \u00a31.4k average deal size, eleven minutes average response time.' },
          { key: 'allan-henderson', firm: 'Allan Henderson Building Surveyor Limited', period: '1\u201330 Nov 2026', signed: '\u00a310.3k', alt: 'Reporting dashboard for Allan Henderson Building Surveyor Limited, 1 to 30 November 2026: 136 deals created, \u00a310.3k value signed from 13 deals won, \u00a3792 average deal size, one minute average response time.' }
        ]
      },
      testimonials: [
        { quote: 'Since May I\u2019ve not had to chase a single enquiry. Cam\u2019s team pick up the phone, have the whole conversation and get terms signed. \u2026 16 instructions since May, and I\u2019ve not done any selling on one of them.', avatar: '/_blob/30ec25896472913663553e9ddc35d0d1', name: 'Mike Perring', role: 'PW Surveyors', initials: 'MP' },
        { quote: 'We are very impressed with the work Cam and his team have put into converting leads into sales. We have doubled our sales conversion rate, and the business is growing thanks to Incrementally.', avatar: '/_blob/0407975bb88dbdb0f027ebe3f2899fb9', name: 'Martin Dennis', role: 'Kingsley Surveyors', initials: 'MD' },
        { quote: 'Followed up all surveying leads quickly and kept me advised of progress. Confirmed jobs were handed over expeditiously and feedback from my clients was good.', name: 'Steven Pollock', role: 'Trustpilot review, August 2026', initials: 'SP' },
        { quote: 'So straight forward, easy to talk with and so warm and friendly. They have helped my business no end and I feel genuinely excited about the road ahead with them. Highly recommend.', name: 'Anthony Dixon', role: 'Trustpilot review, October 2026', initials: 'AD' },
        { quote: 'Great people to do business with. Would highly recommend them to grow your business.', avatar: '/_blob/07aa4edf05d38cbbf2d0c86eaddbf303', name: 'Graham Eaton', role: 'Property Surveying Services', initials: 'GE' }
      ],
      faq: {
        eyebrow: 'Questions',
        headline: 'Things surveyors ask before they start.',
        items: [
          { q: 'Our leads are technical. Can a generalist handle them?', a: 'The team only works with RICS residential and party wall surveyors, so the first call is familiar ground. Anything genuinely technical is handed to you in the handover email before a number is given.' },
          { q: 'What does it cost?', a: 'Nothing up front: no set-up fee, no retainer. We take a commission on each survey you complete, so we are paid on outcome only.' },
          { q: 'What if a survey you book for us cancels?', a: 'Then you pay nothing. The fee is triggered by the job completing, not by it going in the diary, and we invoice after the work is done. A cancelled or withdrawn survey costs you nothing.' },
          { q: 'Am I tied into a long contract?', a: 'No. We work on a simple agreement with straightforward terms, and we only get paid on surveys you actually complete. If it isn\u2019t delivering, it isn\u2019t costing you.' },
          { q: 'What about leads that come by phone, not email?', a: 'Calls route to the team in the hours your leads come in, and leads without a phone number are chased by email. Every lead is followed up for at least two weeks before we call it lost.' },
          { q: 'What if the prospect asks about pricing we haven\u2019t set?', a: 'We quote from the price list you give us. Anything outside it goes to you before a figure is quoted.' },
          { q: 'Won\u2019t this feel impersonal?', a: 'Each lead gets a real conversation, not a script, and you get a handover email with the customer, the property and the estate agent so the job starts warm.' }
        ]
      },
      finalCta: { eyebrow: 'Ready?', headline: 'Let us show you how many more surveys you could be booking.', subhead: 'Three quick questions, then your details. We’ll show you how much more you could be converting.', label: 'Check if we’re a fit', href: '#fit' },
      sticky: { label: 'Check if we’re a fit', href: '#fit', note: 'Three questions. No retainer.' }
    },
    booking: {
      eyebrow: 'Step 2 of 3',
      headline: 'Great, you sound like a good fit.',
      subhead: 'Let’s get you booked in. Pick a 20-minute slot and we’ll walk you through how the team would run your leads.',
      meta: [{ icon: 'clock', text: '20 minutes' }, { icon: 'phone', text: 'Phone or video, your call' }],
      reassurance: ['No deck, no pitch. We look at your lead flow and tell you straight whether it works.', 'Bring rough numbers: leads a month and what you charge for a typical survey.', 'If it’s not a fit, we’ll say so on the call.'],
      placeholder: 'Calendar embed goes here (Calendly, Cal.com, HubSpot Meetings or TidyCal).'
    },
    thanks: {
      eyebrow: 'Step 3 of 3',
      headline: 'You’re booked. Thanks for your enquiry.',
      subhead: 'Here’s what happens between now and the call.',
      next: [
        { when: 'Now', title: 'Calendar invite on its way', body: 'Check your inbox for the invite and a short note from us. Accept it so it’s in your diary.', done: true },
        { when: 'Before the call', title: 'We look at your lead sources', body: 'We check how your comparison-site leads arrive so we can talk specifics, not generalities.' },
        { when: 'On the call', title: 'We map your numbers', body: 'Leads a month, your conversion today, what we’d expect to book, and the percentage. Then a start date if it works.' }
      ],
      video: { eyebrow: 'A quick hello', title: 'Two minutes from the founders', poster: '/_blob/73c880cbf2df515e97c99d7cbb94bc85', caption: 'What the team does, how a lead moves from comparison site to your calendar, and what to expect on the call.', duration: '2:10' },
      results: {
        eyebrow: 'What it looks like working',
        headline: 'Results from surveyors working with the team.',
        sub: '',
        slides: [
          { firm: '[Firm A]', region: '[Region]', before: { value: '12', label: 'surveys a month before' }, after: { value: '31', label: 'surveys a month after' }, quote: '[One line from the surveyor.]' },
          { firm: '[Firm B]', region: '[Region]', before: { value: '6h', label: 'a week on the phone before' }, after: { value: '0h', label: 'a week on the phone after' }, quote: '[One line from the surveyor.]' },
          { firm: '[Firm C]', region: '[Region]', before: { value: '4h', label: 'to first call, on average' }, after: { value: '6m', label: 'to first call, on average' }, quote: '[One line from the surveyor.]' }
        ]
      }
    },
    footer: {
      links: [{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }, { label: 'Contact', href: '#' }],
      legal: '© Incrementally AI Limited, The Stables, Ambarrow Farm Courtyard, Sandhurst, Berkshire GU47 8JE. Figures quoted are across firms working with the team and vary by lead source and region.'
    }
  };

  /* ---------- Pages ---------- */
  function LandingPage(props) {
    var c = merge(COPY, props.copy || {});
    var L = c.landing;
    return h('div', { className: cx('inc-page', props.sticky !== false && 'inc-page--sticky', props.className) },
      h(TopBar, { note: c.brand.topbarNote, cta: c.brand.topbarCta, logo: c.brand.logo }),
      h(Hero, { eyebrow: L.hero.eyebrow, headline: L.hero.headline, highlight: L.hero.highlight, subhead: L.hero.subhead, proof: L.hero.proof, proofBelow: L.hero.proofBelow, image: L.hero.image, layout: L.hero.layout },
        h(LeadForm, merge(L.form, { id: 'fit', onSubmit: props.onSubmit, scrollOnStep: props.scrollOnStep }))),
      L.logos ? h(Section, { tight: true }, h(LogoStrip, L.logos)) : null,
      h(Section, { tight: true }, h(ProofStrip, { items: L.proof })),
      h(Section, { id: 'how', head: { eyebrow: L.how.eyebrow, headline: L.how.headline } }, h(HowItWorks, { steps: L.how.steps, image: L.how.image, imageAlt: L.how.imageAlt })),
      h(Section, { tone: 'raised', head: { eyebrow: L.benefits.eyebrow, headline: L.benefits.headline } }, h(Benefits, { items: L.benefits.items, image: props.image || L.benefits.image, mediaRight: true })),
      L.dashboards && L.dashboards.items && L.dashboards.items.length ? h(Section, { id: 'results', head: { eyebrow: L.dashboards.eyebrow, headline: L.dashboards.headline, sub: L.dashboards.sub } }, h(Dashboards, { items: L.dashboards.items })) : null,
      h(Section, null, h(DealBlock, L.deal)),
      L.testimonials && L.testimonials.length ? h(Section, { head: { eyebrow: 'What surveyors say', headline: 'From firms already working with the team.', sub: 'As posted on Trustpilot.' } }, h('div', { className: 'inc-quote-grid' }, L.testimonials.map(function (t, i) { return h(Testimonial, Object.assign({ key: 't' + i }, t)); }))) : null,
      h(Section, { head: { eyebrow: L.faq.eyebrow, headline: L.faq.headline, center: true } }, h(FAQ, { items: L.faq.items, layout: 'cards' })),
      h(Section, { tone: 'raised', glow: true }, h(FinalCTA, L.finalCta)),
      h(Footer, Object.assign({ logo: c.brand.logo }, c.footer)),
      props.sticky !== false ? h(StickyCTA, merge(L.sticky, { static: props.stickyStatic })) : null);
  }

  function BookingPage(props) {
    var c = merge(COPY, props.copy || {});
    var B = c.booking;
    return h('div', { className: cx('inc-page', props.className) },
      h(TopBar, { note: c.brand.topbarNote, logo: c.brand.logo }),
      h(Section, { glow: 'soft' }, h(BookingPanel, { eyebrow: B.eyebrow, headline: B.headline, subhead: B.subhead, meta: B.meta, reassurance: B.reassurance, embedUrl: props.embedUrl, placeholder: B.placeholder }, props.children)),
      h(Footer, Object.assign({ logo: c.brand.logo }, c.footer)));
  }

  function ThankYouPage(props) {
    var c = merge(COPY, props.copy || {});
    var T = c.thanks;
    return h('div', { className: cx('inc-page', props.className) },
      h(TopBar, { note: c.brand.topbarNote, logo: c.brand.logo }),
      h(Section, { glow: 'soft' }, h('div', { className: 'inc-two-col' },
        h('div', { className: 'inc-stack' },
          h('div', { className: 'inc-page-head' },
            h('div', null, h(Eyebrow, { tone: 'signal', live: true }, T.eyebrow)),
            h('h1', { className: 'inc-display-2' }, T.headline),
            h('p', { className: 'inc-body-lg inc-page-head__sub' }, T.subhead)),
          h('div', { style: { marginTop: '32px' } }, h(NextSteps, { steps: T.next }))),
        h(VideoBlock, merge(T.video, { poster: props.poster, embedUrl: props.videoUrl, src: props.videoSrc })))),
      h(Section, { tone: 'raised', head: { eyebrow: T.results.eyebrow, headline: T.results.headline, sub: T.results.sub } }, h(ResultsSlides, { slides: T.results.slides, sample: props.sample !== false })),
      h(Footer, Object.assign({ logo: c.brand.logo }, c.footer)));
  }

  window.Incrementally = {
    Button: Button, Wordmark: Wordmark, Mark: Mark, Icon: Icon, Eyebrow: Eyebrow, Pill: Pill, Stat: Stat,
    TextField: TextField, OptionTile: OptionTile, StepBar: StepBar, LeadForm: LeadForm,
    TopBar: TopBar, Hero: Hero, ProofStrip: ProofStrip, LogoStrip: LogoStrip, HowItWorks: HowItWorks, Benefits: Benefits, DealBlock: DealBlock, Testimonial: Testimonial, FAQ: FAQ, FinalCTA: FinalCTA, StickyCTA: StickyCTA, Footer: Footer,
    BookingPanel: BookingPanel, VideoBlock: VideoBlock, ResultsSlides: ResultsSlides, NextSteps: NextSteps, Dashboards: Dashboards, Section: Section,
    LandingPage: LandingPage, BookingPage: BookingPage, ThankYouPage: ThankYouPage,
    copy: COPY, merge: merge, icons: Object.keys(ICONS)
  };
})();
