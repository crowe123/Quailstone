// Converts generated PNGs to WebP (1280w and 640w), with descriptive file names, and writes
// src/data/image-library.json. Usage: node scripts/process-images.mjs <dir-with-pngs>
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2] || '.image-cache';
const shots = JSON.parse(fs.readFileSync('scripts/assets/shots.json', 'utf8'));
const OUT = 'public/images';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const lib = {};
let missing = 0, heavy = [];

// Fits an image under a byte budget: lower quality first, then step the width down.
async function fit(input, widths, maxBytes) {
  let last;
  for (const width of widths) {
    for (const q of [76, 68, 60, 52, 46, 40]) {
      last = await sharp(input).resize(width).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer();
      if (last.length <= maxBytes) return last;
    }
  }
  return last;
}

for (const [page, list] of Object.entries(shots)) {
  lib[page] = [];
  for (let n = 0; n < list.length; n++) {
    const { role, scene } = list[n];
    const png = path.join(SRC, `${page.replace('/', '__')}__${String(n).padStart(2, '0')}__${role}.png`);
    if (!fs.existsSync(png)) { missing++; continue; }
    // Full descriptive slug, cut at a word boundary, never mid-word.
    const words = slug(scene).split('-'); let name = '';
    for (const w of words) { if ((name + '-' + w).length > 78) break; name = name ? name + '-' + w : w; }
    name = name.replace(/(-(and|with|a|an|the|of|in|on|at|to|for|by|from|beside|behind|near|before|after|over))+$/, '');
    const dir = path.join(OUT, page.split('/')[0]); fs.mkdirSync(dir, { recursive: true });
    const base = `${name}`;
    const big = await fit(png, [1280, 1152, 1024, 960], 150 * 1024), small = await fit(png, [640, 576], 80 * 1024);
    fs.writeFileSync(path.join(dir, base + '.webp'), big); fs.writeFileSync(path.join(dir, base + '-640.webp'), small);
    // Header photos also get a mid-size file, so phones do not download the desktop image.
    let mid = null;
    if (role === 'hero') { mid = await fit(png, [880], 70 * 1024); fs.writeFileSync(path.join(dir, base + '-880.webp'), mid); }
    if (big.length > 150 * 1024) heavy.push(base);
    const meta = await sharp(big).metadata(), sm = await sharp(small).metadata();
    const web = `/images/${page.split('/')[0]}/${base}`;
    const prefix = role === 'before' ? 'Example “before” image: ' : role === 'after' ? 'Example “after” image: ' : 'Example image: ';
    lib[page].push({ role, src: `${web}.webp`, small: `${web}-640.webp`, srcset: mid ? `${web}-640.webp ${sm.width}w, ${web}-880.webp 880w, ${web}.webp ${meta.width}w` : `${web}-640.webp ${sm.width}w, ${web}.webp ${meta.width}w`, smallWidth: sm.width, width: meta.width, height: meta.height, alt: cap(scene), caption: prefix + scene + '.' });
  }
}
fs.writeFileSync('src/data/image-library.json', JSON.stringify(lib, null, 1) + '\n');
const hero = lib['services/landscaping']?.find((i) => i.role === 'hero');
if (hero) await sharp(path.join('public', hero.src)).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile('public/og-default.jpg');
console.log(`processed ${Object.values(lib).reduce((a, b) => a + b.length, 0)} images; missing ${missing}; over 150 KB: ${heavy.length}`);
