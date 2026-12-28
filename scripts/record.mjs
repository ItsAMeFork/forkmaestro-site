import { chromium } from '/mnt/bot/box/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
import fs from 'node:fs';
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
let n = 0; const stamps = [];
cdp.on('Page.screencastFrame', async (f) => {
  const i = n++;
  fs.writeFileSync(`/workspace/forkmaestro-site/_logs/frames/f${String(i).padStart(5,'0')}.jpg`, Buffer.from(f.data, 'base64'));
  stamps.push(f.metadata.timestamp);
  try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch {}
});
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1440, maxHeight: 900, everyNthFrame: 1 });
const sleep = (ms) => page.waitForTimeout(ms);
const smoothScrollTo = async (selector, ms) => {
  await page.evaluate(async ([sel, ms]) => {
    const el = document.querySelector(sel);
    const target = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 40);
    const start = window.scrollY; const t0 = performance.now();
    await new Promise((res) => {
      const step = (t) => {
        const p = Math.min(1, (t - t0) / ms); const e = p < 0.5 ? 2*p*p : 1 - Math.pow(-2*p+2, 2)/2;
        window.scrollTo(0, start + (target - start) * e);
        if (p < 1) requestAnimationFrame(step); else res();
      };
      requestAnimationFrame(step);
    });
  }, [selector, ms]);
};
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
await page.mouse.move(720, 450);
await sleep(1500);
// hero parallax sweep
await page.mouse.move(250, 380, { steps: 40 }); await sleep(500);
await page.mouse.move(1250, 520, { steps: 60 }); await sleep(500);
await page.mouse.move(720, 420, { steps: 30 }); await sleep(900);
// arenas
await smoothScrollTo('#arenas', 1100); await sleep(700);
await page.getByRole('button', { name: /Abyss/ }).first().click(); await sleep(1700);
await page.getByRole('button', { name: /Astral/ }).first().click(); await sleep(1700);
await page.getByRole('button', { name: /Moonlit/ }).first().click(); await sleep(1200);
// slot
await smoothScrollTo('#squad', 1100); await sleep(800);
const spin = page.getByRole('button', { name: /^Spin/ }).first();
await spin.click(); await sleep(4200);
// tilt card
const card = page.locator('.unit-card').first();
let b = await card.boundingBox();
if (b) {
  await page.mouse.move(b.x + b.width*0.5, b.y + b.height*0.5, { steps: 10 });
  await page.mouse.move(b.x + b.width*0.9, b.y + b.height*0.15, { steps: 25 }); await sleep(700);
  await page.mouse.move(b.x + b.width*0.1, b.y + b.height*0.85, { steps: 30 }); await sleep(700);
  await page.mouse.move(b.x + b.width*0.5, b.y + b.height*0.5, { steps: 15 });
}
await spin.click(); await sleep(4000);
await sleep(500);
await cdp.send('Page.stopScreencast');
await sleep(300);
fs.writeFileSync('/workspace/forkmaestro-site/_logs/frames/stamps.json', JSON.stringify(stamps));
console.log('frames', n);
await ctx.close();
await browser.close();
