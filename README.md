# incrementally.io

The landing page funnel for Incrementally, the outsourced sales team for building surveyors. Three pages, pre-rendered to static HTML from the [Incrementally design system](https://claude.ai/artifact/Qoa1uCUu8UCN6SYK135hvY) and hydrated in the browser with the same component bundle, so what ships is exactly what was reviewed on the [mockup canvas](https://claude.ai/artifact/R5ewR27To4NQbFrqKx8q4W).

| Page | Path | What it does |
| --- | --- | --- |
| Landing | `/` | Hero with the first question of the lead form, then logos, stats, how it works, benefits, the deal, testimonials, FAQ cards and a final CTA. Answering question 1 opens the rest of the form in a modal; submitting sends the lead and redirects to `/book/`. |
| Booking | `/book/` | "You sound like a good fit": the calendar embed (or a sample calendar until one is set). Confirming leads to `/thanks/`. |
| Thank you | `/thanks/` | What happens next, the founders video slot and the results cards. |

## Run it

```bash
npm install
npm run build      # writes dist/
npm run serve      # http://localhost:8080
npm run check      # phone + desktop screenshots in checks/, console errors, full funnel walk
npm run lighthouse # Lighthouse mobile + desktop for all three pages, reports in checks/
```

## Configure it

Everything you will need to switch on lives in `site.config.js` (public values only, inlined into every page):

- `leadWebhook`: every submitted form is POSTed here as JSON (`{ answers: { pays, volume, pain }, details: { name, email, phone }, page, submittedAt }`). Zapier, Make, n8n, HubSpot or your own endpoint.
- `netlifyForms`: also stores every lead as a Netlify Forms submission named `lead` (turn on **Forms > Form detection** in the Netlify project, then redeploy). Notifications to email, Slack or a webhook are set in the Netlify UI.
- `calendarEmbedUrl`: the booking tool for `/book/` (Calendly, Cal.com, HubSpot Meetings, TidyCal). A Calendly `event_scheduled` message, a HubSpot form submit or a Cal.com `bookingSuccessful` message redirects to `/thanks/`.
- `videoEmbedUrl`: the founders video on `/thanks/`.
- `metaPixelId`: Meta Pixel / dataset ID. The browser pixel fires `PageView` everywhere, `Lead` on submit and `Schedule` on `/thanks/` (landing there means a call was booked).

### Meta Conversions API

`Lead` and `Schedule` are also sent server-side by `netlify/functions/meta-event.mts`, which the browser calls at `/api/meta-event` with the same `event_id` the pixel used, so Meta deduplicates the pair. The function hashes email, phone and name (SHA-256) and adds the client IP, user agent and the `_fbp`/`_fbc` cookies before posting to the Graph API.

Netlify environment variables (Functions scope): `META_CAPI_TOKEN` (secret, the system-user access token), `META_DATASET_ID` (the pixel / dataset ID), and optionally `META_TEST_EVENT_CODE` while checking events in Events Manager > Test events. Remove the test code when done.
- `siteUrl`: canonical origin for canonical, Open Graph and sitemap URLs.

Copy is in the design system bundle (`src/ds/bundle.js`, `Incrementally.copy`) with site overrides in `src/site-copy.js`. Angle variants are described in the design system's `angles.md`.

## How it is built

- `src/ds/` is a copy of the design system's `tokens.css`, `bundle.css`, `bundle.js` and types. Update it from the design system when that changes.
- `scripts/build.mjs` renders each page with `react-dom/server`, inlines the minified CSS, self-hosts Geist and Geist Mono (Fontsource), fingerprints the JS and fonts, and copies `public/`.
- `src/site-components.js` holds the page builders and the sample calendar; `src/site.js` hydrates and wires lead delivery, booking hand-off and pixel events.
- Images live in `public/img/` as WebP; `public/__forms.html` is the static skeleton Netlify needs to register the `lead` form.

## Deploy

`netlify.toml` builds with `npm run build` and publishes `dist/`, with long cache headers on fingerprinted assets. Connect the GitHub repo to the Netlify project for deploys on push, or run `netlify deploy --prod` after a local build.
