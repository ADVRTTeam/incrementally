/* Builds dist/: pre-renders the three funnel pages (plus 404) from the design system, inlines the CSS,
   self-hosts the fonts and copies the public folder. NODE_ENV=development uses React's development builds
   so hydration problems are reported in the console. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import * as esbuild from 'esbuild';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'dist');
const DEV = process.env.NODE_ENV === 'development';
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const hash = (s) => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(dist, p)), { recursive: true }); fs.writeFileSync(path.join(dist, p), s); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });

/* Fonts: the variable woff2 files from Fontsource, served from /fonts. */
const fontFile = (pkg, prefix) => {
  const dir = path.join(root, 'node_modules', '@fontsource-variable', pkg, 'files');
  const name = fs.readdirSync(dir).find((f) => f === `${prefix}-latin-wght-normal.woff2`);
  if (!name) throw new Error(`font file not found in ${dir}`);
  const out = `${prefix}.${hash(fs.readFileSync(path.join(dir, name)))}.woff2`;
  write(`fonts/${out}`, fs.readFileSync(path.join(dir, name)));
  return `/fonts/${out}`;
};
const geist = fontFile('geist', 'geist');
const geistMono = fontFile('geist-mono', 'geist-mono');
const fontCss = `@font-face{font-family:Geist;font-style:normal;font-weight:100 900;font-display:swap;src:url(${geist}) format('woff2-variations'),url(${geist}) format('woff2')}` +
  `@font-face{font-family:"Geist Mono";font-style:normal;font-weight:100 900;font-display:swap;src:url(${geistMono}) format('woff2-variations'),url(${geistMono}) format('woff2')}`;

/* CSS: fonts + tokens + design system + site, minified and inlined. The Google Fonts import is dropped (fonts are self-hosted). */
const dsCss = read('src/ds/bundle.css').replace(/@import url\([^)]*\);?\s*/g, '');
const css = (await esbuild.transform(fontCss + read('src/ds/tokens.css') + dsCss + read('src/site.css'), { loader: 'css', minify: !DEV })).code;

/* JS: React 18 (UMD), the design system bundle, then the site layer. Deferred, in order. */
const reactJs = fs.readFileSync(path.join(root, 'node_modules/react/umd', DEV ? 'react.development.js' : 'react.production.min.js'), 'utf8');
const reactDomJs = fs.readFileSync(path.join(root, 'node_modules/react-dom/umd', DEV ? 'react-dom.development.js' : 'react-dom.production.min.js'), 'utf8');
const vendorJs = reactJs + '\n' + reactDomJs;
const dsSrc = read('src/ds/bundle.js');
const dsJs = (await esbuild.transform(dsSrc, { loader: 'js', minify: !DEV })).code;
const siteSrc = [read('src/site-copy.js'), read('src/site-components.js'), read('src/site.js')].join('\n');
const siteJs = (await esbuild.transform(siteSrc, { loader: 'js', minify: !DEV })).code;
const assets = { vendor: `/assets/vendor.${hash(vendorJs)}.js`, ds: `/assets/ds.${hash(dsJs)}.js`, site: `/assets/site.${hash(siteJs)}.js` };
write(assets.vendor.slice(1), vendorJs);
write(assets.ds.slice(1), dsJs);
write(assets.site.slice(1), siteJs);

/* Server render: run the same classic scripts the browser gets, with React on the global. */
globalThis.window = globalThis;
globalThis.React = require('react');
globalThis.ReactDOM = require('react-dom');
new Function(read('site.config.js'))();
new Function(dsSrc)();
new Function(read('src/site-copy.js'))();
new Function(read('src/site-components.js'))();
const { renderToString } = require('react-dom/server');
const S = globalThis.IncSite;
const cfg = globalThis.INC_CONFIG;
const siteUrl = (cfg.siteUrl || '').replace(/\/$/, '');
const start = S.nextMonday(new Date());
const configJs = read('site.config.js');

const pixel = cfg.metaPixelId ? `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${esc(cfg.metaPixelId)}');fbq('track','PageView');</script><noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${esc(cfg.metaPixelId)}&ev=PageView&noscript=1"/></noscript>` : '';

const pages = [
  { file: 'index.html', page: 'landing', path: '/', title: 'Incrementally | The outsourced sales team for building surveyors', desc: 'We take the comparison-site leads you already pay for, call them first and book the survey into your diary. No retainer, no upfront fees: a percentage of the work we win.', robots: 'index,follow' },
  { file: 'book/index.html', page: 'booking', path: '/book/', title: 'Book your discovery call | Incrementally', desc: 'Pick a 20-minute slot and we’ll show you how many more surveys you could be booking.', robots: 'noindex,nofollow' },
  { file: 'thanks/index.html', page: 'thanks', path: '/thanks/', title: 'You’re booked | Incrementally', desc: 'Here’s what happens between now and the call.', robots: 'noindex,nofollow' },
  { file: '404.html', page: 'notfound', path: '/404.html', title: 'Page not found | Incrementally', desc: 'That page isn’t here.', robots: 'noindex,nofollow' }
];
for (const p of pages) {
  const el = S.pages[p.page]({ start });
  const html = renderToString(el);
  const doc = `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="${p.robots}">
<link rel="canonical" href="${siteUrl}${p.path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${siteUrl}${p.path}">
<meta property="og:image" content="${siteUrl}/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a0b0d">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="/favicon-16.png" type="image/png" sizes="16x16">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="${geist}" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script>${configJs}</script>
${pixel}
</head>
<body>
<main id="app" data-page="${p.page}" data-start="${start}">${html}</main>
<script src="${assets.vendor}" defer></script>
<script src="${assets.ds}" defer></script>
<script src="${assets.site}" defer></script>
</body>
</html>
`;
  write(p.file, doc);
}
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>\n`);
const size = (p) => (fs.statSync(path.join(dist, p)).size / 1024).toFixed(1) + ' KB';
console.log(`built dist/ (${DEV ? 'development' : 'production'})`);
console.log(`  index.html ${size('index.html')}  book ${size('book/index.html')}  thanks ${size('thanks/index.html')}`);
console.log(`  vendor ${size(assets.vendor.slice(1))}  ds ${size(assets.ds.slice(1))}  site ${size(assets.site.slice(1))}`);
