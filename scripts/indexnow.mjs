// Tells IndexNow (Bing and the other engines that share it) which pages are new or changed.
// Run after a deploy:  node scripts/indexnow.mjs            submits every page in the built sitemap
//                      node scripts/indexnow.mjs /contact/  submits only the paths given
// The key is the name of the 32-character .txt file in public/, which is served at the site root.
import fs from 'node:fs';
const host = fs.readFileSync('src/config.ts', 'utf8').match(/domain: '([^']+)'/)[1];
const key = fs.readdirSync('public').map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);
if (!key) throw new Error('No IndexNow key file found in public/');
const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((p) => `https://${host}${p}`)
  : [...fs.readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URLs submitted, HTTP ${res.status} ${res.statusText}`, (await res.text()).slice(0, 200));
if (res.status !== 200 && res.status !== 202) process.exitCode = 1;
