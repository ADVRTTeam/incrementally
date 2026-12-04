/* Site copy overrides on top of the design system defaults (Incrementally.copy). Runs in the browser and at build time. */
(function (root) {
  function siteCopy(I) {
    var base = I.copy;
    return I.merge(base, {
      landing: {
        logos: { logos: [
          { src: '/img/pw-surveyors.webp', alt: 'PW Surveyors' },
          { src: '/img/kingsley-surveyors.webp', alt: 'Kingsley Surveyors' },
          { src: '/img/farrow-and-gould.webp', alt: 'Farrow & Gould' }
        ] },
        how: { image: '/img/team-call.webp', imageAlt: 'A member of the team on a call, booking a survey into a surveyor’s calendar' },
        benefits: { image: { src: '/img/site.webp', alt: 'A building surveyor on site, checking brickwork with a tablet' } },
        testimonials: base.landing.testimonials.map(function (t, i) { return I.merge(t, { avatar: '/img/headshot-' + (i + 1) + '.webp' }); }),
        form: { successTitle: 'Great, you sound like a good fit.', successBody: 'Taking you to the calendar…' }
      },
      thanks: { video: { poster: '/img/video-poster.webp' } }
    });
  }
  root.IncSite = root.IncSite || {};
  root.IncSite.copy = siteCopy;
})(typeof window !== 'undefined' ? window : globalThis);
