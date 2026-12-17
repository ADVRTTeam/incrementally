/* Builds the 4 new risk-reversal artboards at 3 sizes each, from one spec.
   Every claim is completion-triggered: the fee follows the job being done. */
import fs from 'node:fs';
import path from 'node:path';

const R = '/tmp/claude-0/s/560204303609/scratchpad/adrender/project';

const ADS = [
  { slug: 'Ad-9-No-Fee', title: 'Ad 9 · No job done, no fee',
    lines: ['No job', 'done,', 'no fee.'], size: 184,
    body: 'We call, quote and book your enquiries. You only pay once the survey is completed.' },
  { slug: 'Ad-10-Invoice-After', title: 'Ad 10 · Invoiced after the job',
    lines: ['We invoice', 'after the', 'job. Never', 'before.'], size: 140,
    body: 'No set-up fee, no retainer. A percentage of each survey you complete.' },
  { slug: 'Ad-11-Worst-Case', title: 'Ad 11 · Worst case it costs nothing',
    lines: ['Worst case:', 'it costs you', 'nothing.'], size: 128,
    body: 'If we book nothing, or a job cancels, you pay nothing at all.' },
  { slug: 'Ad-12-Zero-Both', title: 'Ad 12 · £0 up front, £0 if it cancels',
    lines: ['£0 up front.', '£0 if it', 'cancels.'], size: 128,
    body: 'You pay a percentage of completed surveys only, invoiced after the job.' },
];

const SIZES = [
  { name: 'Square',   ratio: '1:1',  w: 1080, h: 1080, pad: '80px',             bump: 0,  body: 36 },
  { name: 'Portrait', ratio: '4:5',  w: 1080, h: 1350, pad: '80px',             bump: 30, body: 40 },
  { name: 'Story',    ratio: '9:16', w: 1080, h: 1920, pad: '270px 80px 400px', bump: 30, body: 40 },
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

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
    const doc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(ad.title)} · ${sz.ratio}</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="ds/incrementally/tokens.css">
<link rel="stylesheet" href="ds/incrementally/components/bundle.css">
<script src="ds/incrementally/components/bundle.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="fonts/geist.css">
<style>
body{margin:0}
</style>
</helmet>
<div data-theme="dark" style="position: relative; overflow: hidden; width: ${sz.w}px; height: ${sz.h}px; box-sizing: border-box; padding: ${sz.pad}; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; background: var(--ground); color: var(--ink); font-family: var(--font-body);">

<div style="position: relative; display: flex; align-items: center; justify-content: space-between; gap: 32px;">
<div style="zoom: 1.4; color: var(--ink);"><x-import component-from-global-scope="Incrementally.Wordmark" size="lg" src="img/logo-wordmark.webp" width="1033" height="200"></x-import></div>
</div>
<div style="position: relative;">
<p style="margin: 0 0 24px; font-family: var(--font-display); font-size: 52px; line-height: 1; font-weight: 700; letter-spacing: -0.03em; color: var(--signal-text);">Building surveyors:</p>${headline(ad, ad.size + sz.bump)}
</div>
<div style="position: relative;">
<p style="margin: 0; max-width: 840px; font-size: ${sz.body}px; line-height: 1.3; font-weight: 500; letter-spacing: -0.01em; color: var(--ink-muted);">${esc(ad.body)}</p>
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
`;
    fs.writeFileSync(path.join(R, `${ad.slug}-${sz.name}.dc.html`), doc);
    made++;
  }
}
console.log('artboards written:', made);
