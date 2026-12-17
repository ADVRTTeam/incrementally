/* Builds the risk-reversal ad artboards at 3 sizes each, from one spec.
   Two targets:
     local  - self-hosted Geist, logo from img/, for scripts/render (Meta exports)
     canvas - Google Fonts, logo from the design system default, for the design board
   Every claim is completion-triggered: the fee follows the job being done.
   Usage: node scripts/make-artboards.mjs <local|canvas> <outDir> */
import fs from 'node:fs';
import path from 'node:path';

const [target = 'local', outDir] = process.argv.slice(2);
const OUT = outDir || '/tmp/claude-0/s/560204303609/scratchpad/adrender/project';

const ADS = [
  { slug: 'Ad-9-No-Fee', name: 'No job won, no fee',
    lines: ['No job', 'won,', 'no fee.'], size: 162,
    quote: '16 instructions since May, and I’ve not done any selling on one of them.',
    credit: 'Mike Perring, PW Surveyors',
    cta: 'See if you qualify' },
  { slug: 'Ad-10-Paid-When-Paid', name: 'We get paid when you get paid',
    lines: ['We get paid', 'when you', 'get paid.'], size: 120,
    quote: 'We have doubled our sales conversion rate.',
    credit: 'Martin Dennis, Kingsley Surveyors',
    cta: 'See if you qualify' },
  { slug: 'Ad-11-Zero-To-Find-Out', name: '£0 to find out if this works',
    lines: ['£0 to find', 'out if this', 'works.'], size: 124,
    quote: 'Would highly recommend them to grow your business.',
    credit: 'Graham Eaton, Property Surveying Services',
    cta: 'See if you qualify' },
  { slug: 'Ad-12-Nothing-Up-Front', name: 'Nothing up front, ever',
    lines: ['Nothing', 'up front.', 'Ever.'], size: 146,
    quote: 'Followed up all surveying leads quickly and kept me advised of progress.',
    credit: 'Steven Pollock, Trustpilot',
    cta: 'See if you qualify' },
];

const SIZES = [
  { name: 'Square',   ratio: '1:1',  w: 1080, h: 1080, pad: '80px',             bump: 0,  quote: 34, credit: 25, cta: 38, ctaPad: '28px 46px' },
  { name: 'Portrait', ratio: '4:5',  w: 1080, h: 1350, pad: '80px',             bump: 22, quote: 38, credit: 27, cta: 42, ctaPad: '32px 52px' },
  { name: 'Story',    ratio: '9:16', w: 1080, h: 1920, pad: '270px 80px 400px', bump: 22, quote: 38, credit: 27, cta: 42, ctaPad: '32px 52px' },
];

const FONTS = target === 'canvas'
  ? '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap">'
  : '<link rel="stylesheet" href="fonts/geist.css">';
/* On the canvas the design system's Wordmark already defaults to the supplied
   logo; the render project needs it pointed at the local file. */
const MARK = target === 'canvas'
  ? '<x-import component-from-global-scope="Incrementally.Wordmark" size="lg"></x-import>'
  : '<x-import component-from-global-scope="Incrementally.Wordmark" size="lg" src="img/logo-wordmark.webp" width="1033" height="200"></x-import>';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* A one-line proof point under the headline, lifted from the landing page,
   with a lime rule so it reads as a quote and not as more headline. */
function testimonial(ad, sz) {
  if (!ad.quote) return '';
  return `<div style="margin-top: 40px; display: flex; gap: 22px; align-items: stretch;">`
    + `<div style="width: 5px; flex: none; background: var(--signal); border-radius: 3px;"></div>`
    + `<div><p style="margin: 0; font-size: ${sz.quote}px; line-height: 1.25; font-weight: 500; letter-spacing: -0.01em; color: var(--ink);">\u201c${esc(ad.quote)}\u201d</p>`
    + `<p style="margin: 12px 0 0; font-size: ${sz.credit}px; line-height: 1.2; font-weight: 500; letter-spacing: 0; color: var(--ink-faint);">${esc(ad.credit)}</p></div></div>`;
}

function headline(ad, fontSize) {
  const last = ad.lines.length - 1;
  const parts = ad.lines.map((l, i) => i === last
    ? `<span style="display: inline-block; background: var(--signal); color: var(--on-signal); padding: 0.02em 0.14em 0.08em; margin-left: -0.14em; margin-top: 0.08em;">${esc(l)}</span>`
    : esc(l));
  return `<h1 style="margin: 0; font-family: var(--font-display); font-weight: 800; letter-spacing: -0.045em; line-height: 0.92; color: var(--ink); font-size: ${fontSize}px;">${parts.join('<br>')}</h1>`;
}

let made = 0;
for (const ad of ADS) {
  for (const sz of SIZES) {
    const title = `Ad ${ad.slug.split('-')[1]} · ${ad.name} · ${sz.ratio}`;
    fs.writeFileSync(path.join(OUT, `${ad.slug}-${sz.name}.dc.html`), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="ds/incrementally/tokens.css">
<link rel="stylesheet" href="ds/incrementally/components/bundle.css">
<script src="ds/incrementally/components/bundle.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONTS}
<style>
body{margin:0}
</style>
</helmet>
<div data-theme="dark" style="position: relative; overflow: hidden; width: ${sz.w}px; height: ${sz.h}px; box-sizing: border-box; padding: ${sz.pad}; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; background: var(--ground); color: var(--ink); font-family: var(--font-body);">
<div aria-hidden="true" style="position: absolute; width: 1000px; height: 1000px; left: -320px; top: -420px; border-radius: 50%; background: radial-gradient(circle at 45% 45%, var(--glow-a) 0%, transparent 68%); filter: blur(90px); pointer-events: none;"></div>
<div style="position: relative; display: flex; align-items: center; justify-content: space-between; gap: 32px;">
<div style="zoom: 1.4; color: var(--ink);">${MARK}</div>
</div>
<div style="position: relative;">
<p style="margin: 0 0 24px; font-family: var(--font-display); font-size: 52px; line-height: 1; font-weight: 700; letter-spacing: -0.03em; color: var(--signal-text);">Building surveyors:</p>${headline(ad, ad.size + sz.bump)}${testimonial(ad, sz)}
</div>
<div style="position: relative;">
<span style="display: inline-flex; align-items: center; gap: 18px; background: var(--signal); color: var(--on-signal); font-family: var(--font-display); font-weight: 700; font-size: ${sz.cta}px; letter-spacing: -0.02em; line-height: 1; padding: ${sz.ctaPad}; border-radius: 999px;">${esc(ad.cta)} <span aria-hidden="true">\u2192</span></span>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${sz.w},"height":${sz.h}}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`);
    made++;
  }
}
for (const sz of SIZES) {
  const title = `Backplate \u00b7 branding only \u00b7 ${sz.ratio}`;
  fs.writeFileSync(path.join(OUT, `Backplate-${sz.name}.dc.html`), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="ds/incrementally/tokens.css">
<link rel="stylesheet" href="ds/incrementally/components/bundle.css">
<script src="ds/incrementally/components/bundle.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONTS}
<style>
body{margin:0}
</style>
</helmet>
<div data-theme="dark" style="position: relative; overflow: hidden; width: ${sz.w}px; height: ${sz.h}px; box-sizing: border-box; padding: ${sz.pad}; display: flex; flex-direction: column; justify-content: flex-start; background: var(--ground); color: var(--ink); font-family: var(--font-body);">
<div aria-hidden="true" style="position: absolute; width: 1000px; height: 1000px; left: -320px; top: -420px; border-radius: 50%; background: radial-gradient(circle at 45% 45%, var(--glow-a) 0%, transparent 68%); filter: blur(90px); pointer-events: none;"></div>
<div style="position: relative; display: flex; align-items: center; justify-content: space-between; gap: 32px;">
<div style="zoom: 1.4; color: var(--ink);">${MARK}</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${sz.w},"height":${sz.h}}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`);
  made++;
}
console.log(target, 'artboards written:', made, '->', OUT);
