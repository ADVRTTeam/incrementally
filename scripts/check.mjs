/* Renders every page at phone and desktop widths, records console errors (hydration warnings included),
   screenshots them into checks/, and walks the funnel: form -> /book/ -> /thanks/. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { start } from './serve.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'checks');
fs.mkdirSync(out, { recursive: true });
const port = 8091;
const server = start(port);
const base = `http://localhost:${port}`;
const browser = await chromium.launch();
const problems = [];

const viewports = { phone: { width: 390, height: 844 }, desktop: { width: 1280, height: 800 } };
for (const [vpName, viewport] of Object.entries(viewports)) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  for (const p of ['/', '/book/', '/thanks/', '/missing-page']) {
    const page = await context.newPage();
    await page.route(/facebook\.(net|com)/, (r) => r.abort()); // third-party pixel is not reachable from the check environment
    const logs = [];
    page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warning') && !(p === '/missing-page' && /404/.test(m.text())) && !/facebook\.(net|com)/.test(m.location().url || '')) logs.push(`${m.type()}: ${m.text().slice(0, 300)}`); });
    page.on('pageerror', (e) => logs.push(`pageerror: ${e.message.slice(0, 300)}`));
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const name = p === '/' ? 'landing' : p.replace(/\W/g, '') || 'landing';
    await page.screenshot({ path: path.join(out, `${name}-${vpName}.png`), fullPage: true });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    const hydrated = await page.evaluate(() => !!(document.getElementById('app') && document.getElementById('app')._reactRootContainer) || !!Object.keys(document.getElementById('app') || {}).find((k) => k.startsWith('__reactContainer')));
    console.log(`${vpName.padEnd(8)} ${p.padEnd(14)} height ${String(h).padStart(5)}  hydrated ${hydrated}  horizontal-overflow ${overflow}  console ${logs.length ? logs.join(' | ') : 'clean'}`);
    if (logs.length) problems.push(`${vpName} ${p}: ${logs.join(' | ')}`);
    if (overflow) problems.push(`${vpName} ${p}: horizontal overflow`);
    if (!hydrated && p !== '/missing-page') problems.push(`${vpName} ${p}: not hydrated`);
    await page.close();
  }
  await context.close();
}

/* Funnel walk on a phone. */
const context = await browser.newContext({ viewport: viewports.phone, deviceScaleFactor: 1 });
const page = await context.newPage();
await page.route(/facebook\.(net|com)/, (r) => r.abort());
const logs = [];
page.on('pageerror', (e) => logs.push(e.message));
await page.goto(base + '/', { waitUntil: 'networkidle' });
await page.getByRole('radio', { name: 'Yes' }).click();
await page.locator('.inc-form-modal').waitFor({ state: 'visible', timeout: 3000 });
await page.screenshot({ path: path.join(out, 'funnel-1-modal.png') });
await page.locator('.inc-form-modal').getByRole('radio', { name: '20 to 50' }).click();
await page.locator('.inc-form-modal').getByRole('radio', { name: /slow to call/ }).click();
await page.locator('.inc-form-modal').getByLabel('Your name').fill('Test Surveyor');
await page.locator('.inc-form-modal').getByLabel('Company name').fill('Test Surveyors Ltd');
await page.locator('.inc-form-modal').getByLabel('Work email address').fill('test@example.co.uk');
await page.locator('.inc-form-modal').getByLabel('Mobile number').fill('07700900000');
const lastStep = await page.locator('.inc-form-modal .inc-stepbar__meta').innerText();
await page.screenshot({ path: path.join(out, 'funnel-2-details.png') });
// the submit hands off to an external booking page for now; catch that navigation rather than following it
const bookingUrl = (fs.readFileSync(path.join(root, 'site.config.js'), 'utf8').match(/bookingUrl:\s*'([^']*)'/) || [, ''])[1];
let handedOffTo = '';
if (bookingUrl) {
  await page.route((u) => u.href.startsWith(bookingUrl), async (route) => {
    handedOffTo = route.request().url();
    await route.fulfill({ status: 200, contentType: 'text/html', body: '<title>stand-in for the booking page</title>' });
  });
}
await page.locator('.inc-form-modal').getByRole('button', { name: /Proceed to next step/ }).click();
if (bookingUrl) {
  await page.waitForURL((u) => u.href.startsWith(bookingUrl), { timeout: 8000 });
  if (!handedOffTo) problems.push('funnel: the submit never requested the booking URL');
  console.log(`funnel   form -> ${bookingUrl} ok  (step label: "${lastStep.trim().replace(/\s+/g, ' ')}")`);
} else {
  await page.waitForURL(/\/book\/?$/, { timeout: 8000 });
  await page.waitForLoadState('networkidle');
  await page.getByRole('radio', { name: /^Wed/ }).click();
  await page.getByRole('radio', { name: '10:00' }).click();
  await page.screenshot({ path: path.join(out, 'funnel-3-booking.png'), fullPage: true });
  await page.getByRole('link', { name: /^Confirm/ }).click();
  await page.waitForURL(/\/thanks\//, { timeout: 8000 });
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(out, 'funnel-4-thanks.png'), fullPage: true });
  console.log(`funnel   form -> /book/ -> /thanks/ ok  (step label: "${lastStep.trim().replace(/\s+/g, ' ')}")`);
}
if (logs.length) problems.push(`funnel: ${logs.join(' | ')}`);
await context.close();
await browser.close();
server.close();
console.log(problems.length ? `PROBLEMS:\n- ${problems.join('\n- ')}` : 'all checks passed');
process.exit(problems.length ? 1 : 0);
