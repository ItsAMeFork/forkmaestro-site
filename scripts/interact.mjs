import { chromium } from '/mnt/bot/box/.npm/_npx/9833c18b2d85bc59/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [name,w,h] of [['desktop',1440,900],['mobile',390,844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  const abyss = page.getByRole('button', { name: /Abyss/ }).or(page.getByRole('tab', { name: /Abyss/ })).or(page.getByRole('radio', { name: /Abyss/ })).first();
  await abyss.scrollIntoViewIfNeeded(); await abyss.click(); await page.waitForTimeout(1200);
  await page.locator('#arenas').screenshot({ path: `_logs/int-${name}-abyss.png` });
  const ast = page.getByRole('button', { name: /Astral/ }).or(page.getByRole('tab', { name: /Astral/ })).or(page.getByRole('radio', { name: /Astral/ })).first();
  await ast.click(); await page.waitForTimeout(1200);
  await page.locator('#arenas').screenshot({ path: `_logs/int-${name}-astral.png` });
  const ob = page.getByRole('button', { name: /Obsidian/ }).or(page.getByRole('tab', { name: /Obsidian/ })).or(page.getByRole('radio', { name: /Obsidian/ })).first();
  await ob.scrollIntoViewIfNeeded(); await ob.click(); await page.waitForTimeout(1500);
  await page.locator('#squad').screenshot({ path: `_logs/int-${name}-obsidian.png` });
  const pull = page.getByRole('button', { name: /^Pull$/ }).first();
  await pull.click(); await page.waitForTimeout(2500);
  await page.locator('#squad').screenshot({ path: `_logs/int-${name}-pull.png` });
}
await browser.close();
