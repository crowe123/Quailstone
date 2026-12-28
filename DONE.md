# DONE.md — phase log

| Phase | State | Notes |
|---|---|---|
| 0 Research and discovery | done, Gate 0 approved | `RESEARCH.md`; raw files in `research/raw/` |
| 1 Architecture | done | 85 URLs; data-driven from `src/config.ts`, content collections and JSON data files |
| 2 Design system and scaffold | done | Astro 5.18, Tailwind 3.4, self-hosted fonts, one inline module script |
| 3 Templates and copy | done, Gate 3 approved | 71 content pages plus 14 structural pages; neutral wording throughout |
| 4 Images | done, shown at Gate 4 | 136 photos (GPT Image 2 via kie.ai), logo lockups, favicon set |
| 5 SEO, schema and agent layer | done | LocalBusiness block on home and contact only; markdown mirrors, `llms.txt`, `.well-known` |
| 6 QA gates | done | results under "Final checks" below |
| 7 Build, deploy, handoff | live on quailstonelandscaping.com | `HANDOFF.md` |
| 8 Mentions and links | not started (after launch) | targets in `HANDOFF.md` |

## Deviations from the guide, and why

- **Astro 5, not the latest major.** The `@astrojs/tailwind` integration the guide specifies supports Astro up to version 5. Versions are pinned in `package.json`.
- **Brand wording.** The guide asks for sentences in which the brand performs the work ("{Brand} lifts settled slabs"). By the owner's decision the site says the brand arranges the work and an independent contractor carries it out, so those sentences are written without the brand as actor.
- **Services live in a content collection**, not `services.json`. Each service is one markdown file with frontmatter, which carries the same fields.
- **Forms.** The two-step form uses CSS (`:has`) and no JavaScript, so the contact, tools and resources pages add no script for it.
- **Images are captioned as example images** and their alt text describes what is shown without a place name, because they are generated, not photographs of real San Diego jobs.
- **Number density.** The guide asks money pages for 27 or more numbers and under 1.2 per 100 words. Both are met by writing secondary figures as words.
- **Lighthouse SEO flags two things on purpose:** the `Content-Signal` line in `robots.txt` (the guide requires it; validators do not know it) and two "Read more" links per money page (the guide requires generic link wording).
- **No video.** No real video was supplied, so every embed is a map and no VideoObject schema is output.
- **Tree services, fire pits and pergolas** have no pages of their own (see `RESEARCH.md`).

## Independent reviews

Every content page was checked by a reviewer that did not write it: facts opened at their sources, rules checked that a script cannot check. Corrections were applied before the neutral-wording pass.

| Scope | Sources opened | Corrections |
|---|---|---|
| Gate 3 pages and scaffold | — | 7 serious, about 18 smaller (recorded in `RESEARCH.md`) |
| 18 service pages | 220 | 22 edits across 10 pages |
| 12 area pages | 88 | 5 edits across 4 pages |
| 32 guides | 160 | 10 edits across 8 pages |
| 8 articles | all sources opened | 1 phrase softened; no factual errors |

## Final checks

| Check | Result |
|---|---|
| `node scripts/useou-check.mjs` (strict) | 85 pages checked, 0 with failures, 0 broken internal links; sitemap holds 84 URLs |
| Launch blockers reported by the checker | none: phone, address and hours are supplied or confirmed; `npm run check -- --launch` passes |
| Visual crawl, 84 pages at 375, 768 and 1280px | 0 issues |
| Lighthouse mobile, four page types | performance 98 to 100, accessibility 100, best practices 100, SEO 85 to 92 (the deductions are the `Content-Signal` line in robots.txt and two "Read more" links the guide requires) |
| Calculator, quiz, two-step contact form | tested in a browser; form posts to the Formspree endpoint |
| Formspree test submission | passed: a submission made in a browser on the live contact page was delivered to the owner's inbox (owner confirmed). An earlier scripted test with a dummy address was accepted but not delivered, most likely filtered as spam |

## Deployment

Cloudflare Pages project `quailstone-landscaping`, production branch `main`, live at https://quailstone-landscaping.pages.dev.

- All 507 files requested from the live preview; every one returned 200 with content.
- Every response on the preview address carries `X-Robots-Tag: noindex`, including HTML pages, markdown mirrors, `robots.txt` and the 404 page.
- Markdown mirrors are served as `text/markdown`.
- `quailstonelandscaping.com` is attached and live (the owner approved it). All 507 files return 200 on the domain; the 84 HTML pages carry no noindex header or tag, the 84 markdown copies stay noindex, and the preview address stays noindex.
- DNS: the Namecheap parking A record and `www` parking CNAME were replaced by proxied CNAMEs to `quailstone-landscaping.pages.dev`. The email-forwarding MX and SPF records were left as they were.
- `www` and `http` both redirect (301) to `https://quailstonelandscaping.com`; "Always Use HTTPS" is on.
- Google Search Console: domain property verified by a DNS TXT record; the owner submitted `sitemap-index.xml`.
- Bing Webmaster Tools: imported from Search Console by the owner.
- IndexNow: key file live at the site root; all 84 sitemap URLs submitted, accepted with HTTP 202.
