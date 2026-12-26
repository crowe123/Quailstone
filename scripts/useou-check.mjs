// USEOU + QA checks across the built HTML (Phase 6). Usage: node scripts/useou-check.mjs [--verbose]
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const DIST = 'dist';
const BRAND = 'Quailstone';
const verbose = process.argv.includes('--verbose');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);

// Names: brand, places, agencies, standards, materials, plants, product types.
const NAMES = ['Quailstone','San Diego','California','City','County','State','La Jolla','Pacific Beach','Ocean Beach','Clairemont','Mira Mesa','Carmel Valley','North Park','Rancho Bernardo','Rancho Santa Fe','Poway','Escondido','Carlsbad','Oceanside','Encinitas','Chula Vista','Ramona','Fallbrook','El Cajon','Mount Soledad','Bird Rock','Muirlands','Torrey Pines','Miramar','Coastal','MWELO','CSLB','WUCOLS','UC','USDA','EPA','SDCWA','SoCal','Civil Code','Zone','AB','LawnStarter','Install-It-Direct','Cal-IPC','CMHA','Diablo','Vista','Google','Pavers','Paver','Concrete','Flagstone','Decomposed granite','Gravel','Mulch','Compost','Sod','Drip','Irrigation','Artificial turf','Turf','Tall fescue','Kikuyugrass','Marathon','Soil','Clay','Slope','Access','Demolition','Retaining walls','Retaining wall','Walls','Landscaping','Landscape','Planting','Plant','Plants','Hardscape','Lawns','Lawn','Low-voltage','Static','Property','Pocket gophers','Homeowner associations','Marine','Mesa','Inland','Rain','Rainfall','Water','Brush','Permits','Permit','Grading','Fences','National','Local','Rebates','Rebate','Design','Drainage','French','Lighting','Labor','Labour','Materials','Native','Drought-tolerant','Low-water','Maintenance','Mowing','Gardeners','Gardener','Homeowners','Contractors','Contractor','Licensed','Unlicensed','Prices','Price','Costs','Cost'];
const PRON = ['it','they','this','that','these','those','he','she'];
const QWORDS = ['who','what','when','where','why','how'];
const BANNED_TAGS = ['table','figure','pre','code'];
const BANNED_SCHEMA = ['FAQPage','HowTo','Article','BreadcrumbList','Product','Review','AggregateRating','Person','ProfilePage','Service','WebApplication'];
const BANNED_WORDS = [/free (estimate|quote|consultation|assessment)/i, /family[- ](run|owned)/i, /award[- ]winning/i, /since (19|20)\d\d/i, /years (in business|of experience)/i, /\b(leverage|unlock|10x|game-changer|unparalleled|premier)\b/i, /\bwe (tested|measured)\b/i, /last updated/i, /\bblog\b/i];

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const words = (t) => (t.match(/[A-Za-z0-9$%'’\-.,]+/g) || []).filter((w) => /[A-Za-z0-9]/.test(w));
const text = (n) => n.text.replace(/\s+/g, ' ').trim();
const sentences = (t) => t.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+(?=[A-Z"“$0-9\[])/).map((s) => s.trim()).filter((s) => words(s).length >= 3);

function pageType(url) {
  if (url === '/') return 'home';
  if (/^\/services\/[^/]+\/$/.test(url)) return 'service';
  if (/^\/areas\/[^/]+\/$/.test(url)) return 'area';
  if (/^\/guide\/[^/]+\/$/.test(url)) return 'guide';
  if (/^\/articles\/[^/]+\/$/.test(url)) return 'article';
  return 'other';
}

const files = walk(DIST);
const all = new Set(files.map((f) => '/' + path.relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/')));
const report = [];
const titles = new Map(), descs = new Map();
let brokenTotal = 0;

for (const f of files) {
  const url = '/' + path.relative(DIST, f).replace(/index\.html$/, '');
  if (only && !url.includes(only)) continue;
  const html = fs.readFileSync(f, 'utf8');
  const root = parse(html);
  const type = pageType(url);
  const fails = [], info = {};
  const fail = (m) => fails.push(m);

  const title = root.querySelector('title')?.text ?? '';
  const desc = root.querySelector('meta[name=description]')?.getAttribute('content') ?? '';
  (titles.get(title) ?? titles.set(title, []).get(title)).push(url);
  (descs.get(desc) ?? descs.set(desc, []).get(desc)).push(url);
  if (title.length > 71) fail(`title ${title.length} chars (max 71)`);
  if (url !== '/404.html' && (desc.length < 140 || desc.length > 160)) fail(`description ${desc.length} chars (140–160)`);
  const canon = root.querySelector('link[rel=canonical]')?.getAttribute('href') ?? '';
  if (url !== '/404.html' && canon !== 'https://quailstonelandscaping.com' + url) fail(`canonical "${canon}"`);
  if (/noindex/i.test(root.querySelector('meta[name=robots]')?.getAttribute('content') ?? '')) fail('noindex meta');

  // Headings
  const hs = root.querySelectorAll('h1,h2,h3,h4,h5,h6');
  const h1 = root.querySelectorAll('h1');
  if (h1.length !== 1) fail(`${h1.length} h1 tags`);
  let prev = 0;
  for (const h of hs) { const l = +h.tagName[1]; if (prev && l > prev + 1) fail(`heading skip h${prev}→h${l} at "${text(h).slice(0, 40)}"`); prev = l; }
  const h2 = root.querySelectorAll('main h2').length, sub = root.querySelectorAll('main h2,main h3,main h4,main h5,main h6'), h36 = root.querySelectorAll('main h3,main h4,main h5,main h6').length;
  info.h2 = h2; info.sub = sub.length; info.h36 = h36;
  if (root.querySelectorAll('header h1,header h2,header h3,footer h1,footer h2,footer h3,footer h4').length) fail('heading tag in header/footer');

  // Banned tags, schema, wording
  for (const t of BANNED_TAGS) if (root.querySelectorAll(t).length) fail(`<${t}> present`);
  const ld = root.querySelectorAll('script[type="application/ld+json"]');
  if (ld.length > 1) fail(`${ld.length} JSON-LD blocks`);
  for (const b of ld) for (const s of BANNED_SCHEMA) if (new RegExp(`"@type":\\s*"${s}"`).test(b.text)) fail(`banned schema ${s}`);
  if (ld.length && !['/', '/contact/'].includes(url) && /LandscapingBusiness|LocalBusiness/.test(ld.map((b) => b.text).join(''))) fail('LocalBusiness schema off home/contact');
  if (/itemscope|itemprop/.test(html)) fail('microdata');
  const main = root.querySelector('main');
  const mainText = main ? text(main) : '';
  for (const r of BANNED_WORDS) { const m = mainText.match(r); if (m) fail(`banned wording "${m[0]}"`); }
  const prompts = root.querySelectorAll('[data-prompt]').length;
  if (prompts > 1) fail(`${prompts} sales prompts`);

  // Images
  for (const img of root.querySelectorAll('img')) {
    for (const a of ['width', 'height', 'alt', 'loading']) if (img.getAttribute(a) === undefined) fail(`img missing ${a}: ${img.getAttribute('src')}`);
    if (/example \d/i.test(img.getAttribute('alt') ?? '')) fail('placeholder alt');
  }
  info.images = main ? main.querySelectorAll('img').length : 0;
  info.embeds = root.querySelectorAll('iframe').length;

  // Links
  const isInt = (h) => h.startsWith('/') && !h.startsWith('//');
  const norm = (h) => h.split('#')[0].split('?')[0];
  const links = (scope) => scope ? scope.querySelectorAll('a[href]').map((a) => ({ href: a.getAttribute('href'), rel: a.getAttribute('rel') ?? '', t: text(a) })) : [];
  const allLinks = links(root);
  for (const l of allLinks) if (isInt(l.href) && !all.has(norm(l.href)) && !fs.existsSync(path.join(DIST, norm(l.href)))) { brokenTotal++; if (verbose) fail(`broken internal link ${l.href}`); }
  const brokenHere = allLinks.filter((l) => isInt(l.href) && !all.has(norm(l.href)) && !fs.existsSync(path.join(DIST, norm(l.href)))).length;
  if (brokenHere) info.broken = brokenHere;
  if (allLinks.some((l) => isInt(l.href) && /nofollow/.test(l.rel))) fail('nofollow internal link');
  for (const l of allLinks) if (l.href.startsWith('tel:') && !/^tel:\+1\d{10}$/.test(l.href)) fail(`tel link not E.164: ${l.href}`);
  const uniq = (ls) => new Set(ls.filter((l) => isInt(l.href)).map((l) => norm(l.href)).filter((h) => h !== url));
  const prose = root.querySelector('[data-prose]');
  const srcList = prose?.querySelector('ul.sources');
  const ext = (ls) => ls.filter((l) => /^https?:\/\//.test(l.href) && !l.href.includes('quailstonelandscaping.com'));
  const social = /(facebook|instagram|twitter|x|youtube|tiktok|linkedin|pinterest|reddit|nextdoor)\.com/;
  const dom = (h) => new URL(h).hostname.replace(/^www\./, '');
  info.intAll = uniq(allLinks).size; info.intHeader = uniq(links(root.querySelector('header'))).size; info.intFooter = uniq(links(root.querySelector('footer'))).size;
  info.sidebar = uniq(links(root.querySelector('[data-sidebar]'))).size;
  if (info.sidebar > 5) fail(`sidebar links ${info.sidebar} (max 5)`);
  if (!root.querySelector('nav.crumbs') && !['/', '/404.html'].includes(url)) fail('no breadcrumbs');

  if (prose) {
    const inSrc = new Set((srcList ? links(srcList) : []).map((l) => l.href));
    const proseLinks = links(prose);
    const bodyLinks = proseLinks.filter((l) => !(srcList && srcList.querySelectorAll('a').some((a) => a.getAttribute('href') === l.href && false)));
    // in-text external links = prose links minus the Sources list block
    const srcCount = srcList ? srcList.querySelectorAll('a').length : 0;
    const extAll = ext(proseLinks);
    const extInText = ext(links(prose).slice(0, proseLinks.length)).length - srcCount;
    const clone = parse(prose.outerHTML); clone.querySelectorAll('ul.sources').forEach((n) => n.remove());
    const textLinks = links(clone);
    const extText = ext(textLinks);
    const extDomains = new Set(extText.map((l) => dom(l.href)).filter((d) => !social.test(d)));
    info.extText = extText.length; info.extDomains = extDomains.size; info.intText = uniq(textLinks).size;
    const notInSources = extText.filter((l) => !inSrc.has(l.href));
    if (notInSources.length) fail(`${notInSources.length} in-text external links missing from Sources: ${notInSources.slice(0, 3).map((l) => l.href).join(' ')}`);

    // Body text metrics (Sources list excluded)
    clone.querySelectorAll('script,style,iframe').forEach((n) => n.remove());
    const leadEl = root.querySelector('p.lead');
    const lead = leadEl ? text(leadEl) : '';
    const bodyText = text(clone);
    const wc = words(bodyText).length + words(lead).length;
    info.words = wc;
    // Chip lists hold place names, not sentences, so they are left out of sentence statistics.
    const paraText = clone.querySelectorAll('p,li,dd').filter((n) => !n.querySelector('p,li,dd') && !n.closest('ul.chips')).map((n) => text(n)).filter(Boolean);
    const sents = paraText.flatMap(sentences);
    const lens = sents.map((s) => words(s).length);
    info.sentences = sents.length;
    info.avgSentence = +(lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length)).toFixed(1);
    const startsName = (s) => NAMES.some((n) => s.replace(/^["“]/, '').startsWith(n + ' ') || s.startsWith(n + "'") || s.startsWith(n + '’') || s.startsWith(n + ','));
    info.namePct = Math.round(100 * sents.filter(startsName).length / Math.max(1, sents.length));
    info.noPronPct = Math.round(100 * sents.filter((s) => !PRON.includes(words(s)[0].toLowerCase().replace(/[^a-z]/g, ''))).length / Math.max(1, sents.length));
    const standalone = sents.filter((s, i) => lens[i] >= 8 && lens[i] <= 30 && !PRON.includes(words(s)[0].toLowerCase().replace(/[^a-z]/g, '')));
    info.standalone = standalone.length; info.standalonePct = Math.round(100 * standalone.length / Math.max(1, sents.length));
    const nums = (bodyText + ' ' + lead).match(/\$?\d[\d,]*(\.\d+)?/g) || [];
    info.numbers = nums.length; info.numPer100 = +(100 * nums.length / Math.max(1, wc)).toFixed(2);
    info.bold = clone.querySelectorAll('strong,b').length; info.boldPer1000 = +(1000 * info.bold / Math.max(1, wc)).toFixed(1);
    info.li = clone.querySelectorAll('li').length; info.ol = clone.querySelectorAll('ol').length;

    // First paragraph
    const lw = words(lead).length;
    info.leadWords = lw;
    if (lw < 25 || lw > 44) fail(`lead ${lw} words (25–44)`);
    if (sentences(lead).length !== 1) fail(`lead is ${sentences(lead).length} sentences`);
    if (!lead.includes(BRAND)) fail('lead lacks brand');
    if (/\b(you|your)\b/i.test(lead)) fail('lead says you/your');
    if (QWORDS.includes(words(lead)[0]?.toLowerCase())) fail('lead opens with a question word');
    if (/^\S+(\s\S+){0,3}\s(is|are)\s(a|an|the)\b/i.test(lead)) fail('lead opens with a plain definition');
    const leadPos = html.indexOf('class="lead"');
    info.leadPos = leadPos;
    if (leadPos > 13000) fail(`lead at char ${leadPos} (must be within 13,000)`);

    // Question headings: direct answer of 8–60 words containing a number
    for (const h of clone.querySelectorAll('h2,h3,h4')) {
      if (!text(h).endsWith('?')) continue;
      const next = h.nextElementSibling;
      const a = next ? text(next) : '';
      const n = words(a).length;
      if (!next || next.tagName !== 'P' || n < 8 || n > 60 || !/\d/.test(a)) fail(`question "${text(h).slice(0, 45)}" answer ${n} words${/\d/.test(a) ? '' : ', no number'}`);
    }

    // Thresholds by page type
    const money = type === 'service' && /data-tier="core"/.test(html) || url === '/guide/landscaping-cost/' || url === '/guide/turf-cost/';
    info.money = money;
    if (money) {
      if (wc < 2500 || wc > 3500) fail(`words ${wc} (2,500–3,500)`);
      if (type === 'service') {
        if (h2 < 7 || h2 > 9) fail(`h2 count ${h2} (7–9)`);
        if (sub.length < 21) fail(`subheadings ${sub.length} (21+)`);
        if (h36 < 13) fail(`h3–h6 ${h36} (13+)`);
        if (info.numbers < 27) fail(`numbers ${info.numbers} (27+)`);
        if (info.embeds !== 1) fail(`embeds ${info.embeds} (exactly 1)`);
      } else if (h2 > 9) fail(`h2 count ${h2} (max 9)`);
      if (info.numPer100 >= 1.2) fail(`numbers per 100 words ${info.numPer100} (under 1.2)`);
      if (info.extText < 29) fail(`in-text external links ${info.extText} (29+)`);
      if (info.extDomains < 10) fail(`external domains ${info.extDomains} (10+)`);
      if (info.intText < 8) fail(`in-text internal links ${info.intText} (8+)`);
      if (info.sentences < 130) fail(`sentences ${info.sentences} (130+)`);
      if (info.standalone < 96) fail(`standalone sentences ${info.standalone} (96+)`);
    } else {
      if (wc < 1000) fail(`words ${wc} (1,000+)`);
      if (type !== 'service' && wc > 2000) fail(`words ${wc} (max 2,000 for supporting pages)`);
      if (h2 > 9) fail(`h2 count ${h2} (max 9)`);
      if (h36 < 1) fail('no h3 subheadings');
      if (info.extDomains < 5) fail(`external domains ${info.extDomains} (5+)`);
    }
    if (info.avgSentence < 18) fail(`avg sentence ${info.avgSentence} words (18+)`);
    if (info.namePct < 30 || info.namePct > 45) fail(`name-start sentences ${info.namePct}% (30–45%)`);
    if (info.noPronPct < 80) fail(`non-pronoun openings ${info.noPronPct}% (80%+)`);
    if (info.standalonePct < 74) fail(`standalone sentences ${info.standalonePct}% (74%+)`);
    if (info.bold > 18) fail(`bold tags ${info.bold} (max 18)`);
    if (info.li > 131) fail(`list items ${info.li} (max 131)`);
    if (info.li < 1) fail('no list');

    // Search phrase placement, from data attributes written by the templates
    const phrase = root.querySelector('[data-phrase]')?.getAttribute('data-phrase');
    if (phrase) {
      const p = phrase.toLowerCase();
      if (!title.toLowerCase().startsWith(p)) fail(`title does not start with "${phrase}"`);
      const hits = sub.filter((h) => text(h).toLowerCase().includes(p)).length;
      if (hits !== 1) fail(`${hits} subheadings contain "${phrase}" (exactly 1)`);
    }
  }
  if (type === 'service' || type === 'guide' || type === 'area' || type === 'article') {
    const seg = url.split('/').filter(Boolean);
    if (seg.length !== 2) fail(`URL has ${seg.length} segments`);
    if (url.length >= 30) fail(`URL path ${url.length} chars (under 30)`);
    if (/san-diego|california|\bca\b/.test(url)) fail('state or major-city name in URL');
  }
  report.push({ url, type, fails, info });
}

for (const [t, u] of titles) if (u.length > 1) report.push({ url: u.join(', '), type: 'dup', fails: [`duplicate title "${t}"`], info: {} });
for (const [d, u] of descs) if (u.length > 1 && d) report.push({ url: u.join(', '), type: 'dup', fails: ['duplicate meta description'], info: {} });

let failed = 0;
for (const r of report.sort((a, b) => a.url.localeCompare(b.url))) {
  if (r.fails.length) failed++;
  console.log(`${r.fails.length ? 'FAIL' : 'ok  '} ${r.url} [${r.type}]`);
  if (verbose || r.fails.length) { if (Object.keys(r.info).length) console.log('     ', JSON.stringify(r.info)); for (const m of r.fails) console.log('      -', m); }
}
console.log(`\n${report.length} pages checked, ${failed} with failures, ${brokenTotal} broken internal links`);
