/* Site copy overrides on top of the design system defaults (Incrementally.copy). Runs in the browser and at build time. */
(function (root) {
  function siteCopy(I) {
    var base = I.copy;
    return I.merge(base, {
      brand: { logo: '/img/logo-wordmark.webp' },
      landing: {
        /* w/h are the rendered size in CSS px. Heights are optically matched rather than equal: */
        /* each logo is scaled to the same visual area, so a square mark and a long wordmark */
        /* carry the same weight. Regenerate with: python3 -I scripts/make-logos.py. */
        logos: { logos: [
          { src: '/img/logos/aga.webp', alt: 'AGA', w: 54, h: 40 },
          { src: '/img/logos/als-consulting.webp', alt: 'ALS Consulting', w: 40, h: 40 },
          { src: '/img/logos/a-rics-surveyor.webp', alt: 'A RICS Surveyor', w: 135, h: 23 },
          { src: '/img/logos/avamont-surveying.webp', alt: 'Avamont Surveying', w: 88, h: 35 },
          { src: '/img/logos/brian-gale-surveyors.webp', alt: 'Brian Gale Surveyors', w: 90, h: 34 },
          { src: '/img/logos/brooklyn-surveyors.webp', alt: 'Brooklyn Surveyors', w: 135, h: 23 },
          { src: '/img/logos/conrad-john.webp', alt: 'ConradJohn', w: 127, h: 25 },
          { src: '/img/logos/efficient-surveyors.webp', alt: 'Efficient Surveyors', w: 115, h: 28 },
          { src: '/img/logos/farrow-and-gould.webp', alt: 'Farrow & Gould Chartered Surveyors', w: 81, h: 39 },
          { src: '/img/logos/ja-surveyors.webp', alt: 'J.A Surveyors', w: 66, h: 40 },
          { src: '/img/logos/kingsley-surveyors.webp', alt: 'Kingsley Surveyors', w: 85, h: 37 },
          { src: '/img/logos/kjb-surveying.webp', alt: 'KJB Surveying', w: 76, h: 40 },
          { src: '/img/logos/lupa.webp', alt: 'LUPA', w: 112, h: 27 },
          { src: '/img/logos/mercian-surveying.webp', alt: 'Mercian Surveying', w: 98, h: 32 },
          { src: '/img/logos/nightingale-surveyors.webp', alt: 'Nightingale Surveyors', w: 104, h: 30 },
          { src: '/img/logos/pw-surveyors.webp', alt: 'PW Surveyors', w: 203, h: 18 },
          { src: '/img/logos/rfc-surveying.webp', alt: 'RFC Surveying', w: 81, h: 38 },
          { src: '/img/logos/surveywolf.webp', alt: 'Surveywolf', w: 134, h: 24 },
          { src: '/img/logos/sutherland-surveyors.webp', alt: 'Sutherland Surveyors', w: 155, h: 21 },
          { src: '/img/logos/weyside-chartered-surveyors.webp', alt: 'Weyside Chartered Surveyors', w: 63, h: 40 }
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
