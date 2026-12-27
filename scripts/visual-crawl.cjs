// Visual sanity crawl: every page at 375, 768 and 1280px. Reports horizontal overflow, broken images, console errors.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
(async () => {
  const urls = walk('dist').map((f) => '/' + path.relative('dist', f).replace(/index\.html$/, ''));
  const b = await chromium.launch(); const issues = []; let n = 0;
  for (const w of [375, 768, 1280]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    await Promise.all(Array.from({ length: 6 }, async (_, k) => {
      const p = await ctx.newPage(); const errs = [];
      p.on('pageerror', (e) => errs.push(String(e).slice(0, 80)));
      p.on('response', (r) => { if (r.status() >= 400 && r.url().includes('localhost')) errs.push(r.status() + ' ' + r.url().replace('http://localhost:4321', '')); });
      for (let i = k; i < urls.length; i += 6) {
        errs.length = 0;
        await p.goto('http://localhost:4321' + urls[i], { waitUntil: 'load' });
        const r = await p.evaluate(async () => {
          document.querySelectorAll('img[loading=lazy]').forEach((im) => (im.loading = 'eager'));
          await Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((res) => { im.onload = im.onerror = res; setTimeout(res, 4000); })));
          return { ov: document.documentElement.scrollWidth - document.documentElement.clientWidth, broken: [...document.images].filter((im) => !im.naturalWidth).map((im) => im.getAttribute('src')), small: [...document.querySelectorAll('.prose p, .prose li')].some((e) => parseFloat(getComputedStyle(e).fontSize) < 16 && !e.classList.contains('cap')) };
        });
        n++;
        if (r.ov > 0) issues.push(`${w}px overflow ${r.ov}px: ${urls[i]}`);
        if (r.broken.length) issues.push(`${w}px broken images on ${urls[i]}: ${r.broken.slice(0, 2).join(', ')}`);
        if (r.small) issues.push(`${w}px body text under 16px: ${urls[i]}`);
        if (errs.length) issues.push(`${w}px errors on ${urls[i]}: ${[...new Set(errs)].slice(0, 3).join(' | ')}`);
      }
      await p.close();
    }));
    await ctx.close();
  }
  await b.close();
  console.log(`crawled ${urls.length} pages x 3 widths = ${n} loads; issues: ${issues.length}`);
  for (const i of [...new Set(issues)].slice(0, 30)) console.log('  -', i);
})();
