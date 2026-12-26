# SERP + competitor teardown: "landscaping san diego"

Research date: 2026-12-26 (UTC). No paid SEO API was used. Everything below was collected with headless Chromium (Playwright), curl and the WebSearch tool. Anything I could not confirm is marked **unverified**.

Working files: `research/semantic/` (scripts, raw SERP captures in `raw/`, rendered competitor pages in `pages/`, per-page analysis JSON in `comp/`, semantic corpus in `corpus/`).

## 0. How the rankings were obtained, and confidence

| Source | Result |
|---|---|
| google.com via curl | Returns a JavaScript-only shell with no results. Unusable. |
| google.com via headless Chromium | Redirected to `/sorry/` CAPTCHA ("unusual traffic") on the first request. Unusable. |
| **Startpage** (relays Google's organic web results, not personalised, not geo-localised) via headless Chromium | Worked for all queries, 2 pages each. **This is the ranking source used below.** |
| Bing via curl and Chromium | Dropped the city and geolocated to the datacentre IP (returned Dallas TX / Pine Hill NJ results). Discarded. |
| Brave, DuckDuckGo, Yahoo | Rate-limited (429) or returned no parsable results. Discarded. |
| WebSearch tool | Worked, but its index is directory-heavy and does not resemble Google's order. Used only as a secondary list of pages that surface for these terms (section 7). |
| Google Maps via headless Chromium | Worked (section 3). |

**Confidence: medium for which pages are on page one, low-to-medium for exact positions.** Startpage shows Google's organic results without ads, the map pack, the AI Overview, or the searcher's location. A real searcher in San Diego sees a 3-pack and ads above these, and the organic order shifts with location. Treat positions as +/- 3.

## 1. Organic top 10

Types: LOCAL = local company site, DIR = directory/marketplace, LIST = best-of list, FORUM = Reddit/Facebook/Craigslist, GOV = government/utility, ASSOC = trade association, JOBS = job board, NATL = national company's local page.

### 1a. "landscaping san diego"

| # | URL | Title | Type |
|---|---|---|---|
| 1 | reddit.com/r/landscaping/comments/1ejc2o1/having_trouble_picking_a_landscaping_company_san/ | Having trouble picking a landscaping company? San diego. | FORUM |
| 2 | nearmanlandscaping.com/ | Landscaping San Diego - Professional Landscape Design & Installation | LOCAL (see note in section 4: reads like a lead-gen site) |
| 3 | yelp.com/search?cflt=landscaping&find_loc=San+Diego%2C+CA | THE BEST 10 LANDSCAPING IN SAN DIEGO, CA | DIR |
| 4 | greendreams-landscapes.com/ | Landscape Design & Installation - San Diego \| Green Dreams Landscape Design + Build | LOCAL |
| 5 | pacific-landscape.com/ | Pacific Landscaping & Maintenance - San Diego | LOCAL |
| 6 | houzz.com/professionals/landscape-contractors/san-diego-ca-us-probr0-bo~t_11812~r_5391811 | Best 15 Landscapers & Landscaping Companies in San Diego, CA | DIR |
| 7 | brightview.com/local/san-diego-ca/landscape-services | San Diego, CA Commercial Landscape Services - BrightView | NATL (commercial) |
| 8 | sandiegocounty.gov/content/sdc/dpw/watersheds/RebatesIncentives/LOS.html | Landscape Optimization Service - County of San Diego | GOV (turf-rebate programme) |
| 9 | indeed.com/q-landscaping-l-san-diego,-ca-jobs.html | Now Hiring: 100 Landscaping Jobs in San Diego, CA | JOBS |
| 10 | thumbtack.com/ca/san-diego/landscaping | Landscapers near San Diego, CA (page title: The 10 Best Landscaping Companies in San Diego, CA 2026) | DIR |
| 11 | grnway.com/ | Greenway: Top Landscape Design & Build Services in San Diego | LOCAL |
| 12 | reddit.com/r/SanDiegan/comments/1dkllpm/anyone_have_a_good_landscaper_they_can_recommend/ | Anyone have a good landscaper they can recommend? (Clairemont ...) | FORUM |
| 13 | facebook.com/groups/38417209275/posts/10165656716169276/ | Natives-forward HOA landscaping companies in north San Diego area | FORUM |
| 14 | craigslist.org/search/area/sandiego?hub=landscaping | san diego landscaping and gardening - craigslist | FORUM/classifieds |
| 15 | benchmarklandscape.com/ | Benchmark Landscape: San Diego Commercial Landscape ... | LOCAL (commercial) |
| 16 | sdcanyonlands.org/nativeplantprogram | San Diego County Native Landscape Program | Non-profit |
| 17 | ziprecruiter.com/Jobs/Landscaping/-in-San-Diego,CA | Landscaping Jobs in San Diego, CA | JOBS |
| 18 | installitdirect.com/ | INSTALL-IT-DIRECT: San Diego Landscaping, Design & Build | LOCAL |
| 19 | sandiego.gov/sites/default/files/legacy/water/pdf/waterwisegardening.pdf | Easy water-wise gardening - City of San Diego | GOV |
| 20 | sandiegolandscapesolutions.com/ | San Diego Landscape Solutions \| Design Build Landscape Contractor | LOCAL |

Page-one mix: 3 local company homepages, 3 directories, 1 forum thread, 1 national commercial, 1 government rebate page, 1 job board. Every local company result is a **homepage**, not an inner page. The head term is mixed-intent (hire, jobs, rebates), which is why Google gives a government rebate page and a jobs page space on page one.

### 1b. "landscaper san diego"

| # | URL | Title | Type |
|---|---|---|---|
| 1 | reddit.com/r/landscaping/comments/1ejc2o1/... | Having trouble picking a landscaping company? San diego. | FORUM |
| 2 | yelp.com/search?cflt=landscaping&find_loc=San+Diego%2C+CA | THE BEST 10 LANDSCAPING IN SAN DIEGO, CA | DIR |
| 3 | nearmanlandscaping.com/ | Landscaping San Diego - Professional Landscape Design ... | LOCAL |
| 4 | greendreams-landscapes.com/ | Landscape Design & Installation - San Diego \| Green Dreams | LOCAL |
| 5 | thumbtack.com/ca/san-diego/landscaping | Landscapers near San Diego, CA | DIR |
| 6 | pacific-landscape.com/ | Pacific Landscaping & Maintenance - San Diego | LOCAL |
| 7 | houzz.com/professionals/landscape-contractors/san-diego-ca-us-probr0-bo~t_11812~r_5391811 | Best 15 Landscapers & Landscaping Companies in San Diego, CA | DIR |
| 8 | sandiegocounty.gov/.../RebatesIncentives/LOS.html | Landscape Optimization Service - County of San Diego | GOV |
| 9 | landscapesusa.com/sandiego/ | San Diego Commercial & Residential Landscaping - Landscapes USA | NATL (local branch) |
| 10 | indeed.com/q-landscaping-l-san-diego,-ca-jobs.html | Now Hiring: 100 Landscaping Jobs in San Diego, CA | JOBS |
| 11-19 | thelandscapecompanyus.com (LOCAL), sandiegolandscapesolutions.com (LOCAL), craigslist (FORUM), ziprecruiter (JOBS), ww2.arb.ca.gov zero-emission-landscapers (GOV list), naturedesigns.net (LOCAL), arcadianlandscape.com (LOCAL), grnway.com (LOCAL), reddit r/SanDiegan Clairemont thread (FORUM) | | |

### 1c. "landscape design san diego"

| # | URL | Title | Type |
|---|---|---|---|
| 1 | yelp.com/search?find_desc=Landscape+Design&find_loc=San+Diego%2C+CA | TOP 10 BEST Landscape Design in San Diego, CA - (2026 Guide) | DIR |
| 2 | steveharbourlandscapes.com/ | San Diego, CA Landscape Designers, Architects, Contractors | LOCAL |
| 3 | yardzen.com/san-diego-landscape-design | Landscape design & build for San Diego - Yardzen | NATL (online design) |
| 4 | reddit.com/r/sandiego/comments/bkq67f/landscape_designerarchitect/ | Landscape Designer/Architect : r/sandiego | FORUM |
| 5 | ojb-studios.com/san-diego/ | San Diego Landscape Architecture Firm \| OJB | LOCAL office (commercial LA firm) |
| 6 | asla-sandiego.org/ | San Diego American Society of Landscape Architects | ASSOC |
| 7 | houzz.com/professionals/landscape-architect/san-diego-ca-us-probr0-bo~t_11788~r_5391811 | Best 15 Landscape Architects & Designers in San Diego, CA | DIR |
| 8 | sweetwater.org/209/Landscape-Designs | Landscape Designs \| Sweetwater Authority, CA | GOV/utility |
| 9 | infiniteskylandscapedesign.com/ | Best Landscape Designer in San Diego \| Infinite Sky | LOCAL |
| 10 | schmidtdesign.com/ | Schmidt Design Group - San Diego | LOCAL (LA firm) |
| 11-18 | mcculloughla.com (LOCAL), revolutionlandscape.com (LOCAL), reddit r/SanDiegan ISO thread (FORUM), nativewest.com/landscape-designers (LIST: nursery's referral list), nickslandscape.com (LOCAL), greendreams-landscapes.com (LOCAL), lasdstudio.com/san-diego-southern-california-landscapes (LOCAL), petronelandscapedesign.com (LOCAL) | | |

This SERP is a different set of players (designers and landscape-architecture firms). Only Green Dreams overlaps with the "landscaping" SERP.

### 1d. "landscaping companies san diego"

| # | URL | Title | Type |
|---|---|---|---|
| 1 | reddit.com/r/landscaping/comments/1ejc2o1/... | Having trouble picking a landscaping company? San diego. | FORUM |
| 2 | yelp.com/search?cflt=landscaping&find_loc=San+Diego%2C+CA | THE BEST 10 LANDSCAPING IN SAN DIEGO, CA | DIR |
| 3 | greendreams-landscapes.com/ | Landscape Design & Installation - San Diego \| Green Dreams | LOCAL |
| 4 | brightview.com/local/san-diego-ca/landscape-services | San Diego, CA Commercial Landscape Services - BrightView | NATL |
| 5 | thelandscapecompanyus.com/ | The Landscape Company \| San Diego \| Outdoor Living \| Landscape ... | LOCAL |
| 6 | indeed.com/q-landscaping-l-san-diego,-ca-jobs.html | Now Hiring: 100 Landscaping Jobs in San Diego, CA | JOBS |
| 7 | houzz.com/professionals/landscape-contractors/san-diego-ca-us-probr0-bo~t_11812~r_5391811 | Best 15 Landscapers & Landscaping Companies in San Diego, CA | DIR |
| 8 | grnway.com/ | Greenway: Top Landscape Design & Build Services in San Diego | LOCAL |
| 9 | nearmanlandscaping.com/ | Landscaping San Diego - Professional Landscape Design ... | LOCAL |
| 10 | thumbtack.com/ca/san-diego/landscaping | Landscapers near San Diego, CA | DIR |
| 11-20 | benchmarklandscape.com (LOCAL commercial), reddit Clairemont thread (FORUM), facebook HOA natives group post (FORUM), sandiegolandscapesolutions.com (LOCAL), ziprecruiter (JOBS), pacific-landscape.com (LOCAL), sandiegocounty.gov .../IndustrialCommercial/Landscaping.html (GOV), pacificgreenlandscape.com (LOCAL), network.procore.com/us/ca/san-diego/landscaping (DIR), craigslist (FORUM) | | |

**Patterns across the four SERPs**
- The same Reddit thread is #1 on three of the four terms. Yelp is #1-#3 on all four. Houzz and Thumbtack are on page one for three.
- Only 2-3 organic slots per SERP go to local company sites, and they are all homepages with the city in the title.
- Domains appearing on 3+ of the 4 SERPs (top 20): reddit, yelp, houzz, greendreams-landscapes.com, nearmanlandscaping.com, pacific-landscape.com, grnway.com, thumbtack, sandiegolandscapesolutions.com, indeed, craigslist.

## 2. AI Overview

**Could not be captured.** Google served a CAPTCHA ("Our systems have detected unusual traffic from your computer network") to headless Chromium on the first request from this environment, and curl only gets a JavaScript shell. Startpage does not relay AI Overviews. I have no AI Overview text for "landscaping san diego" and have not written one. Whether an AI Overview shows for this query at all is **unverified**. To capture it, someone needs to run the query in a normal signed-out browser in San Diego and paste the text.

## 3. Map pack density

Google Maps search "landscaping san diego", viewport centred on the city at zoom 11, scrolled to "You've reached the end of the list":

- **120 listings returned, which is Google Maps' display cap.** The true number is higher; 120 means the category is saturated, not that there are exactly 120 businesses. 110 unique business names (a few duplicates/multi-listings).
- Primary categories: Landscaper 60, Landscape designer 32, Landscape architect 5, plus a few turf suppliers, nurseries and supply stores.
- 114 of 120 have ratings. Average rating 4.6. Review counts: median 21.5, mean 40.6, 28 listings with 50+ reviews, 11 with 100+, max 450.
- First ten in the list (order from a non-San-Diego IP, so the local 3-pack will differ; **which three show in the pack for a local searcher is unverified**): Nearman Landscaping San Diego 5.0 (68), Modern Yardz 4.9 (106), Aldape G Landscaping 5.0 (36), Del Mar Landscapes 5.0 (57), Infinite Sky Landscape Design 5.0 (50), Torrey Pines Landscape Company 4.3 (21), Green Dreams 5.0 (40), Drab to Fab 4.9 (71), GreenFlex Landscaping 4.9 (63), Watersedge Landscape 4.5 (24).
- Other demand proxies seen: Thumbtack's page title says "10 best" with a 3,858-word listing page; Houzz lists "Best 15" and shows pro budget bands up to $200,001-$500,000; Indeed shows 100+ landscaping jobs. Search volume itself is **unverified** (no keyword tool available).

Read: demand and supply are both heavy. The review bar to look credible in the pack is roughly 40-70 reviews at 4.9-5.0; it is not hundreds.

## 4. Competitor teardown: 5 strongest local company sites

Chosen: the four local company sites that hold page-one or top-11 organic positions on the head term (Nearman, Green Dreams, Pacific Landscaping, Greenway) plus Install-It-Direct (#18 on the head term but by far the deepest site). Modern Yardz (#2 in Maps, not seen in organic top 20) is added as a sixth short note because it is the most aggressive content builder.

Notes on method: word count = visible text with nav, header, footer, forms, scripts removed. "Pages" = URLs in the XML sitemap. **Indexed page counts via `site:` are unverified** because Google blocked the queries; sitemap counts are the substitute. Speed numbers are one lab load from a datacentre headless browser, not field data.

### 4.1 nearmanlandscaping.com (organic #2-#3, Maps #1)

- **Architecture:** single-page-app built on Hostinger Horizons (meta generator). Sitemap lists 10 URLs: `/`, `/services`, `/services/:slug` (a literal unrendered route template in the sitemap), legal pages, `/login`, `/signup`. Service detail routes linked from the homepage: weekly-lawn-maintenance, seasonal-yard-cleanup, tree-trimming-pruning, landscape-renovation, irrigation-system-installation, paver-patio-installation, artificial-turf-installation, commercial-landscaping. `/services` is one long page with 24 anchored services (plant installation, concrete walkway/patio/driveway, fence, retaining wall, driveway pavers, walkway, paver patio, lighting, decorative rock, mulch, tree trimming, turf, sod, irrigation, sprinkler repair, fertilization, weed control, seasonal cleanup, bi-weekly and weekly lawn maintenance, commercial). **No city/area pages**; areas (San Diego, Poway, Carlsbad) are homepage sections with map embeds.
- **Pages:** 10 in sitemap (about 8 real service URLs + home + services). Indexed count unverified.
- **Title:** `Landscaping San Diego - Professional Landscape Design & Installation`
- **H1/H2/H3 outline (homepage):**
  - H1 Landscaping San Diego
  - H2 About Nearman Landscaping
  - H2 Our Primary Services > H3 Lawn Maintenance, Yard Cleanups, Hedge & Tree Care, Landscape Installation, Irrigation Systems, Hardscaping & Paver Patios, Artificial Turf, Commercial Landscaping
  - H2 Why Choose Nearman Landscaping > H3 Personalized On-Site Estimates, Professional Expertise, Quality Materials & Workmanship, Reliable & Punctual Service, Customer Satisfaction Focus, Local San Diego Knowledge, Fair & Transparent Pricing, Attention to Detail, Water-Conscious Solutions, Licensed & Insured Partnership
  - H2 Recent Project Work
  - H2 Frequently Asked Questions > H3 Do you offer estimates? / What areas of San Diego do you serve? / Do you handle both residential and commercial properties? / How long does a typical landscaping project take?
  - H2 Our Primary Service Areas > H3 San Diego, Poway, Carlsbad
  - H2 See Why San Diego Homeowners Choose Nearman Landscaping
  - H2 Get an Estimate; footer H2s Quick Links, Core Services, Service Areas, Contact Information
- **Word count:** 822 (homepage). `/services` 1,938.
- **JSON-LD types:** LandscapingService, LocalBusiness, Organization, Service, FAQPage (Question/Answer), WebSite + SearchAction, PostalAddress, OpeningHoursSpecification, ContactPoint, City, State.
- **Prices:** none anywhere seen. "Fair & Transparent Pricing" is a heading with no numbers.
- **Calculator / guides / blog:** none.
- **Call vs form:** call-first. Phone in top bar and as a header button, 7 `tel:` links on the page, hours "Mon-Sun 7am-9pm". One 7-field estimate form near the bottom (y=10,050 of 12,406px).
- **Photos:** hashed filenames on the builder's CDN, 20 images, no project names, locations or captions. Authenticity **unverified**; nothing ties them to real jobs.
- **Weak / notable:** client-rendered SPA (first contentful paint 2.7s in lab; content depends on JS). No licence number shown on the homepage; copy says it "coordinate[s] exclusively with properly licensed professionals" under "Licensed & Insured Partnership", has a "Staff Login" link and a `/service-disclaimer` page. That wording is consistent with a lead-generation/referral site rather than a contractor (my inference, **unverified**). It ranks #2 with an exact-match H1 and title, 822 words, FAQ + LandscapingService schema, and a strong Google Business Profile (5.0, 68 reviews). Thin: no pricing, no neighbourhood content, no proof.

### 4.2 greendreams-landscapes.com (organic #3-#4, Maps #7)

- **Architecture:** WordPress + Divi. 43 sitemap URLs: home, `/services/` + 6 service pages (landscape-design-build, masonry-services, custom-pergola-deck-services, orchard-design-planting, rainwater-graywater-irrigation, outdoor-kitchen-design), `/portfolio/` + 31 project pages named by neighbourhood (allied-gardens, bay-park, carlsbad x2, carmel-valley, del-cerro, encinitas x2, kensington, la-jolla, la-mesa x2, mission-hills, north-park, poway, rancho-bernardo, rancho-santa-fe x2, san-carlos, south-park...), contact, privacy. **No city/area landing pages**; neighbourhood relevance comes only from portfolio slugs.
- **Pages:** 43 in sitemap. Indexed count unverified.
- **Title:** `Landscape Design & Installation - San Diego | Green Dreams Landscape Design + Build`
- **Outline (homepage):**
  - H1 Custom Landscape / H1 Design & Build in San Diego (split across two H1 tags)
  - H2 Achieve Your Dream Landscape
  - H2 Our Custom Landscape Design & Installation Services > H3 Custom Eco-Friendly Landscape Design & Build; Masonry Services - Stonework, Firepits, Walls, Pavers, Flagstone and Concrete; Custom Carpentry Services - Deck and Pergola Installation; Home Orchard Design and Planting Services; Grey Water and Rainwater Irrigation Systems; Custom Outdoor Kitchen Design and Build
  - H2 Bring your dream landscape to life
  - H2 Looking for Inspiration?
  - H2 Why Choose Green Dreams?
  - H2 Frequently Asked Questions > H3 What is the process of working with GDL? / What services does Green Dreams Landscape Design + Build offer? / What materials and techniques are used? / Who will be working on your property?
  - H2 Our Services; H2 Our Company (footer)
- **Word count:** 1,094 (homepage). Main service page `/services/landscape-design-build/` 643.
- **JSON-LD types:** Organization, WebSite, WebPage, BreadcrumbList, ImageObject, SearchAction (Yoast defaults). **No LocalBusiness, no FAQPage, no Service** despite an on-page FAQ.
- **Prices:** none.
- **Calculator / guides / blog:** none. No blog.
- **Call vs form:** call-first. 6 `tel:` links, phone in header; no form on the homepage (form lives on `/contact/`). The meta description carries a different phone number from the on-page links (858-422-3477 vs 858-348-4139), likely call tracking.
- **Photos:** authentic. Named real projects with their own portfolio pages; filenames are project-specific.
- **Weak:** TTFB 1.6s and FCP 2.1s in lab (slowest server response of the five). Two H1s. Thin service pages (about 640 words). No local schema. No pricing, no rebate content despite greywater/rainwater being a core service.

### 4.3 pacific-landscape.com (organic #5-#6)

Headless Chromium got HTTP 429 from Squarespace on every attempt; the data below is from plain curl, so nothing JS-rendered or speed-related was measured (**speed unverified**).

- **Architecture:** Squarespace. 9 sitemap URLs: `/home`, `/about`, `/services`, `/water-conservation`, `/photogallery`, `/testimonials`, `/contact`, `/jobs`, `/new-page-1`. **No individual service pages, no city pages.** The homepage H1 slot contains a leftover template title "New Page".
- **Pages:** 9. Indexed count unverified.
- **Title:** `Pacific Landscaping & Maintenance` (search snippet shows "Pacific Landscaping & Maintenance - San Diego")
- **Outline (homepage, from raw HTML):** "New Page" (template title) > Complete Landscape Care > Landscape Services > Landscape Installation / Fencing & Retaining Walls / Specialty Features / Gardens / Landscape Maintenance / Concrete & Pavers > Creating Beautiful Outdoor Living Spaces Since 2002 > Serving the Greater San Diego Area > Water Conservation > Photo Gallery > What clients are saying. > Your next outdoor project starts here. > footer with phones, email, CA License 944341, Insured/Bonded. Exact H-levels **unverified** (parsed by regex from static HTML).
- **Word count:** about 640 (homepage, includes some nav text). `/services` about 250, `/water-conservation` about 145.
- **JSON-LD types:** WebSite, Organization, LocalBusiness (Squarespace defaults).
- **Prices:** none.
- **Calculator / guides / blog:** none.
- **Call vs form:** call/email. Phone in nav, two numbers (office and cell) and a hotmail address in the footer, "Contact Michael" button. No form on the homepage.
- **Photos:** a photo gallery page exists; images not inspected (**authenticity unverified**). Owner-operated signals (named owner, cell number, licence number, "since 2002") read as genuine.
- **Weak:** the thinnest site in the set, and it still ranks page one. 9 pages, template remnants ("New Page", `/new-page-1`), no service or area depth. It ranks on age, an exact-ish brand match ("Pacific Landscaping ... San Diego"), a licence and long local history. Clear evidence the page-one bar for content depth is low.

### 4.4 grnway.com - Greenway Landscape Design & Build (organic #8-#11; #4 for "best landscapers in san diego")

- **Architecture:** WordPress 7.2 (Genesis). 200 sitemap URLs.
  - Services: `/landscape-design/`, `/landscape-installation/` (+ `/artificial-turf/`, retaining walls), `/outdoor-living/`, `/patios-driveways/`, `/retaining-walls/`, `/commercial-services/`, `/fertilization/`, `/soil-health-solutions/`, `/sustainable-landscape-construction/`, `/3d-designs/`, `/zone-zero/`, `/pricing/`, `/financing/`, `/our-process/`, `/faqs/`.
  - City pages (24): 4s-ranch, bonsall, carlsbad, carmel-valley, coronado, del-mar, encinitas, escondido, fairbanks-ranch, fallbrook, la-jolla, murrieta, poway, ramona, rancho-bernardo, rancho-penasquitos, rancho-santa-fe, san-marcos, scripps-ranch, solana-beach, temecula, valley-center, vista, plus two regional hubs (coastal / inland North County). Seven cities have nested city+service pages (e.g. `/poway-ca/landscape-installation/artificial-turf/`, `/rancho-santa-fe-ca/` has 9 children including its own `/pricing/`).
  - About 110 blog posts, most titled "[service] in [city]".
  - **No page for the City of San Diego proper or its neighbourhoods.** The whole site targets North County.
- **Pages:** 200 in sitemap. Indexed count unverified.
- **Title:** `Greenway: Top Landscape Design & Build Services in San Diego`
- **Outline (homepage, all caps on the site):**
  - H1 Your top choice for design & build landscaping companies in North County San Diego, CA and the surrounding area
  - H2 Planning a landscape project in San Diego? > H3 Start with the right guides.
  - H2 From vision to reality: hear our recent clients' stories
  - H2 High-level service / H2 With a professional promise for safety, communication, and client satisfaction
  - H2 Why work with / H2 Greenway Landscape Design & Build > H3 Greenway Professional Promise, Greenway Communication Promise, The Greenway Process
  - H2 Get to know us
  - H2 Discover why our clients have voted us the best of San Diego / H2 Landscaping companies for eight years in a row
  - H2 See what decades of local expertise / H2 Can do for your property
  - H2 Everything you need / H2 For an outdoor makeover
  - H2 Detailed pricing, one point of contact, and a commitment to safety: / H2 Get to know our process
  - H2 Leading the way for landscaping companies in North County San Diego, CA / H2 And nearby communities
  - H2 Build an outdoor career you can be proud of > H3 Greenway is a proud member of the California Landscape Contractors Association... ; H3 Discover what sets us apart
  - H2 Greenway blog posts > 3 x H3 post titles
  - H2 Join our Greenway newsletter; H2 Footer > H3 Contact us, Learn more
  - (Many headings are one sentence split across two H2 tags for styling.)
- **Word count:** 3,275 (homepage). Poway city page 2,615. Pricing page 1,335.
- **JSON-LD types:** LocalBusiness, Organization, Service, OfferCatalog, Offer, WebSite, WebPage, BreadcrumbList, GeoCoordinates, OpeningHoursSpecification, PostalAddress, AdministrativeArea, ImageObject, SearchAction.
- **Prices:** **yes**, on `/pricing/`: overall "$5,000-$250,000+", typical "$25,000-$200,000", design package "$2,500-8,000+", landscapes "$10,000-100,000+", outdoor living "$25,000-250,000+", and line ranges such as "$2,000-25,000+", "$3,000-15,000+", "$12,000-100,000+". Ranges are very wide and not per-unit.
- **Calculator / guides / blog:** no calculator. Yes to guides (`/2026-san-diego-homeowners-guides/`, `/2026-san-diego-landscape-rebate-guide-2/`, Zone 0 fire guides, AB 1572 HOA turf article) and an active blog.
- **Call vs form:** form/consultation-led. Only 2 `tel:` links, both at the very bottom (y>16,700 of 17,647px); one 5-field form near the bottom; Birdeye review widget. Phone number is in the meta description.
- **Photos:** authentic. Named residences (Nisleit, Paul, Rose, Scripps Ranch), project-specific filenames, award badges (CLCA, BBB Torch 2025, Best of North County 2025).
- **Weak:** heaviest page (about 18 MB of responses, 141 requests, load event 5.1s in lab). All-caps headings split across tags. City pages reuse the same template blocks (process, promise, careers). Price ranges too wide to be useful. No City of San Diego coverage.

### 4.5 installitdirect.com - Install-It-Direct (organic #18 head term; strongest content site)

- **Architecture:** WordPress. 265 sitemap URLs.
  - Services (about 28): `/landscape-contractor/` (+ backyard-contractor, front-yard-designer), `/paver-installation-contractors/` (+ concrete, driveway, flagstone, interlocking, paver-patio, pool-deck), `/services/` artificial-grass (+ pet-turf, putting-green, sports-turf), fire-features, outdoor-kitchens, outdoor-lighting, outdoor-living, pergolas, retaining-walls, water-features; `/outdoor-living/` idea hubs (8).
  - Location pages (46 under `/our-locations/`): San Diego, 4S Ranch, Bonita, Bonsall, Cardiff, Carlsbad (+3 service children), Carmel Valley, Chula Vista, Coronado, Del Mar, Del Sur, El Cajon, Encinitas, Escondido, Fairbanks Ranch, Fallbrook, La Jolla, La Mesa, Lakeside, Leucadia, Oceanside, Olivenhain, Point Loma, Poway, Rancho Bernardo, Rancho Penasquitos, Rancho Santa Fe, San Marcos, Santaluz, Santee, Scripps Ranch, Solana Beach, Vista, plus 9 Orange County cities.
  - 94 case studies (`/case-study/`), 66 guides (`/learn/`), two calculators, cost pages (`/pricing/`, `/pavers-cost/`, `/artificial-grass-cost/`, `/backyard-cost/`), `/financing/`, `/contractor-due-diligence-checklist/`, `/landscape-lighting-ideas-visualizer/`.
- **Pages:** 265 in sitemap. Indexed count unverified.
- **Title:** `San Diego Landscaping, Design & Build - INSTALL-IT-DIRECT`
- **Outline (homepage):**
  - H1 Finished on time, or we pay you.
  - H2 Our reputation lives in public.
  - H2 See the work before you call.
  - H2 Design-build, one accountable team.
  - H2 What San Diego projects cost.
  - H2 Priced work, all over the county.
  - H2 The finish is the easy part. > H3 Geotextile separation
  - H2 Watch your build in real time.
  - H2 Few improvements return as much as the one outside your back door.
  - H2 An on-time completion date, in writing.
  - H2 One team, from first call to final sign-off.
  - H2 The due-diligence checklist we hand every client.
  - H2 Real projects, and what each cost. > H3 Whole-property projects at $100,000 and up.
  - H2 What homeowners ask before they call.
  - H2 Across San Diego County.
  - H2 Let's plan your project. / H2 Tell us about your project > H3 What would you like to build? / Where is the project?
- **Word count:** 2,956 (homepage). `/pricing/` 3,215. San Diego location page 1,336.
- **JSON-LD types:** HomeAndConstructionBusiness, Organization, Service, OfferCatalog, Offer, FAQPage (Question/Answer), Person, EducationalOccupationalCredential, GovernmentOrganization (licence issuer), WebSite, WebPage, ImageObject, PostalAddress, SearchAction.
- **Prices:** **yes, extensively.** Homepage: "Projects start at $25,000", "$21 / sq ft installed" (pavers), "$70 / face sq ft installed" (walls), ranges "$21 to $36", "$25 to $40", "$20 to $45", "$13 to $25", "$3 to $8". `/pricing/`: typical finished projects $38,000-$76,000, full range $25,000-$185,000, per-scope ranges ($39k-$77k, $35k-$58k, $54k-$96k, $82k-$104k...). Location page lists six real San Diego jobs with prices ($27,500 to $120,000).
- **Calculator / guides / blog:** **yes to all.** Paver cost calculator (project type tiles, square-foot input with 400/800/1,200/2,000 presets, live installed range, "No email required"), artificial grass calculator, lighting visualizer, 66 guides, 94 priced case studies.
- **Call vs form:** strongly form-first. Sticky gold "Get My Estimate" in the header on every page opens a multi-step form (33 inputs: project types, location, budget tier, timeline, contact). **No phone number in the header or hero**; the only `tel:` links are in the footer.
- **Photos:** authentic. Real project photos captioned with neighbourhood and scope ("Bonita: patio, fire pit and outdoor kitchen"), project video, case studies.
- **Weak:** $25,000 project minimum, so it deliberately ignores small jobs, maintenance, sod, sprinkler repair, cleanups. Not on page one for the head term. No click-to-call above the fold on mobile. Inner templates (pricing, calculator) use a different type system from the homepage (see section 8).

### 4.6 Bonus: modernyardz.com (Maps #2; not in organic top 20 on Startpage)

Next.js site, 260 sitemap URLs: 12 `/locations/*-landscape-design` pages, about 50 `/services/[service]-[city]` pages, 188 blog posts (many cost and permit posts: backyard-remodel-cost-san-diego, artificial-turf-cost-san-diego, landscape-design-cost-san-diego, hoa-landscape-approval-san-diego, california-native-plants-san-diego, fire-pit-code-san-diego). Title `Luxury Landscape Contractor San Diego | Design-Build Firm | Modern Yardz`, H1 "San Diego's Premier Luxury Landscape Design-Build Firm", 2,835 words, LocalBusiness + FAQPage schema, budget tiers published ($25k-$50k, $50k-$150k, $150k-$300k+), 9 `tel:` links plus a floating call button. Luxury-only positioning.

### Summary table

| | Nearman | Green Dreams | Pacific | Greenway | Install-It-Direct |
|---|---|---|---|---|---|
| Platform | Hostinger Horizons SPA | WordPress/Divi | Squarespace | WordPress/Genesis | WordPress |
| Sitemap URLs | 10 | 43 | 9 | 200 | 265 |
| Service pages | 8 routes + 1 long page | 6 | 0 (one list page) | about 15 | about 28 |
| City/area pages | 0 | 0 | 0 | 24 (+ nested) | 46 |
| Homepage words | 822 | 1,094 | about 640 | 3,275 | 2,956 |
| LocalBusiness-type schema | Yes (LandscapingService) | No | Yes (default) | Yes | Yes (HomeAndConstructionBusiness) |
| FAQPage schema | Yes | No | No | No | Yes |
| Prices published | No | No | No | Yes (wide ranges) | Yes (per sq ft + real jobs) |
| Calculator | No | No | No | No | Yes (pavers, turf) |
| Blog/guides | No | No | No | Yes | Yes |
| Primary CTA | Call | Call | Call/email | Form | Form |
| Lab load (FCP) | 2.7s | 2.1s | unverified | 1.3s, 18 MB page | 1.3s |

## 5. Gap table: what none of the five has

Checked against homepage text, pricing pages and every sitemap URL slug of the five sites. "None" means I found no page or section for it; a sitemap-slug check cannot see content buried inside an unrelated page, so treat each as "not found" rather than proven absent.

| Gap | Evidence | Why it matters |
|---|---|---|
| **Pricing for ordinary landscaping jobs** (sod per sq ft, sprinkler repair, yard cleanup, mulch/rock, drought-tolerant conversion per sq ft, monthly maintenance) | Only Greenway and Install-It-Direct publish prices, and both start at design-build scale (IID minimum $25,000; Greenway ranges $5k-$250k+). Nearman, Green Dreams, Pacific publish nothing. No sitemap slug for sod-install, cleanup, gardener, weekly in any of the five (Nearman has the services but no prices). | The head term "landscaping" skews to general yard work, not $50k remodels. Nobody answers "what does it cost" for that buyer. |
| **A general landscaping cost calculator** (pick job type + yard size, get a San Diego range) | IID has paver and turf calculators only. The other four have none. | Proven format on the strongest site; unclaimed for whole-yard and small jobs. |
| **City of San Diego neighbourhood pages with real substance** (Clairemont, North Park, Pacific Beach, Mira Mesa, Ocean Beach, Tierrasanta, University City...) | Zero slugs for clairemont or pacific-beach on any site. Greenway covers North County only. IID has a single `/san-diego-ca/` page plus a few learn posts. Green Dreams has portfolio pages by neighbourhood but no landing pages. Nearman and Pacific have none. The #12 organic result is a Reddit thread asking for a landscaper in Clairemont. | The query says "San Diego" and the map pack is city-centred, yet the content-rich sites target the suburbs. |
| **Turf-replacement / water-rebate walkthrough** (who qualifies, $ per sq ft, how to apply, which agency) | The County rebate page ranks #8 on the head term, so Google sees rebate intent. Only Greenway has a single rebate guide post. No site has a slug containing turf-replacement. Pacific's water-conservation page is about 145 words. | A page-one intent that four of five ignore and none covers per water agency. |
| **Maintenance as a product** (weekly/bi-weekly plans with scope and monthly price) | Nearman and Pacific list maintenance with no detail or price; the three design-build firms do not offer it as a consumer service. | Recurring-revenue lead type; high call intent. |
| **Small-job service pages** (sprinkler repair, sod installation, yard cleanup, drainage/French drain as stand-alone pages with FAQs and prices) | Nearman has routes for a few, without prices, on a JS-rendered SPA. Others: none. | Long-tail entry points with low competition. |
| **Licence verification help** (CSLB C-27 explanation with a lookup link and the $ threshold for needing a licence) | IID has a contractor checklist; nobody explains C-27 or links the lookup in plain terms. Nearman shows no licence number. | The #1 result is a Reddit thread titled "Having trouble picking a landscaping company". The top intent is "who can I trust". |
| **Plain comparison content** (designer vs landscaper vs gardener vs design-build, with price bands) | IID and Modern Yardz have a designer/architect/design-build post aimed at luxury buyers. None for the ordinary buyer. | Matches the Reddit/"having trouble picking" intent. |
| **Slope, coastal and inland micro-climate plant guidance by neighbourhood** | Scattered blog posts (Greenway, Modern Yardz) by suburb; none for city neighbourhoods. | Neighbourhood substance that is not templated. |
| **Fast, server-rendered pages with a phone number above the fold AND a short form** | Nearman is JS-rendered; Greenway is 18 MB; IID has no phone in header/hero; Green Dreams has no homepage form; Pacific has neither form nor structure. | No one offers both paths cleanly on mobile. |
| **Review/third-party proof on page** beyond a widget | IID does it (review cards by platform). The other four: a Birdeye widget or testimonials only. | Low bar. |

Not gaps (at least one of the five already does it): published project price ranges (IID, Greenway), a calculator (IID), suburb city pages (Greenway, IID), FAQ schema (Nearman, IID), Zone 0 / fire-safe content (Greenway, IID), financing page (Greenway, IID), priced case studies (IID).

## 6. Semantic baseline

**Corpus (11 pages ranking for "landscaping san diego", Startpage position in file name):** nearmanlandscaping.com (#2), greendreams-landscapes.com (#4), pacific-landscape.com (#5), Houzz list (#6), BrightView San Diego (#7), County LOS rebate page (#8), Thumbtack list (#10), grnway.com (#11), benchmarklandscape.com (#15), installitdirect.com (#18), sandiegolandscapesolutions.com (#20).
**Skipped:** Reddit thread #1 (login wall), Yelp #3 (HTTP 403), Indeed #9 and ZipRecruiter (job listings, off-topic), Facebook, Craigslist, the City PDF.

**Method:** visible text with script/style/nav/header/footer/form/svg/iframe/select/button removed; lowercased; light plural folding (pavers = paver); stopwords, UI words, platform names and the corpus brands removed; single words plus adjacent two-word phrases; "san", "diego", "artificial", "retaining", "living", "county", "california" counted only inside phrases. Term list = top 80 by number of pages using the term, then by mean capped count; minimum 3 pages. Weight = pages using / 11. Page score = sum of min(count, 5) x weight. Maximum possible score 270.92.

### (a) Top 80 terms

| # | Term | Pages using | Avg count per page (all 11) | Weight |
|---|---|---|---|---|
| 1 | landscape | 11/11 | 26.0 | 1.0 |
| 2 | san diego | 11/11 | 16.45 | 1.0 |
| 3 | service | 11/11 | 10.91 | 1.0 |
| 4 | landscaping | 11/11 | 13.91 | 1.0 |
| 5 | design | 11/11 | 13.0 | 1.0 |
| 6 | water | 11/11 | 4.91 | 1.0 |
| 7 | project | 10/11 | 15.27 | 0.9091 |
| 8 | installation | 10/11 | 7.18 | 0.9091 |
| 9 | irrigation | 10/11 | 3.82 | 0.9091 |
| 10 | team | 10/11 | 4.27 | 0.9091 |
| 11 | feature | 10/11 | 2.09 | 0.9091 |
| 12 | outdoor | 9/11 | 9.18 | 0.8182 |
| 13 | maintenance | 9/11 | 3.91 | 0.8182 |
| 14 | property | 9/11 | 3.91 | 0.8182 |
| 15 | business | 9/11 | 2.45 | 0.8182 |
| 16 | care | 9/11 | 2.64 | 0.8182 |
| 17 | client | 9/11 | 2.18 | 0.8182 |
| 18 | quality | 9/11 | 2.0 | 0.8182 |
| 19 | turf | 8/11 | 6.36 | 0.7273 |
| 20 | paver | 8/11 | 5.64 | 0.7273 |
| 21 | space | 8/11 | 3.73 | 0.7273 |
| 22 | yard | 8/11 | 3.64 | 0.7273 |
| 23 | wall | 8/11 | 3.73 | 0.7273 |
| 24 | contractor | 8/11 | 4.73 | 0.7273 |
| 25 | estimate | 8/11 | 2.27 | 0.7273 |
| 26 | professional | 8/11 | 4.09 | 0.7273 |
| 27 | schedule | 8/11 | 2.36 | 0.7273 |
| 28 | job | 8/11 | 3.27 | 0.7273 |
| 29 | system | 8/11 | 1.82 | 0.7273 |
| 30 | fire | 8/11 | 2.36 | 0.7273 |
| 31 | expert | 8/11 | 1.64 | 0.7273 |
| 32 | water feature | 8/11 | 1.09 | 0.7273 |
| 33 | plant | 7/11 | 3.64 | 0.6364 |
| 34 | patio | 7/11 | 4.36 | 0.6364 |
| 35 | build | 7/11 | 4.55 | 0.6364 |
| 36 | company | 7/11 | 3.91 | 0.6364 |
| 37 | crew | 7/11 | 2.45 | 0.6364 |
| 38 | artificial turf | 7/11 | 3.18 | 0.6364 |
| 39 | customer | 7/11 | 2.27 | 0.6364 |
| 40 | process | 7/11 | 2.27 | 0.6364 |
| 41 | value | 7/11 | 2.18 | 0.6364 |
| 42 | construction | 7/11 | 3.45 | 0.6364 |
| 43 | hardscape | 7/11 | 2.09 | 0.6364 |
| 44 | retaining wall | 7/11 | 1.64 | 0.6364 |
| 45 | stone | 7/11 | 1.73 | 0.6364 |
| 46 | question | 7/11 | 1.55 | 0.6364 |
| 47 | concrete | 7/11 | 1.82 | 0.6364 |
| 48 | material | 7/11 | 1.27 | 0.6364 |
| 49 | walkway | 7/11 | 1.45 | 0.6364 |
| 50 | landscape design | 6/11 | 3.64 | 0.5455 |
| 51 | plan | 6/11 | 2.27 | 0.5455 |
| 52 | commercial | 6/11 | 2.18 | 0.5455 |
| 53 | diego county | 6/11 | 1.91 | 0.5455 |
| 54 | kitchen | 6/11 | 2.82 | 0.5455 |
| 55 | lawn | 6/11 | 1.82 | 0.5455 |
| 56 | license | 6/11 | 3.0 | 0.5455 |
| 57 | cost | 6/11 | 3.36 | 0.5455 |
| 58 | detail | 6/11 | 2.09 | 0.5455 |
| 59 | outdoor living | 6/11 | 2.18 | 0.5455 |
| 60 | solution | 6/11 | 1.45 | 0.5455 |
| 61 | built | 6/11 | 1.73 | 0.5455 |
| 62 | homeowner | 6/11 | 1.64 | 0.5455 |
| 63 | life | 6/11 | 1.55 | 0.5455 |
| 64 | management | 6/11 | 1.82 | 0.5455 |
| 65 | specialize | 6/11 | 1.36 | 0.5455 |
| 66 | check | 6/11 | 1.27 | 0.5455 |
| 67 | city | 6/11 | 1.36 | 0.5455 |
| 68 | family | 6/11 | 1.27 | 0.5455 |
| 69 | idea | 6/11 | 1.27 | 0.5455 |
| 70 | manager | 6/11 | 1.36 | 0.5455 |
| 71 | outdoor space | 6/11 | 1.27 | 0.5455 |
| 72 | communication | 6/11 | 1.27 | 0.5455 |
| 73 | front | 6/11 | 1.18 | 0.5455 |
| 74 | local | 6/11 | 1.18 | 0.5455 |
| 75 | valley | 6/11 | 1.18 | 0.5455 |
| 76 | goal | 6/11 | 1.09 | 0.5455 |
| 77 | beautiful | 6/11 | 1.0 | 0.5455 |
| 78 | pergola | 6/11 | 1.0 | 0.5455 |
| 79 | information | 6/11 | 0.91 | 0.5455 |
| 80 | providing | 6/11 | 0.91 | 0.5455 |
Caveat: a frequency list from 11 pages is noisy below about rank 50 (words such as "life", "check", "manager", "goal", "valley", "family" are there because six pages happen to use them, not because they are topical). The top 50 are the meaningful core: services (design, installation, irrigation, maintenance, turf, paver, wall, patio, hardscape, concrete, walkway, plant, lawn, water feature, retaining wall, artificial turf, outdoor living, kitchen, pergola, fire), trust (team, crew, contractor, professional, license, quality, estimate, schedule, process) and place (san diego, diego county, city, local).

### (b) Per-page scores

| Page | Score |
|---|---|
| 11_grnway.html | 186.55 |
| 10_thumbtack.html | 186.01 |
| 06_houzz.html | 162.64 |
| 18_installitdirect.html | 146.73 |
| 02_nearmanlandscaping.html | 136.0 |
| 04_greendreams.html | 116.46 |
| 08_sdcounty-los.html | 95.82 |
| 05_pacific-landscape.html | 94.46 |
| 15_benchmark.html | 65.64 |
| 07_brightview.html | 65.37 |
| 20_sdlandscapesolutions.html | 61.18 |
For reference, not in the corpus: modernyardz.com homepage scores 155.64; thelandscapecompanyus.com 84.82.

### (c) Baseline

**Average score of the 11 pages = 119.71** (max possible 270.92). Local company pages only (7, excluding BrightView): mean 115.3. The three local company sites on page one score 136.0 (Nearman), 116.5 (Green Dreams) and 94.5 (Pacific). A new page scoring about 150-185 would sit with the top of the set (Greenway 186.6, Thumbtack 186.0, Houzz 162.6) without exceeding it.

### (d) Script and weights

- Script: `research/semantic/semantic_score.py` (Python 3 standard library only)
- Term weights + baseline + corpus scores: `research/semantic/term_weights.json`
- Corpus HTML: `research/semantic/corpus/`

```
# score your own page (HTML or .txt) against the same 80 terms
python3 research/semantic/semantic_score.py score path/to/page.html --missing

# rebuild the term list from a different corpus
python3 research/semantic/semantic_score.py build research/semantic/corpus/*.html
```

`score` prints word count, score, baseline, ratio to baseline, number of the 80 terms used, and with `--missing` the unused terms and the ones below the cap of 5. The script strips nav/header/footer/form from the file it scores, so score the built HTML page, not a template fragment. The scratchpad is temporary; copy the script and JSON somewhere durable if they are needed after this session.

## 7. Mention and link targets (pages that name or link to multiple businesses)

"Top 10" = in the Startpage top 10 for at least one of the four terms. "Top 20" = positions 11-20. "WS" = surfaced by the WebSearch tool for these terms but not seen in the Startpage top 20 (so its Google rank is unverified).

| Page | Kind | Rank status |
|---|---|---|
| reddit.com/r/landscaping/comments/1ejc2o1/having_trouble_picking_a_landscaping_company_san/ | Forum thread (recommendations in comments) | **Top 10, #1 on three terms** |
| yelp.com/search?cflt=landscaping&find_loc=San+Diego%2C+CA | Directory list ("Best 10 Landscaping") | **Top 10 on three terms** |
| yelp.com/search?find_desc=Landscape+Design&find_loc=San+Diego%2C+CA | Directory list | **Top 10 (#1) for landscape design** |
| houzz.com/professionals/landscape-contractors/san-diego-ca-us-probr0-bo~t_11812~r_5391811 | Directory list ("Best 15 Landscapers") | **Top 10 on three terms** |
| houzz.com/professionals/landscape-architect/san-diego-ca-us-probr0-bo~t_11788~r_5391811 | Directory list | **Top 10 for landscape design** |
| thumbtack.com/ca/san-diego/landscaping | Marketplace list ("10 Best Landscaping Companies 2026") | **Top 10 on three terms** |
| asla-sandiego.org/ | Trade association (ASLA San Diego chapter; member/firm directory and sponsors) | **Top 10 for landscape design** |
| sweetwater.org/209/Landscape-Designs | Water utility resource page | **Top 10 for landscape design** (lists designs; whether it lists businesses is unverified) |
| reddit.com/r/sandiego/comments/bkq67f/landscape_designerarchitect/ | Forum thread | **Top 10 for landscape design** |
| reddit.com/r/SanDiegan/comments/1dkllpm/anyone_have_a_good_landscaper_they_can_recommend/ | Forum thread (Clairemont) | Top 20 on three terms |
| reddit.com/r/SanDiegan/comments/1i57jfl/iso_recommendations_for_landscapers_to_redesign/ | Forum thread | Top 20 (landscape design) |
| facebook.com/groups/38417209275/posts/10165656716169276/ | Facebook group post (native-plant HOA landscapers, North County) | Top 20 on two terms |
| facebook.com/groups/305434169470161/posts/26117978977788993/ | Facebook group post ("affordable landscapers in San Diego") | Top 20 for "best landscapers in san diego" |
| craigslist.org/search/area/sandiego?hub=landscaping | Classifieds (self-post) | Top 20 on three terms |
| nativewest.com/landscape-designers | Local nursery's referral list of landscape designers | Top 20 (landscape design, best landscapers) |
| ww2.arb.ca.gov/our-work/programs/zero-emission-landscaping-equipment/zero-emission-landscapers | State (CARB) list of zero-emission landscapers | Top 20 (landscaper san diego) |
| network.procore.com/us/ca/san-diego/landscaping | Contractor directory | Top 20 (landscaping companies) |
| downtobid.com/contractors/landscaping/san-diego | Best-of list ("15 Best Commercial Landscaping Contractors") | Top 10 for "best landscapers in san diego" |
| sdcanyonlands.org/nativeplantprogram | Non-profit native landscape programme | Top 20 (head term); whether it lists contractors is unverified |
| sandiegocounty.gov/.../RebatesIncentives/LOS.html | County rebate programme page | **Top 10** (does not list landscaping businesses; a citation/reference target, not a listing) |
| clcasandiego.org/ | Trade association: CLCA San Diego Chapter (member directory, awards, events) | #1 for "clca san diego chapter"; not in top 20 for the four terms |
| clca.org/ | State trade association (find-a-contractor) | #2 for the CLCA query |
| equipmentworld.com/.../san-diego-chapter-of-clca-recognizes-17-local-landscapers ; totallandscapecare.com/.../clca-awards-19-local-landscapers | Trade news roundups of CLCA award winners | Rank for the CLCA query only |
| angi.com/companylist/us/ca/san-diego/landscaping.htm | Directory list | WS |
| homeadvisor.com/tloc/San-Diego-CA/Landscape-Install-Landscaping-for-Yard-or-Garden | Directory/lead marketplace | WS |
| threebestrated.com/landscaping-companies-in-san-diego-ca | Best-of list (3 businesses) | WS |
| trees.com/gardening-and-landscaping/san-diego | Best-of list | WS |
| thisoldhouse.com/near-me/california/san-diego/landscaping | Best-of/affiliate list | WS |
| pro.porch.com/san-diego-ca/landscapers/cp | Directory ("Top 10 Landscapers") | WS |
| bark.com/en/us/landscaping/california/san-diego/ | Lead marketplace | WS |
| yourgreenpal.com/landscaping-san-diego-ca ; lawnstarter.com/san-diego-ca-landscaping | Marketplaces listing local providers | WS |
| homeguide.com/ca/san-diego/landscape-designers/... | Directory profiles | WS |
| landscapingnetwork.com/san-diego/ | Editorial site with local contractor listings | WS |
| thebluebook.com (iProView profiles) | Construction directory | WS |
| hgtv.com/profiles/professionals/... | Pro profiles | WS |

Not found in any SERP I could run, so **unverified** as ranking pages: San Diego Regional Chamber listings, BBB category page, Expertise.com, San Diego Union-Tribune "Best of San Diego" landscaping category, San Diego Magazine Home Design Awards, Coast News "Best of North County". Greenway's site cites the last three plus CLCA Beautification Awards and BBB Torch Award as badges, which confirms those programmes exist and name local landscapers, but I did not locate or rank-check their pages.

## 8. Recommended REFERENCE_SITE: installitdirect.com (homepage)

**Why this one:** it is the only local site in the set that combines published per-unit pricing, working calculators, priced case studies, review proof by platform and a restrained, consistent visual system. Its homepage is server-rendered and light (FCP 1.26s, about 4.6 MB, TTFB 170 ms in lab). Its weaknesses (no phone above the fold, $25k minimum, form-only) are exactly where a general "landscaping san diego" site should differ.

Screenshots and raw measurements are in `research/raw/ref/`:
- `home-1280-fold.png`, `home-1280-full.png`, `home-1280-slice1..8.png`
- `home-375-fold.png`, `home-375-full.png`, `home-375-slice1..6.png`
- `pricing-1280-*.png`, `pricing-375-*.png`, `calculator-1280-*.png`, `calculator-375-*.png`
- `home-styles.json`, `home-sections.json`, `pricing-styles.json`, `calculator-styles.json` (computed styles)

All numbers below are computed styles read by headless Chromium at 1280x900 and 375x812.

### Typography (homepage)

| Element | 1280px | 375px |
|---|---|---|
| H1 | Montserrat 800, 54px / 56.16px line-height (1.04), letter-spacing -1.62px (-0.03em), colour rgb(23,22,15), width 555px | 38px / 39.52px (1.04), -1.14px |
| H2 (15 of them, all identical) | Montserrat 800, 36px / 39.6px (1.10), -0.72px (-0.02em), margin-bottom 12px | 28px / 30.8px (1.10), -0.56px |
| H3 (feature) | Montserrat 800, 26px / 29.9px (1.15), -0.52px, mb 14px | same 26px |
| H3 (inline) | Montserrat 800, 20px / 25px (1.25), mb 8px | same |
| H4 card title | Montserrat 800, 16-17px / 1.2 | same |
| Eyebrow above every H2 | IBM Plex Mono 500-600, 12px, uppercase, letter-spacing 0.96px (0.08em), teal, preceded by a short rule | same |
| Lead paragraph (hero) | Nunito Sans 400, 19px / 29.45px (1.55), colour rgb(63,61,52) | same 19px |
| Section intro paragraph | Nunito Sans 18px / 28.8px (1.6) | same |
| Card body | Nunito Sans 14.5px / 22.475px (1.55) | same |
| Fine print | Nunito Sans 12.5px / 18.75px (1.5), colour rgb(138,133,122) | same |
| Nav links | Oswald 400, 14.4px, white on teal | hidden behind hamburger |
| Buttons | Montserrat 800, 14px | 14px |

**Measure:** hero lead 561px wide = about 55 characters per line; section intro 713px = about 61 cpl; card body 500px = about 61-78 cpl. On 375px the text column is 327px (24px side padding) = about 33-37 cpl.
Scale ratio between levels is about 1.4-1.5 (54 / 36 / 26 / 19-18). One heading weight (800) everywhere; hierarchy comes from size and the mono eyebrow, not colour.

### Layout and rhythm

- Container max-width 1200px (16 instances), reading column 672px (7 instances), one 820px. Content x-offset 40px, hero 64px.
- Every section: `padding: 84px 0` top and bottom at 1280px, left-aligned headings (no centred section titles except the final CTA).
- Backgrounds strictly alternate white and warm off-white rgb(245,242,234); final CTA band is dark green-black rgb(21,40,38); header/footer teal rgb(0,113,138); accent gold rgb(202,150,69); borders rgb(227,222,209).
- Page height 14,904px at 1280 and 30,551px at 375 (2.05x).

**Section order (1280px, y position / height):**
1. Hero (y114, 671px)
2. Proof strip: 6 cells, no heading (on-time guarantee, CSLB number, 4.8 on Google, 1,000+ reviews, A+ BBB, 6,000+ projects) (about 90px)
3. "Our reputation lives in public." 4-column grid of review-platform cards + credentials (993px)
4. "See the work before you call." two-column: text + 1:34 video (567px)
5. "Design-build, one accountable team." 3 service cards, 369x450px (795px, off-white)
6. "What San Diego projects cost." per-sq-ft price table + chip links to cost pages (946px)
7. "Priced work, all over the county." map/list of priced projects by area (1,266px, off-white)
8. "The finish is the easy part." construction detail/cross-section (1,118px)
9. "Watch your build in real time." client portal, text + image (889px, off-white)
10. "Few improvements return as much..." ROI card (981px)
11. "An on-time completion date, in writing." guarantee (780px, off-white)
12. "One team, from first call to final sign-off." 5-step process row, 5 columns of 216px (398px)
13. "The due-diligence checklist we hand every client." (1,477px, off-white)
14. "Real projects, and what each cost." 4-column grid of 8 case cards, 273x372px (1,445px)
15. "What homeowners ask before they call." FAQ (750px, off-white)
16. "Across San Diego County." service-area links (456px)
17. "Let's plan your project." dark CTA band + multi-step form
18. Footer (800px)

Rhythm: proof first, then video, services, price, more proof, process, more proof, FAQ, areas, CTA. Price appears by section 6 and again at 7 and 14.

### Nav and footer

- Fixed announcement bar, 44px, white: "On-Time or You Get Paid. See Guarantee Terms" (68px tall on mobile, wraps to 2 lines).
- Fixed header below it, 70px, teal: logo left; 6 dropdown items (Hardscape, Outdoor Living, Landscape, Projects & Pricing, About, Resources) with 4-6 children each; gold "Get My Estimate" button (180x46 in hero; header version full header height); search icon. **No phone number in the header.**
- Mobile header: 102px total: logo + search + hamburger row, then a full-width gold "Get My Estimate" bar pinned under it. Announcement + header consume about 146px of an 812px viewport (18%) before content.
- Footer: 800px at desktop (4,092px at mobile), teal, 91 links in columns: main services, company links, "Knowledge Center - Top Pages" (12 cost guides), "Locations Hub", "Pavers Information", "Artificial Grass Information". Two phone numbers appear only here.

### Hero composition (1280px)

- Two columns inside 1200px. Left 561px: mono eyebrow "SAN DIEGO COUNTY · DESIGN-BUILD", H1 (2 lines), 19px lead (3 lines, includes "Projects start at $25,000"), two buttons side by side (gold solid "Get My Estimate" 180x46, white outlined "See projects and prices"), then an 18px line with a bold lead-in and an inline text link.
- Right: one square-ish project photo about 540x540px with a dark caption tab overlapping the bottom-left ("Bonita: patio, fire pit and outdoor kitchen"). No slider, no overlay text on the photo, no background image.
- Hero section height 671px; H1 starts at y=258; the proof strip's top edge is at about y=785, so it is visible in a 900px viewport.
- 375px: single column, H1 at y=214 (3 lines), buttons stacked full-content-width, **photo is pushed below the fold**; hero block is 998px tall.

### Cards and buttons

- Cards: white, `1px solid rgb(227,222,209)`, **border-radius 0**, **no box-shadow**; padding 22px (review cards, 276x178), 26px 28px (ROI card), 0 for image-topped cards. Grid gaps 16px (4-col), 22px (3-col), 20px (4-col case studies), 18px (5-col process).
- Primary button: background rgb(202,150,69), text rgb(23,22,15), Montserrat 800 14px, padding 16px 28px, height 46px, radius 0. Secondary: white with 1px border, same metrics. Dark variant: rgb(23,22,15) with white text. Chips: white, 13px/700, padding 10px 14px, height 35px.
- Paragraph links: rgb(0,105,167), underlined.
- The whole system is square-cornered and flat. That is the distinctive trait.

### Phone number and prompts

- `tel:` links on the homepage: 2, both in the footer (y=14,366 and 14,408 of 14,904px). None in the header, hero or body, at either width.
- "Get My Estimate" appears in the fixed header (always visible), hero, video section and final band; 3 instances of the gold button in-page plus the header one. Secondary prompts are always price-led ("See projects and prices", "Read the full checklist").
- The estimate form: 33 inputs in steps: 12 project-type checkboxes, project city, 4 radio options (likely budget), details textarea, name, phone, email, referral source, 5 radio options (likely timeline). reCAPTCHA present.

### Interactive tools

- Paver cost calculator (`/paver-calculator/`): 3 image tiles (Patio / Driveway / Pool deck), square-foot input with a "use length x width" toggle and four preset chips (400 / 800 / 1,200 / 2,000), result panel on dark teal showing "$25,200 to $43,200 - Installed at $21 to $36 per sq ft", "No email required", then a consultation button and links to the cost guide and financing. Page then shows real priced projects.
- Artificial grass calculator, landscape lighting ideas visualizer (not measured).
- Embedded project video (1:34) and a client build-tracking portal described on the homepage.

### Inconsistencies and content gaps of the reference site

- **Two design systems.** The homepage uses Montserrat 800 + Nunito Sans + IBM Plex Mono with square corners. `/pricing/` uses Oswald 700 H1 at 32px/48px with 20px/32px Helvetica Neue body at a 900px measure (about 64-82 cpl, too wide); `/paver-calculator/` uses Oswald 500 H1 at 47.36px and rounded cards with shadows. Match the homepage system, not the inner pages. Body default is still Quattrocento Sans 16px/24px from the old theme.
- No click-to-call anywhere above the footer; mobile users who want to phone cannot.
- Mobile chrome takes 146px; the hero photo falls below the fold; the page is 30,551px long on mobile.
- 33-field form is heavy for small jobs.
- Content gaps: nothing under $25,000; no maintenance, sod, sprinkler repair, cleanup, tree work; no water-rebate/turf-replacement guidance; one generic City of San Diego page and no city-neighbourhood pages; calculators cover pavers and turf only, not general landscaping or planting.
- Whether the modal overlay element (`backdrop modal-overlay`, fixed, full-viewport) ever blocks content on load is unverified; it was present in the DOM but transparent in the screenshots.

## 9. What could not be verified (collected)

- Exact Google positions, ads, and the local 3-pack as a San Diego searcher sees them (Google blocked; Startpage used).
- The Google AI Overview (not captured; existence unknown).
- `site:` indexed page counts for every competitor (sitemap URL counts given instead).
- Monthly search volume and keyword difficulty for all four terms.
- Field speed data (only one lab load each); pacific-landscape.com speed and rendered DOM (HTTP 429 to headless browser; analysed from raw HTML).
- Photo authenticity for Nearman and Pacific.
- Whether Nearman is a contractor or a referral/lead-gen operation (inferred from its own wording only).
- Backlink profiles and domain authority of any site (no tool available).
- Rank status of chamber, BBB, Union-Tribune, San Diego Magazine and Coast News best-of pages.
