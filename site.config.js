/* Public site configuration. Inlined into every page at build time; nothing secret goes here.
   Fill these in and redeploy. */
window.INC_CONFIG = {
  /* Canonical origin of the live site, no trailing slash. */
  siteUrl: 'https://incrementally.io',

  /* Lead delivery. Every submitted form is POSTed as JSON to this URL (Zapier, Make, n8n, HubSpot, your own endpoint).
     Shape: { answers: { pays, volume, pain }, details: { name, email, phone }, page, submittedAt }. Leave '' to skip. */
  leadWebhook: '',

  /* Also store every lead as a Netlify Forms submission named "lead" (see public/__forms.html).
     Turn on "Form detection" in the Netlify project for this to work. */
  netlifyForms: true,

  /* Booking tool embed for /book/ (Calendly, Cal.com, HubSpot Meetings, TidyCal...).
     Until set, the page shows a sample calendar whose Confirm button leads to /thanks/. */
  calendarEmbedUrl: '',

  /* Founders video for /thanks/: an embed URL (YouTube, Vimeo, Loom) or '' to keep the poster only. */
  videoEmbedUrl: '',

  /* Meta Pixel ID. Events: PageView on every page, Lead on form submit, Schedule when a slot is confirmed
     (or when Calendly reports calendly.event_scheduled), CompleteRegistration on /thanks/. */
  metaPixelId: ''
};
