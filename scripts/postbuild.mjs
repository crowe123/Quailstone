// After the build: writes a markdown mirror for every page (/x/ -> /x.md, / -> /index.md),
// then llms.txt and llms-full.txt from the same content. Run by `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const DIST = 'dist';
const cfg = fs.readFileSync('src/config.ts', 'utf8');
const pick = (re) => cfg.match(re)?.[1] ?? '';
const site = {
  brand: pick(/brand: '([^']+)'/), url: pick(/url: '([^']+)'/), phone: pick(/display: '([^']+)', e164/), email: pick(/email: '([^']*)'/),
  street: pick(/street: '([^']*)'/), city: pick(/city: '([^']+)',\n    region/), region: pick(/region: '([^']+)'/), zip: pick(/postalCode: '([^']*)'/),
  hours: pick(/hours: \{ display: '([^']+)'/), area: pick(/serviceArea: '([^']+)'/),
};
const address = [site.street, `${site.city}, ${site.region} ${site.zip}`.trim()].filter(Boolean).join(', ');

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
const clean = (s) => s.replace(/\s+/g, ' ').trim();

function inline(node) {
  let out = '';
  for (const c of node.childNodes) {
    if (c.nodeType === 3) { out += c.text; continue; }
    const tag = c.tagName?.toLowerCase();
    if (!tag || ['script', 'style', 'svg', 'iframe', 'button'].includes(tag)) continue;
    if (tag === 'a') { const h = c.getAttribute('href') ?? ''; const t = clean(inline(c)); out += t ? `[${t}](${h.startsWith('/') ? site.url + h : h})` : ''; }
    else if (tag === 'strong' || tag === 'b') out += `**${clean(inline(c))}**`;
    else if (tag === 'br') out += ' ';
    else out += inline(c);
  }
  return out;
}

function block(node, lines) {
  for (const c of node.childNodes) {
    if (c.nodeType === 3) continue;
    const tag = c.tagName?.toLowerCase();
    if (!tag || ['script', 'style', 'svg', 'iframe', 'form', 'nav', 'button', 'astro-island', 'progress'].includes(tag)) { if (tag === 'astro-island') lines.push('_Interactive tool: open the page in a browser to use it._', ''); continue; }
    if (/^h[1-6]$/.test(tag)) { lines.push('#'.repeat(+tag[1]) + ' ' + clean(inline(c)), ''); continue; }
    if (tag === 'a') { const t = clean(inline(c)); const h = c.getAttribute('href') ?? ''; if (t) lines.push(`[${t}](${h.startsWith('/') ? site.url + h : h})`, ''); continue; }
    if (tag === 'p' || tag === 'address') { const t = clean(inline(c)); if (t) lines.push(t, ''); continue; }
    if (tag === 'ul' || tag === 'ol') { let i = 0; for (const li of c.querySelectorAll(':scope > li')) { i++; const t = clean(inline(li)); if (t) lines.push(`${tag === 'ol' ? i + '.' : '-'} ${t}`); } lines.push(''); continue; }
    if (tag === 'dl') { const kids = c.querySelectorAll('dt, dd'); let cur = ''; for (const k of kids) { if (k.tagName === 'DT') cur = clean(inline(k)); else lines.push(`- **${cur}:** ${clean(inline(k))}`); } lines.push(''); continue; }
    if (tag === 'img') { const alt = c.getAttribute('alt'); if (alt) lines.push(`_Image: ${alt}_`, ''); continue; }
    block(c, lines);
  }
}

const pages = [];
for (const f of walk(DIST)) {
  const url = '/' + path.relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/');
  const root = parse(fs.readFileSync(f, 'utf8'));
  const title = root.querySelector('title')?.text ?? '';
  const desc = root.querySelector('meta[name=description]')?.getAttribute('content') ?? '';
  const main = root.querySelector('main');
  const lines = [];
  if (main) block(main, lines);
  const body = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  const md = `# ${title}\n\n> ${desc}\n\nURL: ${site.url}${url}\n\n${body}\n`;
  const out = url === '/' ? path.join(DIST, 'index.md') : path.join(DIST, url.replace(/\/$/, '') + '.md');
  fs.writeFileSync(out, md);
  pages.push({ url, title, desc, body, h1: clean(root.querySelector('h1')?.text ?? title) });
}

const by = (re) => pages.filter((p) => re.test(p.url)).sort((a, b) => a.url.localeCompare(b.url));
const services = by(/^\/services\/[^/]+\/$/), areas = by(/^\/areas\/[^/]+\/$/), guides = by(/^\/guide\/[^/]+\/$/), articles = by(/^\/articles\/[^/]+\/$/);
const link = (p) => `- [${p.h1 === 'Landscaping' && p.url.startsWith('/areas/') ? p.title.split(':')[0] : p.h1}](${site.url}${p.url}): ${p.desc.replace(/ \(\d{3}\) \d{3}-\d{4}$/, '')}`;
const get = (u) => pages.find((p) => p.url === u);

const llms = `# ${site.brand}

> ${site.brand} arranges residential landscaping in ${site.area}: design, hardscape, retaining walls, irrigation, planting, lawns, artificial turf, drainage, lighting and garden care. The work is carried out by an independent local landscape contractor. Work follows California's Model Water Efficient Landscape Ordinance and the City of San Diego Landscape Standards. Prices published on the site are third-party San Diego County ranges with the source named beside each figure.

- Phone: ${site.phone}
${site.email ? `- Email: ${site.email}\n` : ''}${address ? `- Address: ${address}\n` : ''}- Hours: ${site.hours}
- Service area: ${site.area}
- Website: ${site.url}/

## Services

${services.map(link).join('\n')}

## Areas Served

${areas.map(link).join('\n')}

## Optional

- [About](${site.url}/about/)
- [Contact](${site.url}/contact/)
- [Guides](${site.url}/guide/): ${guides.length} guides on costs, permits, rebates and hiring
- [Articles](${site.url}/articles/): ${articles.length} articles
- [Cost calculator](${site.url}/tools/cost-calculator/)
- [Full site as one file](${site.url}/llms-full.txt)
`;
fs.writeFileSync(path.join(DIST, 'llms.txt'), llms);

const entry = (p, full) => `### ${p.title}\n\nURL: ${site.url}${p.url}\n\n${full ? p.body : p.desc}\n`;
const full = [`# ${site.brand}: full site content\n`, '## Homepage\n', entry(get('/'), true), '## Services\n', ...services.map((p) => entry(p, true)),
  '## Service Areas\n', ...areas.map((p) => entry(p, true)), '## Articles\n', ...articles.map((p) => entry(p, false)),
  '## Guides\n', ...guides.map((p) => `- [${p.h1}](${site.url}${p.url})`), '',
  '## About\n', entry(get('/about/') ?? { title: 'About', url: '/about/', body: '', desc: '' }, true),
  '## Contact\n', `URL: ${site.url}/contact/\n\n- Name: ${site.brand}\n- Phone: ${site.phone}\n${site.email ? `- Email: ${site.email}\n` : ''}${address ? `- Address: ${address}\n` : ''}- Hours: ${site.hours}\n- Service area: ${site.area}\n`].join('\n');
fs.writeFileSync(path.join(DIST, 'llms-full.txt'), full);
console.log(`postbuild: ${pages.length} markdown mirrors, llms.txt (${llms.length} bytes), llms-full.txt (${full.length} bytes)`);
