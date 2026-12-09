// Sliced full-page screenshots for design review.
// usage: node shots.mjs <url> <outPrefix> [width=1440] [theme=light|dark] [sliceHeight=1800] [storageKey=theme]
// Writes <outPrefix>_0.png, <outPrefix>_1.png, … and prints the page height.
// Needs Playwright and pngjs resolvable from the current folder:
//   npm i -D playwright pngjs && npx playwright install chromium
import { chromium } from 'playwright';
import pngjs from 'pngjs';
import { writeFileSync } from 'node:fs';

const { PNG } = pngjs;
const [url, out, w = '1440', theme = 'light', slice = '1800', storageKey = 'theme'] = process.argv.slice(2);
if (!url || !out) {
  console.error('usage: node shots.mjs <url> <outPrefix> [width] [light|dark] [sliceHeight] [storageKey]');
  process.exit(1);
}

const width = Number(w);
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width, height: width > 600 ? 900 : 844 },
  reducedMotion: 'reduce', // reveals and count-ups show their final state
  colorScheme: theme,
});
// Most sites read the saved theme before first paint; set it under the site's key.
await context.addInitScript(([key, value]) => {
  try { localStorage.setItem(key, value); } catch {}
}, [storageKey, theme]);

const page = await context.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
// Scroll through once so lazy images and observers fire, then return to the top.
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
    scrollTo(0, y);
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
  scrollTo(0, 0);
});
await page.waitForTimeout(800);

const png = PNG.sync.read(await page.screenshot({ fullPage: true }));
const sliceHeight = Number(slice);
for (let i = 0, y = 0; y < png.height; i++, y += sliceHeight) {
  const h = Math.min(sliceHeight, png.height - y);
  const part = new PNG({ width: png.width, height: h });
  PNG.bitblt(png, part, 0, y, png.width, h, 0, 0);
  writeFileSync(`${out}_${i}.png`, PNG.sync.write(part));
}
console.log('height', png.height);
await browser.close();
