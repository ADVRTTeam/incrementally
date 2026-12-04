/* Runs Lighthouse (mobile and desktop) against the built site and prints the category scores. Reports land in checks/. */
import fs from 'node:fs';
import path from 'node:path';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import * as chromeLauncher from 'chrome-launcher';
import { start } from './serve.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'checks');
fs.mkdirSync(out, { recursive: true });
const port = 8092;
const server = start(port);
const chrome = await chromeLauncher.launch({ chromePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium', chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });
const pages = (process.env.PAGES || '/,/book/,/thanks/').split(',');
const rows = [];
try {
  for (const form of ['mobile', 'desktop']) {
    for (const p of pages) {
      const flags = { port: chrome.port, output: ['html'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] };
      const result = await lighthouse(`http://localhost:${port}${p}`, flags, form === 'desktop' ? desktopConfig : undefined);
      const c = result.lhr.categories;
      const a = result.lhr.audits;
      const score = (k) => Math.round(c[k].score * 100);
      const ms = (k) => a[k] && a[k].numericValue != null ? Math.round(a[k].numericValue) : '-';
      rows.push({ form, page: p, perf: score('performance'), a11y: score('accessibility'), bp: score('best-practices'), seo: score('seo'), lcp: ms('largest-contentful-paint'), tbt: ms('total-blocking-time'), cls: a['cumulative-layout-shift'] ? a['cumulative-layout-shift'].numericValue.toFixed(3) : '-' });
      fs.writeFileSync(path.join(out, `lighthouse-${form}-${p === '/' ? 'landing' : p.replace(/\W/g, '')}.html`), result.report[0]);
    }
  }
} finally {
  await chrome.kill();
  server.close();
}
console.log('form     page       perf  a11y  best  seo   LCP(ms)  TBT(ms)  CLS');
for (const r of rows) console.log(`${r.form.padEnd(8)} ${r.page.padEnd(10)} ${String(r.perf).padStart(4)}  ${String(r.a11y).padStart(4)}  ${String(r.bp).padStart(4)}  ${String(r.seo).padStart(4)}  ${String(r.lcp).padStart(7)}  ${String(r.tbt).padStart(7)}  ${r.cls}`);
