// Writes the .well-known discovery documents. Runs before every build so the hash of the
// WebMCP script in agent-skills/index.json always matches the file that ships.
import fs from 'node:fs';
import crypto from 'node:crypto';
const cfg = fs.readFileSync('src/config.ts', 'utf8');
const pick = (re) => cfg.match(re)?.[1] ?? '';
const brand = pick(/brand: '([^']+)'/), url = pick(/url: '([^']+)'/);
const sha = crypto.createHash('sha256').update(fs.readFileSync('public/agent-ready-webmcp.js')).digest('hex');
const w = (p, o) => { fs.mkdirSync(p.split('/').slice(0, -1).join('/'), { recursive: true }); fs.writeFileSync(p, JSON.stringify(o, null, 2) + '\n'); };
w('public/.well-known/api-catalog', { linkset: [{ anchor: url + '/', 'service-doc': [{ href: url + '/llms.txt', type: 'text/plain' }], describedby: [{ href: url + '/llms-full.txt', type: 'text/plain' }, { href: url + '/sitemap-index.xml', type: 'application/xml' }], item: [{ href: url + '/.well-known/agent-card.json', type: 'application/json' }, { href: url + '/.well-known/agent-skills/index.json', type: 'application/json' }, { href: url + '/.well-known/mcp/server-card.json', type: 'application/json' }] }] });
w('public/.well-known/agent-card.json', { name: brand, description: `${brand} website: landscaping services, areas, guides and price information for San Diego County. Read-only content for agents.`, url: url + '/', version: '1.0.0', capabilities: { streaming: false }, defaultInputModes: ['text'], defaultOutputModes: ['text'], skills: [{ id: 'read-page-markdown', name: 'Read a page as markdown', description: 'Every page has a markdown mirror at the same path with a .md extension.' }, { id: 'read-site-summary', name: 'Read the site summary', description: 'llms.txt lists the business facts, services and areas; llms-full.txt is the whole site in one file.' }] });
w('public/.well-known/agent-skills/index.json', { skills: [{ name: 'agent-ready-webmcp', description: 'Browser script that registers get_current_page_markdown and list_agent_ready_resources with navigator.modelContext when available.', url: url + '/agent-ready-webmcp.js', sha256: sha }] });
w('public/.well-known/mcp/server-card.json', { name: brand, description: 'A hosted MCP server is planned. Until then, use the markdown mirrors and llms.txt.', status: 'planned', url: null });
console.log('well-known documents written; webmcp sha256', sha.slice(0, 12));
