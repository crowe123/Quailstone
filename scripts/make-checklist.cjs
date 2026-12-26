// Renders scripts/assets/checklist.html to the gated PDF and a preview image for the resources page.
// Needs Playwright with Chromium available (it is not a project dependency).
const { chromium } = require('playwright');
const sharp = require('sharp');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.cwd() + '/scripts/assets/checklist.html'); await p.waitForTimeout(500);
  await p.pdf({ path: 'public/downloads/landscaper-hiring-checklist.pdf', format: 'Letter', printBackground: true });
  await p.setViewportSize({ width: 816, height: 1056 });
  const png = await p.screenshot();
  await sharp(png).resize(640).webp({ quality: 80 }).toFile('public/images/checklist-preview.webp');
  await b.close();
})();
