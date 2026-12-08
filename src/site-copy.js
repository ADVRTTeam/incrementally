/* Site copy overrides on top of the design system defaults (Incrementally.copy). Runs in the browser and at build time. */
(function (root) {
  function siteCopy(I) {
    var base = I.copy;
    return I.merge(base, {
      brand: { logo: '/img/logo-wordmark.webp' },
      landing: {
        logos: { logos: [
          { src: '/img/pw-surveyors.webp', alt: 'PW Surveyors' },
          { src: '/img/kingsley-surveyors.webp', alt: 'Kingsley Surveyors' },
          { src: '/img/farrow-and-gould.webp', alt: 'Farrow & Gould' }
        ] },
        how: { image: '/img/team-call.webp', imageAlt: 'A member of the team on a call, booking a survey into a surveyor’s calendar' },
        benefits: { image: { src: '/img/site.webp', alt: 'A building surveyor on site, checking brickwork with a tablet' } },
        dashboards: { items: base.landing.dashboards.items.map(function (d) {
          var shots = {
            'kingsley': { src: '/img/dashboard-kingsley.webp', width: 1600, height: 507 },
            'pw': { src: '/img/dashboard-pw.webp', width: 1600, height: 491 },
            'allan-henderson': { src: '/img/dashboard-allan-henderson.webp', width: 1600, height: 492 }
          };
          return I.merge(d, shots[d.key] || {});
        }) },
        testimonials: base.landing.testimonials.map(function (t) {
          var heads = { '/_blob/30ec25896472913663553e9ddc35d0d1': '/img/headshot-1.webp', '/_blob/0407975bb88dbdb0f027ebe3f2899fb9': '/img/headshot-2.webp', '/_blob/07aa4edf05d38cbbf2d0c86eaddbf303': '/img/headshot-3.webp' };
          return I.merge(t, { avatar: heads[t.avatar] || undefined });
        }),
        form: { successTitle: 'Great, you sound like a good fit.', successBody: 'Taking you to the calendar…' }
      },
      thanks: { video: { poster: '/img/video-poster.webp' } }
    });
  }
  root.IncSite = root.IncSite || {};
  root.IncSite.copy = siteCopy;
})(typeof window !== 'undefined' ? window : globalThis);
