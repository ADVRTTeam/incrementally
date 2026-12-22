/* Public site configuration. Inlined into every page at build time; nothing secret goes here.
   Fill these in and redeploy. */
window.INC_CONFIG = {
  /* Canonical origin of the live site, no trailing slash. */
  siteUrl: 'https://incrementally.io',

  /* Lead delivery. Every submitted form is POSTed as flat JSON: name, company, email, phone, the three
     answers, utm_source/medium/campaign/content/term, fbclid/gclid, fbp/fbc, landing_page, referrer,
     page, submitted_at.

     leadEndpoint relays through a Netlify function (netlify/functions/lead.mts), which fans the same
     body out to every destination it finds in the env vars LEAD_WEBHOOK_URL (Zapier) and
     PARTNER_WEBHOOK_URL (the Incrementally app). Where an endpoint reads its credential from a header
     rather than the URL, set the matching LEAD_WEBHOOK_TOKEN / PARTNER_WEBHOOK_TOKEN and it is sent as
     Authorization: Bearer. Each is optional and they are independent: one failing
     or timing out does not stop the other, and never costs the booking. Destinations stay out of the
     page source, so a URL carrying a token is not readable by visitors, and a browser blocker cannot
     drop the request. To add another, add it to DESTINATIONS in the function. Set '' to turn the relay
     off.

     leadWebhook posts the same body straight from the browser to a URL you put here. It is public in the
     page source and a blocker can stop it, so prefer the relay. Both can run at once. */
  leadEndpoint: '/api/lead',
  leadWebhook: '',

  /* Also store every lead as a Netlify Forms submission named "lead" (see public/__forms.html).
     Turn on "Form detection" in the Netlify project for this to work. */
  netlifyForms: true,

  /* Where the lead form hands off after a successful submit.

     TEMPORARY: set to the Google Appointment Schedule, so the submit leaves the site for that page.
     Set it back to '' to restore the built-in two-step flow (/book/ then /thanks/), which is still in
     the codebase and still builds. While an external URL is set, visitors never reach /thanks/, so the
     Meta Schedule event does not fire and bookings are not attributed in Ads Manager. */
  bookingUrl: 'https://calendar.app.google/JmDZHHLsCtYZCgp2A',

  /* Booking tool embed for /book/ (Calendly, Cal.com, HubSpot Meetings, TidyCal...).
     Set to '' to show the sample calendar instead, whose Confirm button leads to /thanks/.

     NOTE: this is Google Calendar's read-only embed of cameron@incrementally.io, not an
     appointment schedule, so visitors can look at the calendar but cannot book from it.
     /book/ is not linked from the form while bookingUrl above is set, and is noindex. */
  calendarEmbedUrl: 'https://calendar.google.com/calendar/embed?src=cameron%40incrementally.io&ctz=Europe%2FLondon',

  /* Founders video for /thanks/: an embed URL (YouTube, Vimeo, Loom) or '' to keep the poster only. */
  videoEmbedUrl: '',

  /* Meta Pixel / dataset ID. The browser pixel fires PageView on every page, Lead on form submit and
     Schedule on /thanks/. The same Lead and Schedule events are also sent server-side through the
     Conversions API relay at /api/meta-event (netlify/functions/meta-event.mts), deduplicated by event_id.
     The CAPI token lives in the Netlify env var META_CAPI_TOKEN, never here. */
  metaPixelId: '1688455492830669',
  metaCapiEndpoint: '/api/meta-event'
};
