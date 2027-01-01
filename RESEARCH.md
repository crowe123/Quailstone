# RESEARCH.md — Quailstone Landscaping (Gate 0)

Research date: 2026-12-26. Guide: R&R Master Site Prompt v1.4.

## Inputs as they stand

| Input | Value | Status |
|---|---|---|
| NICHE | Landscaping | set |
| CITY_METRO | San Diego, CA | set |
| BRAND_NAME | Quailstone Landscaping | supplied |
| DOMAIN | quailstonelandscaping.com (active zone in the Cloudflare account) | supplied |
| PHONE | — | pending; placeholder in `src/config.ts` until supplied |
| ADDRESS | — | pending; placeholder in `src/config.ts` until supplied |
| EMAIL | — | pending |
| FORM_ENDPOINT | — | pending (LocusPilot or Formspree URL) |
| SERVICE_AREA | "San Diego and San Diego County" | proposed |
| COMPETITORS | nearmanlandscaping.com, greendreams-landscapes.com, pacific-landscape.com, grnway.com, installitdirect.com | researched |
| REFERENCE_SITE | installitdirect.com (homepage only) | proposed |
| PROOF_ASSETS | NONE | default |
| EMERGENCY_NICHE | no | proposed |
| DESIGN_MOOD | "grounded, warm, exact" | proposed |
| HOST | cloudflare | set |
| VIDEO_URLS | NONE (map embeds) | default |
| AUTHOR | NONE | default |
| Analytics | Google Analytics 4 (G-4BL4NM2Y9W) and Cloudflare Web Analytics | supplied and kept on by the owner |

## How the data was gathered, and its limits

- Live Google results, AI Overviews, People-also-ask and local packs: DataForSEO, location San Diego, desktop, depth 20, eight terms. Full export in `research/raw/live-serp-dataforseo.md`. Google masks result URLs in this response, so positions are read from the breadcrumb and title of each result.
- Reddit: Reddit blocks this environment, so thread bodies were not read. 110 thread titles with the snippet Google shows are in `research/raw/reddit-threads.md`.
- Search volumes: DataForSEO / Google Ads, San Diego location, 143 terms. Full list in `research/raw/search-volumes-san-diego.txt`.
- Autocomplete: 1,794 genuine Google suggestions from 1,012 seeds (`research/raw/autocomplete.txt`). Google also invents tail suggestions for any seed; those were separated out and not counted.
- Competitor teardown, semantic baseline and reference-site measurements: headless Chromium and direct fetches (`research/raw/serp-competitors.md`). **That file's rankings come from a second, non-located capture (Startpage, which relays Google results without a location).** Where the two captures disagree, the San Diego-located DataForSEO capture is the one to trust, and statements below say which capture they rest on.
- Local rules, rebates, price bands and service areas: primary sources, each with its URL (`research/raw/local-truth.md`). 66 items there are tagged `[UNVERIFIED]` and must not be published as fact until checked.
- Not obtained: Reddit thread text (blocked from this environment), `site:` indexed-page counts (sitemap URL counts used instead), backlink data and domain ratings.

---

## (a) Keyword map

One row per planned URL. No primary keyword appears twice. Volumes are monthly searches in the San Diego location; "ac" means genuine autocomplete demand with volume too small for Google Ads to report. Every path is under 30 characters, sits in one folder, and contains no state or major-city name.

### Home and hubs

| URL | Type | Primary keyword | Main entity phrase (H1) | Supporting terms | Intent |
|---|---|---|---|---|---|
| `/` | Home | quailstone landscaping | Landscaping and Outdoor Construction | landscape company, design-build, yard remodel | brand |
| `/services/` | Hub | quailstone landscaping services (hub; no search term targeted) | Landscaping Services | links to every service | navigation |
| `/areas/` | Hub | quailstone service areas (hub; no search term targeted) | Service Areas | north county, east county, south bay | navigation |
| `/guide/` | Hub | san diego landscaping guides | Landscaping Guides | cost, permits, rebates | info |
| `/articles/` | Hub | san diego landscaping articles | Articles | seasonal, news | info |
| `/tools/` | Hub | landscaping cost tools (hub; no search term targeted) | Landscaping Tools | calculator, quiz | navigation |

### Core service pages (money pages, 2,500–3,500 words)

| URL | Primary keyword (vol) | Main entity phrase (H1) | Supporting terms | Intent |
|---|---|---|---|---|
| `/services/landscaping/` | **landscaping san diego (590)** | Landscaping | landscaper, landscapers, landscaping companies (140), landscape contractor (40), residential landscaping, backyard / front yard landscaping | BOFU head term |
| `/services/landscape-design/` | landscape design san diego (140) | Landscape Design | landscape architect (90), garden design, 3D design, design-build | BOFU planned |
| `/services/artificial-turf/` | artificial turf san diego (140, CPC $60) | Artificial Turf | artificial grass, synthetic turf, turf installation, pet turf, putting green | BOFU planned |
| `/services/pavers/` | pavers san diego (70) | Pavers | paver installation, paver patio, paver driveway, permeable pavers | BOFU planned |
| `/services/hardscaping/` | hardscaping san diego (40) | Hardscaping | hardscape, concrete patio, flagstone, decomposed granite, outdoor kitchen, fire pit, pergola | BOFU planned |
| `/services/retaining-walls/` | retaining wall san diego (90) | Retaining Walls | retaining wall contractor (CPC $43), block wall, wall repair | BOFU planned |
| `/services/sprinkler-repair/` | sprinkler repair san diego (70) | Sprinkler Repair | irrigation repair, irrigation system, drip irrigation, leak detection | BOFU same-week |
| `/services/sod-installation/` | sod san diego (70) | Sod Installation | sod installation, lawn installation, Marathon sod | BOFU planned |
| `/services/gardening/` | gardener san diego (140) | Gardening | landscape maintenance, lawn care (90), lawn service, yard maintenance, lawn mowing | BOFU recurring |
| `/services/drought-tolerant/` | drought tolerant landscaping san diego (ac) | Drought-Tolerant Landscaping | xeriscape (20), water-wise landscaping, succulent garden, lawn alternatives | BOFU planned |

### Long-tail service pages (supporting pages, 1,000–1,500 words)

| URL | Primary keyword | Main entity phrase (H1) | How it differs from its parent |
|---|---|---|---|
| `/services/turf-removal/` | turf removal san diego (ac, strong) | Turf Removal | Removing a lawn and handling the $2.00/sq ft rebate paperwork; parent is drought-tolerant, which covers the new planting |
| `/services/zone-0-landscaping/` | zone 0 san diego (90) | Zone 0 Landscaping | Ember-resistant 0–5 ft retrofit around existing homes; different buyer (compliance deadline) |
| `/services/brush-clearing/` | brush clearing san diego (ac, strong) | Brush Clearing | Brush management Zones One and Two on canyon lots, weed abatement notices |
| `/services/native-gardens/` | native plant landscaping san diego (ac; "native plants san diego" 320) | Native Plant Gardens | Calscape species, habitat goals, establishment watering; distinct from generic low-water planting |
| `/services/slope-landscaping/` | hillside landscaping san diego (ac) | Slope Landscaping | Erosion control, jute netting, slope planting, grading thresholds |
| `/services/yard-drainage/` | yard drainage san diego (ac, strong) | Yard Drainage | French, area and channel drains ("french drain san diego" is a supporting term); pooling water; distinct trade problem |
| `/services/turf-cleaning/` | turf cleaning san diego (110) | Artificial Turf Cleaning | Existing turf owners, pet odor, infill top-up and seam repair; different buyer from install |
| `/services/landscape-lighting/` | landscape lighting san diego (20) | Landscape Lighting | Low-voltage systems, fixtures, transformers |

Flagged near-duplicates and how they are settled:

- **landscaping vs landscaper vs landscaping companies**: the same search. "Landscaping", "landscaper" and "landscapers" each show 590 with near-identical results; "landscaping companies" shows 140 and returns the same local companies. Combined on `/services/landscaping/`.
- **pavers vs hardscaping**: split. A "pavers" searcher wants interlocking pavers; "hardscaping" covers concrete, flagstone, decomposed granite and outdoor structures. The hardscaping page links to pavers and does not target paver terms.
- **artificial turf (install) vs turf cleaning vs turf removal**: split. "Turf removal" in San Diego searches means removing natural grass for the rebate; turf cleaning is for existing synthetic lawns.
- **gardener vs lawn care vs landscape maintenance**: combined on `/services/gardening/`. One buyer, one recurring service.
- **drought tolerant vs xeriscape vs native gardens**: drought tolerant and xeriscape are synonyms, so combined. Native gardens is split because the plant list, goals and establishment method differ.
- **sprinkler repair vs irrigation install vs drip**: combined; drip conversion is a section plus a guide.
- **city pages vs the head term**: each city page targets "landscaping {place}"; `/services/landscaping/` keeps "landscaping san diego".
- **Left out on purpose**: tree trimming (170) and tree service (210). Tree service is its own trade with its own license class (D-49), and although CSLB lists tall-tree pruning as work a C-27 or a D-49 may do, tree removal and trimming leads normally go to tree companies. This is a judgment about lead fit, not a legal bar, so say if you want these pages. "Fire pit san diego" (320) and "pergola san diego" (90) look like product or venue searches; both are covered as sections of hardscaping, not as pages. Say if you want any of these as pages.

### Area pages

H1 on every area page is the main entity phrase "Landscaping"; the place name goes in a line above the H1, the title, the opening sentence and one H2.

| URL | Tier | Primary keyword (vol) | Local angle (sourced in `local-truth.md`) |
|---|---|---|---|
| `/areas/la-jolla/` | primary | landscaping la jolla (10, CPC $15) | Coastal bluff code: native or drought-tolerant plants only, 40-ft setback; Mount Soledad slopes; ETo 40 in/yr |
| `/areas/chula-vista/` | primary | landscaping chula vista (30) | West side older lots vs master-planned east side; 9.20 in rainfall |
| `/areas/carlsbad/` | primary | landscaping carlsbad (10) | Three lagoons, old Village vs planned southeast, coastal overlay |
| `/areas/escondido/` | primary | landscaping escondido (20) | Inland valley extremes (115°F / 13°F), larger agricultural lots |
| `/areas/rancho-bernardo/` | primary | landscaping rancho bernardo (ac none; chosen for substance) | ETo 57 in/yr vs 40 at the coast; granitic outcrops; 2007 Witch Creek Fire |
| `/areas/encinitas/` | secondary | landscaping encinitas (10) | Bluff failures, five communities, gas leaf-blower ban (2019) |
| `/areas/poway/` | secondary | landscaping poway (10) | Nearly 80% of land in the very-high fire hazard zone; rural lots |
| `/areas/oceanside/` | secondary | landscaping oceanside (20) | San Luis Rey river valley, 11.86 in rain, 20°F record low |
| `/areas/clairemont/` | secondary | landscaping clairemont | 1950s canyon-rim tracts, brush management zones; a Reddit thread asking for a Clairemont landscaper ranked #12 in the non-located capture |
| `/areas/rancho-santa-fe/` | small town | landscaping rancho santa fe (10) | Covenant and Art Jury landscape rules, eucalyptus history |
| `/areas/ramona/` | small town | landscaping ramona | USDA 9b frost, 117°F record, 16.04 in rain, vineyards |
| `/areas/fallbrook/` | small town | landscaping fallbrook | Avocado groves, water-district detachment |

Held back until more is confirmed: Coronado, Del Mar, Solana Beach (thin or unverified facts), El Cajon, Point Loma, Carmel Valley, Scripps Ranch (alternates with enough material).

### Guides (BoFu-adjacent only)

| URL | Parent service | Primary keyword | Type |
|---|---|---|---|
| `/guide/landscaping-cost/` | landscaping | how much does landscaping cost in san diego | cost guide, 2,500–3,500 words |
| `/guide/landscaper-rates/` | landscaping | landscaper hourly rate san diego | cost |
| `/guide/landscape-design-cost/` | landscape-design | landscape design cost san diego | cost |
| `/guide/turf-cost/` | artificial-turf | artificial turf cost san diego | cost guide, 2,500–3,500 |
| `/guide/paver-cost/` | pavers | paver patio cost san diego | cost |
| `/guide/retaining-wall-cost/` | retaining-walls | retaining wall cost san diego | cost |
| `/guide/sprinkler-repair-cost/` | sprinkler-repair | sprinkler repair cost san diego | cost |
| `/guide/sod-cost/` | sod-installation | sod installation cost san diego | cost |
| `/guide/gardener-cost/` | gardening | gardener cost san diego | cost |
| `/guide/french-drain-cost/` | yard-drainage | french drain cost san diego | cost |
| `/guide/xeriscape-cost/` | drought-tolerant | xeriscape cost san diego | cost |
| `/guide/brush-clearing-cost/` | brush-clearing | brush clearing cost san diego | cost |
| `/guide/turf-rebate/` | turf-removal | san diego turf replacement rebate | rebate |
| `/guide/rain-barrel-rebate/` | drought-tolerant | rain barrel rebate san diego | rebate |
| `/guide/retaining-wall-permit/` | retaining-walls | retaining wall permit san diego (20) | permit |
| `/guide/grading-permit/` | slope-landscaping | grading permit san diego | permit |
| `/guide/zone-0-rules/` | zone-0-landscaping | zone 0 rules san diego | code |
| `/guide/brush-management/` | brush-clearing | brush management zones san diego | code |
| `/guide/watering-rules/` | sprinkler-repair | san diego watering restrictions | code |
| `/guide/mwelo-rules/` | landscape-design | water efficient landscape ordinance san diego | code |
| `/guide/hoa-landscape-rules/` | drought-tolerant | hoa drought tolerant landscaping california | code |
| `/guide/turf-ban-ab-1572/` | gardening | ab 1572 non functional turf | code |
| `/guide/landscaper-license/` | landscaping | landscaping license california c-27 | vetting |
| `/guide/contractor-deposit/` | landscaping | california contractor deposit limit | vetting |
| `/guide/hiring-a-landscaper/` | landscaping | how to choose a landscaper san diego | decision |
| `/guide/landscaper-ghosted/` | landscaping | landscaper abandoned job what to do | what-to-do-now |
| `/guide/who-to-hire/` | landscape-design | landscape designer vs landscape architect | vs |
| `/guide/pavers-vs-concrete/` | pavers | pavers vs concrete patio | vs |
| `/guide/turf-vs-sod/` | artificial-turf | artificial turf vs real grass | vs |
| `/guide/drip-vs-sprinklers/` | sprinkler-repair | drip irrigation vs sprinklers | vs |
| `/guide/kurapia-vs-grass/` | sod-installation | kurapia vs grass | vs |
| `/guide/retaining-wall-types/` | retaining-walls | retaining wall types | decision |

### Articles (8), tools and other pages

| URL | Category | Topic |
|---|---|---|
| `/articles/fall-planting/` | seasonal | Why October to January is planting season in coastal Southern California |
| `/articles/santa-ana-prep/` | seasonal | Preparing a yard for Santa Ana winds and red-flag days |
| `/articles/turf-conversion/` | walkthrough | What a typical front-yard turf conversion looks like start to finish (illustrative, not a customer story) |
| `/articles/paver-patio-job/` | walkthrough | What a typical paver patio job looks like start to finish (illustrative) |
| `/articles/zone-0-timeline/` | news | Zone 0 timeline: City adoption and the statewide rules |
| `/articles/2026-water-rates/` | news | City of San Diego 2026 water rates and what they do to irrigation bills |
| `/articles/garden-events/` | events | San Diego garden tours, plant sales and Master Gardener seminars |
| `/articles/water-classes/` | events | Free water-agency landscape classes and workshops |

Other pages: `/tools/cost-calculator/`, `/tools/yard-quiz/`, `/resources/`, `/about/`, `/contact/`, `/leave-a-review/`, `/privacy/`, `/terms/`, `/404.html`.

**Planned total: 85 URLs** (1 home, 5 hubs, 18 services, 12 areas, 32 guides, 8 articles, 2 tools, 7 other). Any page that cannot reach its word count with real, sourced material gets dropped, not padded.

---

## (b) Competitor gap table

Page one for "landscaping san diego" (DataForSEO, San Diego, 2026-12-26):

1. Reddit thread "Having trouble picking a landscaping company? San diego."
2. nearmanlandscaping.com
3. Yelp "The Best 10 Landscaping in San Diego"
4. pacific-landscape.com
5. BrightView (commercial)
6. Houzz
7. Thumbtack "10 Best Landscaping Companies"
8. grnway.com (Greenway)
9. sandiegolandscapesolutions.com
10. thelandscapecompanyus.com

Local pack: Nearman Landscaping (5.0, 68), Modern Yardz (4.9, 106), Del Mar Landscapes (5.0, 57). Google Maps shows 120 listings, its display cap; median review count 21.5. Demand is real and the map pack is not locked up by giants.

| | Nearman | Green Dreams | Pacific | Greenway | Install-It-Direct |
|---|---|---|---|---|---|
| Sitemap URLs | 10 | 43 | 9 | 200 | 265 |
| Service pages | 8 routes | 6 | 0 | about 15 | about 28 |
| City/area pages | 0 | 0 | 0 | 24 | 46 |
| Words on ranking page | 822 | 1,094 | about 640 | 3,275 | 2,956 |
| Prices published | no | no | no | wide ranges | per sq ft + real jobs |
| Calculator | no | no | no | no | pavers, turf |
| Guides or blog | no | no | no | yes | yes |
| Primary prompt | call | call | call/email | form | form |

Every local company result on page one is a homepage. Two of them, Nearman (822 words) and Pacific (about 640), rank with under 900 words.

What none of the five has (checked against homepages, pricing pages and sitemap slugs, so "not found" rather than proven absent):

| Gap | Why it matters |
|---|---|
| Prices for ordinary jobs: sod, sprinkler repair, cleanup, maintenance plans, drought-tolerant conversion | The two sites that publish prices start at $25,000 design-build projects. Nobody answers "what does it cost" for the general buyer. |
| A whole-yard cost calculator | Only paver and turf calculators exist. "Landscaping cost san diego calculator" is a Google related search. |
| City of San Diego neighbourhood pages with substance | The content-rich sites target the suburbs; none has a Clairemont or La Jolla landing page. |
| Turf-rebate walkthrough by water agency | The County rebate page appeared on page one in the non-located capture only; it is not on the San Diego-located page one. Rebate demand is better evidenced by autocomplete and People-also-ask. |
| Maintenance as a priced product | Recurring lead type with high call intent. |
| Stand-alone small-job pages with prices | Sprinkler repair, sod, drainage, cleanup. |
| CSLB C-27 licence explanation with the lookup link and the $1,000 threshold | The #1 result is a thread about not knowing who to trust. |
| Designer vs landscaper vs gardener, for ordinary budgets | Existing versions are aimed at luxury buyers. |
| Phone number and a short form both above the fold, on a fast page | The reference site has no click-to-call above its footer. |

Not gaps: published project prices, suburb city pages, Zone 0 content and financing pages each exist on at least one competitor.

---

## (c) Question list

65 questions are in `research/raw/questions.md` (47 autocomplete clusters, 18 forum titles), each with source, parent service, intent bucket and ON-SITE/OFF-SITE class. People-also-ask questions captured live:

| Question | Parent | Bucket | Class |
|---|---|---|---|
| How much does landscaping cost in San Diego? | landscaping | cost | ON-SITE |
| What is a realistic budget for landscaping? | landscaping | cost | ON-SITE |
| What is a fair price for landscaping per hour? | landscaping | cost | ON-SITE |
| Is $100 an hour too much for landscape work? | landscaping | cost | ON-SITE |
| What is the most expensive part of landscaping? | landscaping | cost | ON-SITE |
| How much should I pay my yard guy? | gardening | cost | ON-SITE |
| Can I write off landscaping on my taxes? | landscaping | cost | OFF-SITE |
| What is the 3-5-7 rule in landscaping? | landscape-design | process | OFF-SITE |
| How much does it cost to have someone design your landscaping? | landscape-design | cost | ON-SITE |
| Is it worth paying a landscape designer? | landscape-design | vs | ON-SITE |
| How much does artificial turf cost in San Diego? | artificial-turf | cost | ON-SITE |
| How much is 1,000 square feet of artificial turf? | artificial-turf | cost | ON-SITE |
| How much does it cost to install 500 square feet of artificial turf? | artificial-turf | cost | ON-SITE |
| What's the downside of artificial turf? | artificial-turf | vs | ON-SITE |
| Why are people getting rid of artificial grass? | artificial-turf | vs | ON-SITE |
| Is it cheaper to turf or artificial grass? | artificial-turf | vs | ON-SITE |
| Is there a rebate available in California for drought-resistant landscaping? | drought-tolerant | rebate | ON-SITE |
| What are the landscape rebate programs in San Diego for 2026? | turf-removal | rebate | ON-SITE |
| What is drought-tolerant landscaping called? | drought-tolerant | process | OFF-SITE |
| How much should a sprinkler repair cost? | sprinkler-repair | cost | ON-SITE |
| What is the hourly rate for sprinkler repair? | sprinkler-repair | cost | ON-SITE |
| Can an old sprinkler system be repaired? | sprinkler-repair | vs | ON-SITE |
| What is the typical life span of a sprinkler system? | sprinkler-repair | vs | ON-SITE |
| Should I run my sprinklers every day in the summer? | sprinkler-repair | code | ON-SITE |

Largest themes from autocomplete and forums: service-specific cost; rebates searched by outcome ("san diego rebates for removing grass"); Zone 0 rules, map and deadlines; retaining wall permits; contractor fear ("california unlicensed contractor limit change", deposit limit, "landscaper ghosted me").

Gap: Reddit thread text could not be read from this environment, so there are no Reddit quotes.

---

## (d) City tiers

See the area table in section (a). 5 primary, 4 secondary, 3 small-town pages. Each has a sourced physical angle; the strongest single differentiator is the City's own evapotranspiration table (40 in/yr coastal, 47 on the mesas, 57 in Rancho Bernardo), which ties irrigation demand to the address.

Do not publish: Rancho Bernardo's population from Wikipedia (looks wrong); which water agency serves which city (unverified); neighbourhood soil claims (unsourced).

---

## (e) Service catalog

10 core money pages and 8 long-tail pages, listed in section (a). Price bands available with a real basis:

| Service | San Diego figure | Basis |
|---|---|---|
| Artificial turf | $7–$23/sq ft, half of jobs $12–$14 | one local contractor's 26 signed jobs |
| Paver patio | $20–$35/sq ft | same contractor, 20 jobs |
| Retaining wall | $47–$136 per sq ft of wall face | same contractor, 28 jobs |
| Concrete patio | $8–$12/sq ft broom finish | same contractor |
| French drain | $55–$120 per linear ft | same contractor |
| Landscape lighting | $1,350–$7,000 for 5–31 lights | same contractor, 34 jobs |
| Mowing visit | $48.59 average | LawnStarter San Diego bookings |
| Yard cleanup | $56–$176 | LawnStarter San Diego |
| Planting and mulch | $8–$20/sq ft | Staples Landscaping published calculator (verified 2026-12-26) |
| Backyard remodel | $39,000–$77,000 middle half of 44 jobs | Install-It-Direct contract data, all jobs $25,000+ |
| Whole projects | $5,000–$30,000 installs; $45,000–$150,000+ full remodels | Google AI Overview only. The pages it cites could not be opened, so this range is **not used on the site** |

The contractor figures come from projects of $25,000 and up, so they skew premium and will be labelled as such. **No reliable local figure exists** for sod, sprinkler repair, drip conversion, drought-tolerant conversion per sq ft or tree planting. Those pages will quote national bands labelled as national, with their source and date, until a tenant supplies local numbers.

Rules that carry the trust load (each sourced in `local-truth.md`): turf rebate $2.00/sq ft up to 5,000 sq ft, artificial turf not eligible; retaining walls need a City permit above 3 ft from the footing or with surcharge; grading permit at 5 ft of cut or fill; brush Zone One 35 ft and Zone Two 65 ft; watering only before 10 a.m. or after 6 p.m.; City water $8.51 / $9.50 / $11.89 per HCF; MWELO applies at 500 sq ft new or 2,500 sq ft rehabilitated landscape; unlicensed work capped at $1,000 (AB 2622); AB 1572 turf deadlines 2027–2031.

---

## (f) Reference Site Analysis — installitdirect.com (homepage only)

Build and design reference only. Its URLs, titles, headings, copy, links and schema are not copied, and the USEOU factors are not scored against it. Full measurements and screenshots: `research/raw/serp-competitors.md` section 8 and `research/reference-site/`.

**Typography** (computed styles at 1280px / 375px):

| Element | 1280px | 375px |
|---|---|---|
| H1 | weight 800, 54px / 1.04, letter-spacing -0.03em | 38px |
| H2 | weight 800, 36px / 1.10, -0.02em | 28px |
| H3 feature / inline | 26px / 1.15 and 20px / 1.25 | same |
| Eyebrow above each H2 | mono, 12px, uppercase, 0.08em, with a short rule | same |
| Hero lead | 19px / 1.55 | same |
| Section intro | 18px / 1.6 | same |
| Card body | 14.5px / 1.55 | same |

Scale ratio about 1.4–1.5 between levels. One heading weight; hierarchy comes from size and the mono eyebrow, not colour. Measure 55–61 characters per line.

**Layout**: container 1200px, reading column 672px; every section 84px top and bottom; left-aligned headings; backgrounds strictly alternate white and warm off-white; dark band for the final section. Cards are flat: 1px border, square corners, no shadow.

**Hero**: two columns, text left (eyebrow, H1, lead, two buttons), one square project photo right with a caption tab. No slider, no text over the photo.

**Section rhythm**: proof, video, services, price, priced projects, construction detail, process, checklist, case cards, FAQ, areas, final band. Price appears by section 6.

**Nav and footer**: fixed 70px header with six dropdowns; footer with 91 links in columns.

**Tools**: paver calculator with tiles, a square-foot input with presets and an instant range, no email required.

**Where Quailstone will differ**: phone number in the header, hero and a sticky mobile bar (the reference has no click-to-call above its footer); a short two-step form, not 33 fields; a mobile header that does not consume 18% of the viewport; one type system on every page (the reference's inner pages use a second one); prices for small jobs; a whole-yard calculator.

**How this is applied**: prose scale H2 36px desktop / 28px mobile with a bottom border, H3 26px, H4 20px, body 18px / 1.6, 672px reading column, 84px section padding, alternating backgrounds, mono eyebrows. Guide rule on cards (subtle border, soft shadow, hover lift) is kept, with small radii. Proposed identity: heading font Bricolage Grotesque, body Source Sans 3, eyebrow IBM Plex Mono, all self-hosted; palette deep olive-charcoal primary, terracotta accent, sandstone off-white. No teal, no purple.

---

## (g) Semantic score baseline

Head term "landscaping san diego": 11 ranking pages, 80 weighted terms. Scoring script and weights: `research/semantic/`.

Method note: the 11 pages are positions 2–20 of the non-located capture, not the San Diego-located top 10, because that was the capture available when the corpus was fetched. An independent recomputation on the located page-one set put the average near 122, so the target barely moves. The built `/services/landscaping/` page scored 146.3 with its first text, 150.5 with a licensing-led text, and 156.6 after the rework that leads with services, prices and areas.

| Page | Score |
|---|---|
| grnway.com | 186.6 |
| Thumbtack list | 186.0 |
| Houzz list | 162.6 |
| installitdirect.com | 146.7 |
| nearmanlandscaping.com | 136.0 |
| greendreams-landscapes.com | 116.5 |
| County rebate page | 95.8 |
| pacific-landscape.com | 94.5 |
| benchmarklandscape.com | 65.6 |
| BrightView | 65.4 |
| sandiegolandscapesolutions.com | 61.2 |

**Baseline (average): 119.7 of a possible 270.9. Target for `/services/landscaping/`: 131–140 or higher.**

Terms competitors use most: design, installation, irrigation, maintenance, turf, paver, wall, patio, hardscape, concrete, walkway, plant, lawn, water feature, retaining wall, artificial turf, outdoor living, kitchen, pergola, fire; team, crew, contractor, professional, license, quality, estimate, schedule, process; san diego, county, city, local. Terms below rank 50 in the list are noise from a small corpus.

Limit: the baseline exists for the head term only. The other nine money terms get the same treatment (fetch top 10, build weights, score) as each page is written, and each result is recorded here.

**AI Overview for "landscaping san diego"** (captured live): "Nearman Landscaping San Diego offers extended evening hours alongside custom hardscaping and lawn maintenance, Modern Yardz Landscaping San Diego focuses on custom backyard renovations, artificial turf, and complex sloped or drainage work, and Del Mar Landscapes emphasizes custom hardscaping and full outdoor transformations." It then offers to narrow by project scope, estimate options or service availability.

Key terms for the opening paragraph: custom hardscaping, lawn maintenance, backyard renovations, artificial turf, sloped yards, drainage, outdoor transformations, project scope.

The overview is built from Google Business Profiles, not web pages. Being named in it depends on a verified profile with reviews, which is a tenant-side step outside this build.

AI Overview for "landscaping cost san diego": $5,000–$30,000 for design and installation projects, $12,000–$40,000 for focused upgrades, $45,000–$150,000+ for full backyard remodels, $35–$90 per mowing visit, $120–$200+ per month for maintenance. It cites local contractor cost pages and one cost calculator, which confirms the cost guide and calculator as the pages most likely to be cited.

---

## (h) Mention and link targets (Phase 8)

Pages ranking for the money terms that name or link to several businesses:

| Target | Kind | In top 10 for |
|---|---|---|
| Reddit thread "Having trouble picking a landscaping company? San diego." (subreddit not confirmed) | forum thread | landscaping, landscaping companies (#1 on both) |
| Yelp "Best 10 Landscaping in San Diego" | directory list | landscaping, landscaper, companies, design, turf |
| Houzz "Landscapers & Landscaping Companies Near San Diego" | directory list | landscaping, landscaper, companies, design |
| Thumbtack "10 Best Landscaping Companies in San Diego" | directory list | landscaping, landscaper, companies |
| ASLA San Diego chapter | association | landscape design (#3) |
| BBB San Diego sprinkler repair category | directory | sprinkler repair (#6) |
| Angi "10 Best Landscapers in San Diego" | directory list | landscaper (#16) |
| HomeAdvisor San Diego landscaping | directory list | landscaping (#13) |
| Walter Andersen Nursery referrals page | local nursery referral list | landscaper (#14) |
| Downtobid "15 Best Landscaping contractors" | list | companies (#12) |
| Procore network, MapQuest, TaskRabbit, GreenPal | directories | positions 11–20 |
| CLCA San Diego chapter (clcasandiego.org) | trade association | not in top 20; membership directory |

Not found: chamber of commerce, newspaper best-of or local-magazine roundups for these terms.

All of these need a real operating business behind the listing. Directory profiles and association memberships are tenant-side actions; the Reddit thread is not a place for self-promotion.

Citable non-social sources: 69 verified URLs with the fact each supports are in `research/raw/local-truth.md` section 5 (City of San Diego, County, SDCWA, SoCal Water$mart, State Water Board, CSLB, California Legislative Information, UC ANR, NOAA, USDA and others). 17 further sources did not load to automated requests and need a manual check before citing.

---

## Open decisions for Gate 0

1. Approve the service catalog (10 core + 8 long-tail), or add the tree, fire pit or pergola pages left out above.
2. Approve the area list (5 + 4 + 3).
3. Approve installitdirect.com as the design reference and the proposed mood and palette.
4. Analytics: GA4 or Plausible, and the measurement ID.
5. Phone, address, email and form endpoint when available.
6. Images: the guide calls for GPT Image 2 through kie.ai. No kie.ai or image-generation access exists in this session, so Phase 4 needs either a key for it or another image source.

---

## Gate 3 audit record (2026-12-26)

An independent audit of all work to that point was run before Gate 3. It confirmed the measurable USEOU rules and most facts on `/services/landscaping/`, and found problems that were then corrected:

- Third-party prices were written in opening paragraphs as if they were Quailstone's own. Opening paragraphs now carry sourced City water-demand figures; prices appear only with their source named.
- Wording implied a C-27 license that has not been supplied. License wording is now conditional on `site.license` in `src/config.ts`, and "license" is listed as a launch blocker.
- One claim was not in its linked source (tall fescue as California's most common lawn grass) and one was attributed to the wrong agency (the apply-before-removal rule belongs to SoCal Water$mart). Both corrected.
- A project range of $5,000 to $30,000 came only from a Google AI Overview whose cited pages could not be opened. It is not used on the site.
- Brush management zones are widths (first 35 feet, next 65 feet), Zone Zero is state-mandated, the non-functional turf ban is phased, and City figures are no longer stretched to the whole county.
- Statements about how long work takes, or what "usually" happens, were removed where a business with no operating history could not know them.
- Seven planned URL paths were 30 characters or longer and were shortened (see the keyword map).
- `LandscapingBusiness` is not a schema.org type; the homepage block now uses `HomeAndConstructionBusiness`.
- The rule checker was too lenient: it counted abstract nouns as names, counted list fragments as sentences, and did not fail on broken links. It was tightened, and the pages were rewritten to pass the stricter version.

Still open: the number-density rule (under 1.2 numbers per 100 words) passes only because some figures are written as words, which is how the guide's two rules (27+ numbers, under 1.2 per 100 words) can both be met on a page this size.
