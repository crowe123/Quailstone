import sharp from 'sharp';
import fs from 'node:fs';
const lib = JSON.parse(fs.readFileSync('src/data/image-library.json', 'utf8'));
const all = Object.entries(lib).flatMap(([page, items]) => items.map((i, n) => ({ page, n, ...i })));
const W = 384, H = 256, COLS = 5, PER = 25, PAD = 6, LABEL = 22;
const out = process.argv[2];
for (let s = 0; s * PER < all.length; s++) {
  const chunk = all.slice(s * PER, (s + 1) * PER);
  const rows = Math.ceil(chunk.length / COLS);
  const comps = [];
  for (let k = 0; k < chunk.length; k++) {
    const it = chunk[k]; const x = PAD + (k % COLS) * (W + PAD), y = PAD + Math.floor(k / COLS) * (H + LABEL + PAD);
    comps.push({ input: await sharp('public' + it.small).resize(W, H, { fit: 'cover' }).toBuffer(), left: x, top: y });
    const label = `${s * PER + k + 1}. ${it.page.replace('services/', 's/').replace('areas/', 'a/')} ${it.role}`;
    comps.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${LABEL}"><rect width="100%" height="100%" fill="#22302a"/><text x="6" y="16" font-family="sans-serif" font-size="13" fill="#fff">${label}</text></svg>`), left: x, top: y + H });
  }
  await sharp({ create: { width: PAD + COLS * (W + PAD), height: PAD + rows * (H + LABEL + PAD), channels: 3, background: '#f5f1e8' } }).composite(comps).jpeg({ quality: 82 }).toFile(`${out}/contact-sheet-${s + 1}.jpg`);
}
console.log('sheets:', Math.ceil(all.length / PER), 'images:', all.length);
