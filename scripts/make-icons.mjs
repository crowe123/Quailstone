// Derives the favicon set and manifest icons from the square brand mark.
import sharp from 'sharp';
import fs from 'node:fs';
const svg = fs.readFileSync('public/favicon.svg');
for (const [name, size] of [['favicon-16x16.png', 16], ['favicon-32x32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(svg, { density: 600 }).resize(size, size).png().toFile(`public/${name}`);
}
fs.writeFileSync('public/site.webmanifest', JSON.stringify({
  name: 'Quailstone Landscaping', short_name: 'Quailstone', start_url: '/', display: 'browser',
  background_color: '#ffffff', theme_color: '#22302a',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2) + '\n');
console.log('icons written');
