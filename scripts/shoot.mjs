
import { chromium } from '/mnt/bot/box/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
const out = process.argv[2] || '/workspace/forkmaestro-site/screenshots';
const prefix = process.argv[3] || '';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const report = [];
for (const [name, w, h, mobile] of [['desktop', 1440, 900, false], ['mobile', 390, 844, true]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('requestfailed', r => errors.push('FAILED ' + r.url()));
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // scroll through to trigger lazy loads / reveals
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 120)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/${prefix}${name}-above-fold.png` });
  await page.screenshot({ path: `${out}/${prefix}${name}-full.png`, fullPage: true });
  const info = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, height: document.body.scrollHeight,
    brokenImgs: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src),
    links: [...document.querySelectorAll('a')].map(a => a.textContent.trim() + ' -> ' + a.getAttribute('href')),
    h1: [...document.querySelectorAll('h1')].map(e => e.textContent.trim()),
    text: document.body.innerText,
  }));
  report.push({ name, errors, ...info });
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
