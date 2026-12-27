// Writes the .well-known discovery documents. Runs before every build so the hash of the
// WebMCP script in agent-skills/index.json always matches the file that ships.
import fs from 'node:fs';
import crypto from 'node:crypto';
// Clear Astro's content cache first. Rendered markdown is cached, and the phone number is
// written into it, so a stale cache would ship an old number after config.ts changes.
fs.rmSync('.astro-cache', { recursive: true, force: true });
const cfg = fs.readFileSync('src/config.ts', 'utf8');
const pick = (re) => cfg.match(re)?.[1] ?? '';
const brand = pick(/brand: '([^']+)'/), url = pick(/url: '([^']+)'/);
const sha = crypto.createHash('sha256').update(fs.readFileSync('public/agent-ready-webmcp.js')).digest('hex');
const w = (p, o) => { fs.mkdirSync(p.split('/').slice(0, -1).join('/'), { recursive: true }); fs.writeFileSync(p, JSON.stringify(o, null, 2) + '\n'); };
w('public/.well-known/api-catalog', { linkset: [{ anchor: url + '/', 'service-doc': [{ href: url + '/llms.txt', type: 'text/plain' }], describedby: [{ href: url + '/llms-full.txt', type: 'text/plain' }, { href: url + '/sitemap-index.xml', type: 'application/xml' }], item: [{ href: url + '/.well-known/agent-card.json', type: 'application/json' }, { href: url + '/.well-known/agent-skills/index.json', type: 'application/json' }, { href: url + '/.well-known/mcp/server-card.json', type: 'application/json' }] }] });
w('public/.well-known/agent-card.json', { name: brand, description: `${brand} website: landscaping services arranged in San Diego County, with areas, guides and published price information. Read-only content for agents.`, url: url + '/', version: '1.0.0', capabilities: { streaming: false }, defaultInputModes: ['text'], defaultOutputModes: ['text'], skills: [{ id: 'read-page-markdown', name: 'Read a page as markdown', description: 'Every page has a markdown mirror at the same path with a .md extension.' }, { id: 'read-site-summary', name: 'Read the site summary', description: 'llms.txt lists the business facts, services and areas; llms-full.txt is the whole site in one file.' }] });
w('public/.well-known/agent-skills/index.json', { skills: [{ name: 'agent-ready-webmcp', description: 'Browser script that registers get_current_page_markdown and list_agent_ready_resources with navigator.modelContext when available.', url: url + '/agent-ready-webmcp.js', sha256: sha }] });
w('public/.well-known/mcp/server-card.json', { name: brand, description: 'A hosted MCP server is planned. Until then, use the markdown mirrors and llms.txt.', status: 'planned', url: null });
console.log('well-known documents written; webmcp sha256', sha.slice(0, 12));

// ---- Image manifest: assigns processed images to pages. Guides and articles reuse the images of
// their parent service, so every page has images without generating a set per page.
const libPath = 'src/data/image-library.json';
if (fs.existsSync(libPath)) {
  const lib = JSON.parse(fs.readFileSync(libPath, 'utf8'));
  const fm = (file, key) => fs.readFileSync(file, 'utf8').match(new RegExp('^' + key + ':\\s*"?([^"\\n]+)"?\\s*$', 'm'))?.[1]?.trim();
  const list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : []);
  const img = (i) => ({ src: i.src, srcset: i.srcset, width: i.width, height: i.height, alt: i.alt, caption: i.caption });
  const card = (i) => ({ src: i.small, srcset: i.srcset, width: i.smallWidth ?? 640, height: Math.round((i.smallWidth ?? 640) * i.height / i.width) });
  const man = {};
  for (const [page, items] of Object.entries(lib)) {
    if (!items.length) continue;
    const hero = items.find((i) => i.role === 'hero');
    man[page] = { hero: hero && img(hero), card: hero && card(hero), gallery: items.filter((i) => i.role === 'g').map(img), inline: items.filter((i) => ['i', 'before', 'after'].includes(i.role)).map(img) };
  }
  if (man['services/landscaping']) man.home = { hero: man['services/landscaping'].hero };
  const reuse = (dir, key, parentKey, moneyLen) => {
    for (const f of list(dir)) {
      const id = f.replace(/\.md$/, ''); const parent = fm(`${dir}/${f}`, parentKey); const order = Number(fm(`${dir}/${f}`, 'order') ?? 0);
      const src = lib['services/' + parent] ?? []; if (!src.length) continue;
      const money = moneyLen.includes(id);
      const pool = money ? src : src.filter((i) => i.role !== 'hero');
      const n = money ? pool.length : Math.min(2, pool.length);
      const picks = Array.from({ length: n }, (_, k) => pool[(order + k * 3) % pool.length]).filter((v, k, a) => a.indexOf(v) === k);
      man[`${key}/${id}`] = { inline: picks.map(img) };
    }
  };
  reuse('src/content/guides', 'guides', 'parentService', ['landscaping-cost', 'turf-cost']);
  reuse('src/content/articles', 'articles', 'moneyPage', []);
  fs.writeFileSync('src/data/images.json', JSON.stringify(man, null, 1) + '\n');
  console.log('image manifest written for', Object.keys(man).length, 'pages');
}
