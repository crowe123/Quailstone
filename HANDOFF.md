# Handoff: Quailstone Landscaping

Site: quailstonelandscaping.com · Static Astro build · Host: Cloudflare Pages
Guide followed: R&R Master Site Prompt v1.4. Research and the keyword map: `RESEARCH.md`. Phase log: `DONE.md`.

## What this site is

A lead-generation site for landscaping in San Diego County. Quailstone Landscaping arranges the work; an independent local contractor carries it out. The copy is written that way throughout (no page says Quailstone performs the work), and the footer and About page carry a one-line disclosure taken from `site.disclosure` in `src/config.ts`.

## Before the site goes live on the domain

`npm run check -- --launch` fails until this list in `src/config.ts` (`pending`) is empty. It is empty now: every input is supplied or confirmed.

| Input | Where | Today |
|---|---|---|
| Phone | `site.phone` (display and E.164) | supplied: (619) 539-1658 |
| Address | `site.address` | supplied: Industrious, Downtown, 401 West A Street, Suite 200, San Diego, CA 92101 |
| Email | `site.email` | none yet; optional, empty renders nowhere |
| Hours | `site.hours` | confirmed by the owner: Monday to Saturday, 7 a.m. to 6 p.m. |

Visits are counted by Cloudflare Web Analytics, which is switched on for the zone in Cloudflare and added to pages by Cloudflare, not by this code (the owner chose to keep it; the privacy page says so). Google Analytics 4 is set by `ga4Id` in `src/config.ts`: it loads on every page of the real domain only (never on previews), counts page visits, sends `phone_tap` for taps on phone links and `lead_form_sent` for form submissions, and sends no form contents. Emptying `ga4Id` removes the script and its privacy section together. By the owner's decision the site shows no contractor license number (the site arranges work and does not carry it out); the analytics and license fields were removed from `config.ts`.

The form endpoint is set (`https://formspree.io/f/xvkrddkq`).

The Cloudflare preview address sends `X-Robots-Tag: noindex` on every page, so nothing can be indexed until the real domain is attached. The real domain carries no such header.

## Swapping in a tenant's details (the NAP swap)

1. Edit `src/config.ts`: `phone`, `address`, `email`, `hours`, and remove those names from `pending`.
2. `npm run build`
3. `npm run check -- --launch` (must report zero failures and no launch blockers)
4. Redeploy `dist/`.

Nothing else needs editing. The name, address and phone are read from `config.ts` in every place they appear:

- header phone link, sticky mobile call bar, phone in page headers and sidebars
- footer `<address>` block
- contact page `<address>` block and map
- the LocalBusiness JSON-LD block on the homepage and contact page (those two pages only)
- meta descriptions (the `{phone}` token)
- `llms.txt` and `llms-full.txt`, and every markdown mirror (generated from the built pages)

To check consistency after a swap: `grep -rc "NEW PHONE" dist | grep -v ":0" | wc -l`.

## Page inventory (85 URLs)

| Type | Count | Pattern |
|---|---|---|
| Home | 1 | `/` |
| Hubs | 5 | `/services/`, `/areas/`, `/guide/`, `/articles/`, `/tools/` |
| Core service pages | 10 | `/services/{service}/` |
| Specialist service pages | 8 | `/services/{service}/` |
| Area pages | 12 | `/areas/{place}/` |
| Guides | 32 | `/guide/{topic}/` |
| Articles | 8 | `/articles/{topic}/` |
| Tools | 2 | `/tools/cost-calculator/`, `/tools/yard-quiz/` |
| Other | 6 | `/resources/`, `/about/`, `/contact/`, `/leave-a-review/`, `/privacy/`, `/terms/` |
| 404 | 1 | `/404.html` |

Every page also has a markdown mirror (`/x/` → `/x.md`), served with `noindex`.

## Money terms

| Page | Search phrase | Monthly searches (San Diego) |
|---|---|---|
| `/services/landscaping/` | landscaping san diego | 590 |
| `/services/landscape-design/` | landscape design san diego | 140 |
| `/services/artificial-turf/` | artificial turf san diego | 140 |
| `/services/gardening/` | gardener san diego | 140 |
| `/services/retaining-walls/` | retaining wall san diego | 90 |
| `/services/pavers/` | pavers san diego | 70 |
| `/services/sprinkler-repair/` | sprinkler repair san diego | 70 |
| `/services/sod-installation/` | sod san diego | 70 |
| `/services/hardscaping/` | hardscaping san diego | 40 |
| `/services/drought-tolerant/` | drought tolerant landscaping san diego | 10 |

The full keyword map, one row per URL, is in `RESEARCH.md` section (a).

## Checks that run on every build

- `npm run build`: writes the discovery files, builds, then writes the markdown mirrors, `llms.txt` and `llms-full.txt`.
- `npm run check`: the USEOU and QA rules across every built page, plus site-wide checks (sitemap matches built pages, robots.txt, mirrors, assets exist, noindex only on `*.md` and the preview host, no broken internal links). Add `--launch` to fail on placeholders. Add `--verbose` to see each page's measurements.
- `node scripts/visual-crawl.cjs` (with `npm run preview` running): loads every page at 375, 768 and 1280px and reports horizontal overflow, broken images and errors.

## Lead form on the Landscaping page (trial)

`/services/landscaping/` has the lead form beside its opening text, switched on by `heroForm: true` in `src/content/services/landscaping.md`. The USEOU guide keeps forms off service pages, so this is a trial on one page. The form counts as the page's one sales prompt; the prompt at the foot becomes a plain phone band. To undo it, set `heroForm: false` and rebuild. To extend it, add the same line to another service page. Submissions carry the source "Landscaping page". Its styles are in `src/components/HeroFormStyles.astro`.

## Deploying

Cloudflare Pages project: `quailstone-landscaping`. `dist/` is uploaded directly.

It is live at https://quailstone-landscaping.pages.dev, which is set to noindex.

- On any computer, with a Cloudflare API token (Account > Cloudflare Pages > Edit): `npm run build`, then `CLOUDFLARE_API_TOKEN=<token> python3 scripts/deploy-cloudflare.py`. Wrangler does the same: `npx wrangler pages deploy dist --project-name=quailstone-landscaping`.
- In a Claude cloud session where that token is saved on the environment, the file-upload step is refused (the saved token replaces the short-lived upload token). The comments at the top of `scripts/deploy-cloudflare.py` explain the two-step route.

### IndexNow (Bing and partner engines)

The site's IndexNow key is the 32-character `.txt` file in `public/`, served at the site root. After a deploy that changes pages, run `node scripts/indexnow.mjs` to submit every page in the sitemap, or `node scripts/indexnow.mjs /contact/ /about/` for specific paths.

`public/_headers` (Cloudflare) and `public/.htaccess` (Apache or LiteSpeed, for example Hostinger) ship in every build with the same rules, so the site can move hosts. On Apache, upload the contents of `dist/` to `public_html`.

Attaching the domain: add `quailstonelandscaping.com` as a custom domain on the Pages project, wait for the certificate, then confirm `https://quailstonelandscaping.com/` loads and that `curl -sI https://quailstonelandscaping.com/ | grep -i x-robots` prints nothing.

## After launch: getting indexed

1. Google Search Console: add the domain property, submit `https://quailstonelandscaping.com/sitemap-index.xml`.
2. Bing Webmaster Tools: add the site (import from Search Console works), submit the same sitemap, and enable IndexNow.
3. Request indexing in Search Console (URL inspection) for the homepage, all 18 service pages, all 12 area pages and the cost guides.
4. Three to seven days later, search `site:quailstonelandscaping.com` and confirm the homepage, every service page, every area page and every cost guide appear. Request indexing again for any that are missing, and record the result at the end of `DONE.md`.
5. Monthly: check Search Console's page indexing report. Pages marked "crawled, not indexed" need improving or removing, not more pages beside them.

## Reviews and other proof (dormant until real)

The site ships with no reviews, ratings, testimonials, credentials or team section, because none exist. Four components are built and wired to `src/data/proof.json`, and each renders nothing while its list is empty:

| List in `proof.json` | Appears on | Entry shape |
|---|---|---|
| `testimonials` | homepage, after the pricing band | `{ "text", "name", "city", "source", "date" }` |
| `stats` | homepage, after the comparison blocks | `{ "value", "label" }` |
| `credentials` | About page | `{ "label" }` |
| `team` | About page | `{ "name", "label" }` |

Rules: only real, verifiable entries; reviews unedited beyond shortening and never incentivised; no review or rating schema, ever.

The review-collection kit is in `src/data/review-requests/` (request templates and instructions), `public/brand/review-card.svg` (printable QR card) and the `/leave-a-review/` page. Set `site.reviewUrl` to a Google, Facebook or Trustpilot review link to send customers straight there.

## Mentions and links (Phase 8)

Being named or linked by pages that already rank for the search is the strongest factor in the guide. These need a real operating business behind them, so they are for the tenant or owner to carry out. Targets, from `RESEARCH.md` section (h):

1. Directory lists that rank on page one: Yelp, Houzz and Thumbtack for "landscaping san diego"; Angi and HomeAdvisor just behind.
2. Trade and local bodies: ASLA San Diego (ranks for "landscape design"), CLCA San Diego chapter, the Walter Andersen Nursery referrals page.
3. Aim for three or more different sites linking directly to each core service page, not only to the homepage.
4. Link wording: mostly generic ("read more"), the bare address, or loose wording. Use the exact search phrase rarely.

Every listing and pitch must use true information. No self-written "best of" lists, no paid undisclosed placements, no automated link services.

## Things to re-check from time to time

Figures on the site come from named sources that change:

- City of San Diego water rates (effective January 1, 2026) appear on several pages.
- The turf replacement rebate ($2.00 per square foot through SoCal Water$mart) and the County's supplement, which the County's page says is on hold.
- Zone 0: the City's own documents give different dates, and the pages report each as published. The statewide effective date was not confirmed.
- Published contractor price ranges (Staples Landscaping calculator, Install-It-Direct contract data).
- The Rancho Santa Fe Association's website was offline during the build, so that page makes no claim about its design-review rules beyond naming the Association.

## Decisions left with the owner

- **Competitors are named.** Every price names its source, and the two local sources are other contractors (Staples Landscaping and Install-It-Direct). Removing the names means removing the figures.
- **Tree trimming and tree service** (170 and 210 monthly searches) have no pages. Landscapers may legally do some tree work; the pages were left out because those calls usually go to tree companies.
- **Logo.** The mark is a river stone with a quail's topknot plume, drawn as SVG (`public/brand/`). Replace the files there and `src/components/Mark.astro` to change it, then run `node scripts/make-icons.mjs`.
