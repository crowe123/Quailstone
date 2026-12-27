// USEOU + QA checks across the built HTML (Phase 6). Usage: node scripts/useou-check.mjs [--verbose]
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const DIST = process.env.DIST || 'dist';
const BRAND = 'Quailstone';
const verbose = process.argv.includes('--verbose');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
// --allow-unbuilt: mid-build runs. Skips checks that depend on pages and images not built yet
// (links to unbuilt pages, image counts, header/footer link counts). Never use it for the final gate.
const allowUnbuilt = process.argv.includes('--allow-unbuilt');
// --launch: also fail while src/config.ts still lists placeholder inputs.
const launch = process.argv.includes('--launch');

// Names: brand, places, agencies, standards, materials, plants, product types.
// A sentence "starts with a name" when it opens with the brand, a place, an agency or standard,
// a named source, or a material or plant (the guide: "brand, place, material, standard").
// Abstract nouns such as Cost, Access, Design or Slope are deliberately NOT in this list.
const NAMES = ['Quailstone','San Diego','California','City of San Diego','City code','City','County','La Jolla','Pacific Beach','Ocean Beach','Point Loma','Clairemont','Mira Mesa','Carmel Valley','North Park','Rancho Bernardo','Rancho Santa Fe','Poway','Escondido','Carlsbad','Oceanside','Encinitas','Chula Vista','Ramona','Fallbrook','El Cajon','Mount Soledad','Bird Rock','Muirlands','Village','Torrey pine','Torrey Pines','Miramar','Interstate','Coastal Overlay','MWELO','CSLB','WUCOLS','UC','USDA','EPA','SDCWA','SoCal','Civil Code','Zone','AB','LawnStarter','Install-It-Direct','Staples','Fixr','Cal-IPC','CMHA','Diablo','Vista','Google','Pavers','Paver','Concrete','Flagstone','Decomposed granite','Gravel','Mulch','Compost','Sod','Drip','Artificial turf','Turf','Tall fescue','Kikuyugrass','Clay','Lemonade berry','Toyon','Cleveland sage','Deer grass','Pocket gophers','WaterSense','Blue Line','Soil','Sand','Base rock','Drain pipe','Spray heads','Valves','Controllers','Compost','Iceplant','Shaw','Coyote brush','Manzanita','Palo verde','Bermudagrass','Fire Hazard','Environmentally Sensitive','Landscape Standards','Water Code','Contractors State License Board','National Weather Service','Miramar Greenery','Water Conservation Garden','Kichler','ENERGY STAR','DarkSky','Caltrans','LATC','CNPS','Calscape','Sweetwater','Otay','Olivenhain','San Dieguito','Helix','Padre Dam','Vallecitos','Rincon','NWS','CAL FIRE','Board of Forestry','Senate Bill','Assembly Bill','Business and Professions Code','Government Code','Public Resources Code','Title','Section','SDMC','Rain Bird','Hunter','Netafim','Belgard','Kurapia','Bermuda','St. Augustine','Ceanothus','Buckwheat','Agave','Aloe','Lavender','Rosemary','Bougainvillea','Jacaranda','Oak','Sycamore','Eucalyptus','Avocado','Citrus','Geogrid','Rebar','Jute','Boulder','Timber','Gabion','CMU','Segmental','Polymeric sand','Stucco','Travertine','Porcelain','Bark','Wood chips','Cardboard','Sheet mulching','Solarization','Rainbow','Fallbrook Public Utility District','Ramona Municipal Water District','Santa Fe Irrigation District','Covenant','Art Jury','Association','Wikipedia','Sunset','Angi','HomeAdvisor','Thumbtack','Homeblue','BLS','IRS','Formspree','Metropolitan Water District','MWD','State Water Board','Water Authority','Master Gardeners','Botanic Garden','Horticultural Society','Ready San Diego','Santa Ana','Red flag','Zone One','Zone Two','Zone Zero'];
const PRON = ['it','they','this','that','these','those','he','she'];
const QWORDS = ['who','what','when','where','why','how'];
const BANNED_TAGS = ['table','figure','pre','code'];
const BANNED_SCHEMA = ['FAQPage','HowTo','Article','BreadcrumbList','Product','Review','AggregateRating','Person','ProfilePage','Service','WebApplication'];
// Publication or update dates are banned; a date inside a law's schedule ("by February 28, 2027") is content, not a page date.
const DATE_RE = /\b(?:(?:last\s+)?(?:updated|published|posted|reviewed)\s*(?:on\b|:)|as of (?:January|February|March|April|May|June|July|August|September|October|November|December|20\d\d)|at the time of writing)/i;
const GENERIC_ANCHOR = /^(read more|learn more|see more|more|here|details|this page|full guide)$/i;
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
  if (ld.length && !['/', '/contact/'].includes(url) && /HomeAndConstructionBusiness|LocalBusiness/.test(ld.map((b) => b.text).join(''))) fail('LocalBusiness schema off home/contact');
  if (/itemscope|itemprop/.test(html)) fail('microdata');
  const main = root.querySelector('main');
  const mainText = main ? text(main) : '';
  const bodyAll = text(root.querySelector('body') ?? root);
  for (const r of BANNED_WORDS) { const m = bodyAll.match(r); if (m) fail(`banned wording "${m[0]}"`); }
  const dm = mainText.match(DATE_RE); if (dm) fail(`visible date or update wording "${dm[0]}"`);
  const ent = root.querySelector('[data-entity]')?.getAttribute('data-entity');
  if (ent && text(h1[0] ?? root).toLowerCase() !== ent.toLowerCase()) fail(`h1 "${text(h1[0])}" is not the main entity phrase "${ent}"`);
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
  for (const l of allLinks) if (isInt(l.href) && !all.has(norm(l.href)) && !fs.existsSync(path.join(DIST, norm(l.href)))) { brokenTotal++; if (!allowUnbuilt) fail(`broken internal link ${l.href}`); }
  for (const l of allLinks) if (/^https?:/.test(l.href) && /nofollow/.test(l.rel)) fail(`nofollow external link ${l.href}`);
  for (const l of allLinks) if (l.href.startsWith('http://')) fail(`non-https link ${l.href}`);
  const brokenHere = allLinks.filter((l) => isInt(l.href) && !all.has(norm(l.href)) && !fs.existsSync(path.join(DIST, norm(l.href)))).length;
  if (brokenHere) info.broken = brokenHere;
  if (allLinks.some((l) => isInt(l.href) && /nofollow/.test(l.rel))) fail('nofollow internal link');
  for (const l of allLinks) if (l.href.startsWith('tel:') && !/^tel:\+1\d{10}$/.test(l.href)) fail(`tel link not E.164: ${l.href}`);
  const uniq = (ls) => new Set(ls.filter((l) => isInt(l.href)).map((l) => norm(l.href)).filter((h) => h !== url));
  const prose = root.querySelector('[data-prose]');
  const srcList = prose?.querySelector('ul.sources');
  const ext = (ls) => ls.filter((l) => /^https?:\/\//.test(l.href) && !l.href.includes('quailstonelandscaping.com'));
  const social = /(^|\.)(facebook|instagram|twitter|x|youtube|tiktok|linkedin|pinterest|reddit|nextdoor)\.com$/;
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
    // Image captions are labels for example images, not body copy: they are left out of word and sentence statistics.
    clone.querySelectorAll('script,style,iframe,p.cap').forEach((n) => n.remove());
    const leadEl = root.querySelector('p.lead');
    const lead = leadEl ? text(leadEl) : '';
    const bodyText = text(clone);
    const wc = words(bodyText).length + words(lead).length;
    info.words = wc;
    // Chip lists hold place names, not sentences, so they are left out of sentence statistics.
    // Only text written as sentences (ending in a full stop) is measured; labels, list fragments and
    // comparison cells are not sentences.
    const paraText = clone.querySelectorAll('p,li,dd').filter((n) => !n.querySelector('p,li,dd') && !n.closest('ul.chips') && !n.closest('ul.linklist') && /[.!?]$/.test(text(n))).map((n) => text(n)).filter(Boolean);
    const sents = paraText.flatMap(sentences);
    const lens = sents.map((s) => words(s).length);
    info.sentences = sents.length;
    info.avgSentence = +(lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length)).toFixed(1);
    // A leading article does not stop a name from opening the sentence ("The City requires…").
    const startsName = (s0) => { const s = s0.replace(/^["“]/, '').replace(/^(The|A|An) /, ''); return NAMES.some((n) => s.startsWith(n + ' ') || s.startsWith(n + "'") || s.startsWith(n + '’') || s.startsWith(n + ',')); };
    if (process.argv.includes('--dump-openings')) for (const x of sents) if (!startsName(x)) console.log('   ·', x.slice(0, 70));
    info.namePct = Math.round(100 * sents.filter(startsName).length / Math.max(1, sents.length));
    info.noPronPct = Math.round(100 * sents.filter((s) => !PRON.includes(words(s)[0].toLowerCase().replace(/[^a-z]/g, ''))).length / Math.max(1, sents.length));
    const standalone = sents.filter((s, i) => lens[i] >= 8 && lens[i] <= 30 && !PRON.includes(words(s)[0].toLowerCase().replace(/[^a-z]/g, '')));
    info.standalone = standalone.length; info.standalonePct = Math.round(100 * standalone.length / Math.max(1, sents.length));
    const nums = (bodyText + ' ' + lead).match(/\$?\d[\d,]*(\.\d+)?/g) || [];
    info.numbers = nums.length; info.numPer100 = +(100 * nums.length / Math.max(1, wc)).toFixed(2);
    info.bold = clone.querySelectorAll('strong,b').length; info.boldPer1000 = +(1000 * info.bold / Math.max(1, wc)).toFixed(1);
    info.li = clone.querySelectorAll('li').length; info.ol = clone.querySelectorAll('ol').length;

    // Neutral wording: the brand arranges work and publishes this site; it never performs the work.
    const ALLOWED_AFTER_BRAND = new Set(['arranges', 'arranged', 'arrange', 'publishes', 'published', 'publish', 'takes', 'website', 'guide', 'page', 'site', 'and', 'or', 'is', 'in', 'at', 'on', 'by', 'for', 'to', 'with', 'from', 'through', 'does', 'cannot', 'may', 'tool', 'calculator', 'quiz', 'checklist']);
    const whole = bodyText + ' ' + lead;
    const bad = [...whole.matchAll(/Quailstone(?: Landscaping)?(?:['’]s)?\s+([A-Za-z]+)/g)].map((m) => m[1]).filter((w) => w !== 'Landscaping' && !ALLOWED_AFTER_BRAND.has(w.toLowerCase()));
    if (bad.length) fail(`brand used as the one doing the work (${bad.length}): Quailstone … ${[...new Set(bad)].slice(0, 6).join(', ')}`);
    const fp = whole.match(/\b(we|our|us)\b/gi);
    if (fp) fail(`first person in body copy (${fp.length}): ${[...new Set(fp.map((x) => x.toLowerCase()))].join(', ')}`);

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
      const generic = textLinks.filter((l) => isInt(l.href) && GENERIC_ANCHOR.test(l.t)).length;
      info.genericAnchors = generic;
      if (generic < 2) fail(`generic-wording internal links ${generic} (2+)`);
      if (!allowUnbuilt) {
        if (info.images < 10) fail(`images ${info.images} (10+)`);
        if (info.intAll < 69 && info.intAll < all.size - 1) fail(`internal links ${info.intAll} (69+, or every page on the site)`);
        if (info.intHeader < 35) fail(`header links ${info.intHeader} (35+)`);
        if (info.intFooter < 21) fail(`footer links ${info.intFooter} (21+)`);
      }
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
console.log(`\n${report.length} pages checked, ${failed} with failures, ${brokenTotal} broken internal links${allowUnbuilt ? ' (links to unbuilt pages tolerated: --allow-unbuilt)' : ''}`);
// ---- Site-wide checks
const site = [];
const smFiles = fs.readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
const smUrls = new Set(smFiles.flatMap((f) => [...fs.readFileSync(path.join(DIST, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)));
const built = [...all].filter((u) => u !== '/404.html');
for (const u of built) if (!smUrls.has(u)) site.push(`page missing from sitemap: ${u}`);
for (const u of smUrls) if (!all.has(u)) site.push(`sitemap lists a page that is not built: ${u}`);
const robots = fs.existsSync(path.join(DIST, 'robots.txt')) ? fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8') : '';
const smLine = robots.match(/^Sitemap:\s*(\S+)/m)?.[1];
if (!smLine || !fs.existsSync(path.join(DIST, new URL(smLine).pathname))) site.push('robots.txt Sitemap line does not point at a file in the build');
if (/^Disallow:\s*\/\S*/m.test(robots)) site.push('robots.txt disallows a path');
for (const u of built) { const md = u === '/' ? 'index.md' : u.replace(/\/$/, '') + '.md'; if (!fs.existsSync(path.join(DIST, md))) site.push(`markdown mirror missing: ${md}`); }
for (const f of ['llms.txt', 'llms-full.txt', '_headers', '.htaccess', 'agent-ready-webmcp.js', 'favicon.svg', 'favicon-32x32.png', 'favicon-16x16.png', 'apple-touch-icon.png', 'site.webmanifest', 'og-default.jpg', '.well-known/api-catalog', '.well-known/agent-card.json', '.well-known/agent-skills/index.json', '.well-known/mcp/server-card.json']) if (!fs.existsSync(path.join(DIST, f))) site.push(`missing file: ${f}`);
if (fs.existsSync(path.join(DIST, 'site.webmanifest'))) for (const i of JSON.parse(fs.readFileSync(path.join(DIST, 'site.webmanifest'), 'utf8')).icons) if (!fs.existsSync(path.join(DIST, i.src))) site.push(`manifest icon missing: ${i.src}`);
// noindex may appear for *.md only
const hdr = fs.existsSync(path.join(DIST, '_headers')) ? fs.readFileSync(path.join(DIST, '_headers'), 'utf8') : '';
const blocks = hdr.split(/\n(?=\S)/).filter((b) => /X-Robots-Tag:\s*noindex/i.test(b));
for (const b of blocks) { const pat = b.split('\n')[0].trim(); if (!/\.md$/.test(pat) && !/pages\.dev/.test(pat)) site.push(`_headers applies noindex to "${pat}" (allowed for *.md and the pages.dev preview host only)`); }
// every referenced local image exists
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:src|href)="(\/(?:images|fonts|brand|downloads)\/[^"]+)"/g)) if (!fs.existsSync(path.join(DIST, m[1]))) site.push(`missing asset ${m[1]} referenced by ${path.relative(DIST, f)}`);
// the old section name must not appear anywhere
for (const f of files) { const h = fs.readFileSync(f, 'utf8'); if (/\bblog\b/i.test(parse(h).querySelector('body')?.text ?? '') || /href="\/(blog|posts)\//.test(h)) site.push(`old section name (blog or /posts/) in ${path.relative(DIST, f)}`); }
console.log(`site-wide: ${site.length ? site.length + ' problems' : 'ok'} (${built.length} pages, ${smUrls.size} sitemap URLs)`);
for (const m of [...new Set(site)].slice(0, 40)) console.log('   -', m);
if (site.length) failed++;
const cfg = fs.readFileSync('src/config.ts', 'utf8');
const pending = (cfg.match(/pending: \[([^\]]*)\]/)?.[1] ?? '').split(',').map((x) => x.trim().replace(/'/g, '')).filter(Boolean);
if (pending.length) console.log(`LAUNCH BLOCKERS: placeholder inputs still in src/config.ts: ${pending.join(', ')}`);
if (failed || (launch && pending.length)) process.exitCode = 1;
