# Writing brief for Quailstone Landscaping content pages

Read this whole file before writing. It distils the build guide (R&R Master Site Prompt v1.4) and the corrections from the Gate 3 audit. Three approved pages are your models:

- `src/content/services/landscaping.md` (core service page)
- `src/content/areas/la-jolla.md` (area page)
- `src/content/guides/landscaping-cost.md` (cost guide)

Read the model for your page type in full, including frontmatter, and match its structure.

## The business, and what may never be claimed

Quailstone Landscaping is a new site with **no operating history**. It has no reviews, no completed jobs, no staff bios, no awards, no licence number on file and no years in business. Therefore:

- Never write that Quailstone has done, seen, found, measured, tested or learned anything. No "in our experience", "we often see", "most of our clients", "typically takes us".
- Never say or imply Quailstone is licensed, bonded, insured, certified or a member of anything. You may explain the licensing rules as rules. Do not list "CSLB C-27" under `standards`.
- Never present a third-party price as Quailstone's price. Every price names its source in the same sentence or the same list row, and the opening paragraph carries no third-party prices at all.
- No testimonials, ratings, review counts, customer stories, job counts or sample reviews in any form.
- Describe the process as what the service consists of ("The site visit measures each bed"), never as a track record and never with Quailstone as the one doing it (see the next section). No time promises ("within a week", "about an hour").
- No "free estimate", "free quote", "free consultation". No booking or scheduling offers. No urgency pressure, superiority claims, "best", "premier", "leverage", "unlock", "game-changer".
- No "we tested" or "we measured". No visible publication or update dates, no "updated", no "at the time of writing", no "as of 2026". (Years inside a law's schedule, such as a 2027 deadline, are fine.)
- The phone number never appears in body copy. Use the `{phone}` token at the end of the `description` and the `[[phone]]` slot where a guide's "Bottom line" needs it.
- American spelling: license, program, labor, specialized, neighbor.

## Who does the work: neutral wording (owner's decision)

This is a lead-generation site. The landscaping work is carried out by an independent local contractor, not by a company called Quailstone Landscaping. So the copy must never say or imply that Quailstone performs, designs, builds, installs, measures, tests, prices or maintains anything.

- Describe the service and the method without an actor, or with the trade as the actor: "The site visit measures each bed", "Paver installation starts with excavation", "A crew compacts the base in lifts", "The written scope lists quantities". Not "Quailstone measures…", not "we", "our crew", "our process".
- The brand name still appears in the `lead` (linked to `/`), and its verb there is **arranges**: "<a href="/">Quailstone Landscaping</a> arranges paver installation across San Diego County, …". Elsewhere the brand may only: arrange work, take enquiries, publish this site, its guides, its price ranges and its tools. Allowed forms: "Quailstone Landscaping arranges…", "arranged through Quailstone Landscaping", "Quailstone Landscaping publishes…", "this Quailstone Landscaping guide".
- No first person anywhere in body copy: no "we", "us", "our".
- Do not describe a process as Quailstone's ("How Quailstone handles a La Jolla job" becomes "How a La Jolla job runs"). Process steps are written in the passive or with the crew or contractor as actor.
- Do not replace the brand with a claim about the contractor either: nothing about the contractor being licensed, insured, experienced or vetted. Licensing rules are explained as rules.
- The `prompt` line stays a plain call line ("Pavers in San Diego: call Quailstone Landscaping.").

## Facts and sources

- Every number, rule, date, price and legal statement must be **opened at its source by you and confirmed** before you write it. Use `curl -sL -A 'Mozilla/5.0 ...'` and `pdftotext` for PDFs. If a source will not open, do not use the claim.
- Start from `research/raw/local-truth.md` (rules, rebates, prices, area profiles, a list of verified source URLs). Anything tagged `[UNVERIFIED]` there may not be published unless you verify it yourself at a primary source.
- Do not stretch a City of San Diego rule to the county. Say which jurisdiction a rule belongs to. Other cities and unincorporated land have their own rules; if you have not verified them, say only that they differ.
- Attribute a claim to the page that actually says it. Do not credit agency A with something agency B's page states.
- State limits honestly. If no reliable local figure exists, say so; do not print a national figure as local. National figures must be labelled national and named.
- Published local price sources verified so far: `https://stapleslandscaping.com/cost-calculator/` (San Diego County unit ranges), `https://www.installitdirect.com/pricing/` and its cost pages (one design-build contractor's own contracts, high project minimum, so premium-skewed), `https://www.lawnstarter.com/san-diego-ca-lawn-care` (mowing bookings). National: LawnStarter cost guides, Fixr.
- Horticultural and trade claims must be correct. Check plant claims against UC ANR, UC IPM, Calscape or Cal-IPC where you can open them.
- Use the URL a source finally resolves to (check redirects with `curl -sIL`).
- Every external link in the body must also be in the frontmatter `sources` list with the single fact it supports. Never link to a social network or forum. Never use `rel="nofollow"`.
- External links live inside sentences (markdown links), never only in the Sources list.

## Structure rules (the USEOU rules)

All pages:

- `title`: starts with the page's complete search phrase (`searchPhrase`), then a longer statement. 71 characters or fewer.
- `h1`: the main entity phrase only (`entity`), no place name. Exactly one H1 (the template renders it).
- Exactly **one** subheading (H2 or H3) contains the complete search phrase as a contiguous phrase, case-insensitive. No other heading may contain it.
- `lead` (the first paragraph): **one sentence, 25–44 words**, containing "Quailstone Landscaping" linked to `/` exactly as in the models, the main entity phrase, and at least two concrete named things with a checkable fact about each (a rule, an agency figure, a standard). No "you" or "your". Does not open with who/what/when/where/why/how. Does not open with "X is a…". No third-party prices.
- `description`: 140–160 characters **after** `{phone}` is replaced by a 14-character phone number. So write 126–146 characters of text, then a space and `{phone}`. Factual, no sales wording. Unique per page.
- Headings descend without skipping levels (H2 → H3 → H4). The body starts at H2. Never put a heading on a call to action. At most 8 H2s in your body (the template adds one more; the limit is 9).
- Always use H3s under H2s.
- Question headings (ending in "?") are answered in the very next paragraph in **8–60 words that include a digit**, then depth may follow.
- At least one list per page. The process is a real ordered list with steps labelled Step 1, Step 2 (copy the `<ol class="steps">` markup from the model exactly).
- No markdown tables, no code blocks, no `<figure>`, no blockquote requirement. Specs and comparisons use `<dl class="specs">` or the `.compare` blocks from the model.
- Bold (`**…**`): about 4.5 per 1,000 words, never more than 18 on a page. Bold facts, not sales lines.
- Never more than 131 list items.
- One `[[embed]]` slot per page (renders the map). On service pages also include one `[[gallery]]` slot after the process section. Do not write image markdown; images are inserted from a manifest later.
- At most one worded sales prompt per page, and the template already renders it from `prompt`. So the body contains **no** "call us", "contact us", "get in touch", "reach out" wording at all.
- Sentences: average 18+ words; at least 74% are standalone sentences of 8–30 words; at least 80% do not open with it/they/this/that/these/those/he/she; **30–45% open with a name**: the brand, a place, an agency, a named law or standard, a named source, or a material or plant (an article before the name is fine: "The City requires…"). Abstract nouns such as Cost, Access, Design, Slope do not count.
- Substance over padding: include facts the reader would not think to ask about, likely misunderstandings, limits and exceptions, trade-offs, and which option fits which situation. If you cannot reach the minimum length with real, sourced material, report that instead of padding.
- Do not quote or paraphrase Reddit or forum users.

Core service pages (`tier: core`) and the two cost guides (`landscaping-cost`, `turf-cost`):

- 2,500–3,500 words in the main content.
- Service pages: 7–9 H2s in total including the template's (so 6–8 in your body), 21+ subheadings, 13+ H3s.
- 27+ numbers written as digits, but **under 1.2 digits-numbers per 100 words** (the checker counts every numeric token, including "Step 1"). Write secondary figures as words to stay inside the limit.
- 29+ external links in the text to 10+ different non-social sites.
- 8+ different internal pages linked in the text, with varied link wording, and **at least two internal links whose entire link text is "Read more" or "read more"**.
- 130+ sentences, 96+ standalone sentences.
- Sidebar: five links or fewer (`sidebar` frontmatter).
- Semantic score: after the page passes the checker, build a baseline for the page's search phrase and score your page (see "Semantic score" below). Target 11+ points above the baseline average.

Supporting pages (long-tail services, areas, other guides, articles):

- Long-tail service 1,000–1,500 words; primary area 1,250–1,400; secondary area and town 1,000–1,200; guide 1,000–2,000; article 1,000–2,000. Never under 1,000.
- External links to at least five different sites, in the text.
- Area pages: 40–60% of the content must be specific to that place and tied to landscaping (soil, water demand, slope, fire rules, coastal rules, housing era). Never claim jobs that did not happen. Include `[[chips:neighborhoods]]`, `[[chips:landmarks]]`, the localized process H2, five question headings including one local price question, and one H2 or H3 containing "landscaping {place}". The localized process H2 is worded "How a {Place} job runs".
- Guides: breadcrumbed under `parentService`; a "Bottom line" section with the `[[phone]]` slot; three question headings; trade-offs and which option fits which situation.
- Articles: never target a money term; link to their `moneyPage`; 5+ external sites.

## Internal links

Link only to URLs in `docs/url-map.md`. Many do not exist yet; that is expected. Every subpage should link to its parent service, to related services, and to relevant guides and areas. Vary the wording.

## Frontmatter

Copy the frontmatter keys from the model for your page type. The schemas are in `src/content.config.ts`. Notes:

- The file name is the slug: `src/content/services/pavers.md` becomes `/services/pavers/`.
- `order`: use the number given in `docs/url-map.md`.
- `searchPhrase` and `entity`: exactly as given in `docs/url-map.md`.
- Services: `name`, `tier` (core | longtail), `blurb` (one sentence, no prices), `standards` (4–6 real standards or agencies the work follows; never a licence), `sidebar` (max 5), `mapQuery: San Diego County, CA`.
- Areas: `place`, `tier`, `lat`, `lng`, `wikidataId`, `neighborhoods`, `landmarks`, `routes`, `transit`, `nearby` (three area slugs from the url map), `mapQuery`.
- Guides: `parentService`, `badge` (Cost Guide | Decision Guide | Rules and Permits | Rebates | Hiring), `siblings` (4–5 other guide slugs), `mapQuery`.
- Articles: `category` (Seasonal | Walkthrough | News | Events), `moneyPage` (a service slug). Walkthroughs are explicitly illustrative ("what a typical job looks like"), never a customer story.
- `prompt`: one line that mirrors the search ("Pavers in San Diego: call Quailstone Landscaping."). No "free", no urgency.

## How to work

1. Make your own working copy so parallel builds do not collide:
   `W=$(/home/user/Quailstone/scripts/workcopy.sh <your-name>)` then work only inside `$W`.
2. Write each page into `$W/src/content/<collection>/<slug>.md`.
3. Build and check, inside `$W`:
   `npx astro build 2>&1 | grep -E '\[ERROR\]|rror|built'`
   `node scripts/useou-check.mjs --allow-unbuilt --verbose --only=/<collection-path>/<slug>/`
   The collection paths are `/services/`, `/areas/`, `/guide/`, `/articles/`.
4. Fix every failure the checker reports, then re-read your page once as a sceptical editor: does each claim match the source you opened; is anything claimed about the business that cannot be known; is any rule stretched beyond its jurisdiction.
5. When a page passes, copy only that one file into the real repository at the same relative path under `/home/user/Quailstone/src/content/`. Do not edit, build or commit anything else in `/home/user/Quailstone`. Do not run git.
6. Final report: for each page, the path, the checker result line, the word count, and a list of any claim you could not verify or any rule you could not meet. Be honest about failures; do not report a page as passing if the checker failed.

## Semantic score (core service pages and cost guides only)

1. Get the located results for your search phrase: `curl -s -u x:x https://api.dataforseo.com/v3/serp/google/organic/live/advanced -H 'Content-Type: application/json' -d '[{"keyword":"<phrase>","location_name":"San Diego,California,United States","language_code":"en","depth":20}]'` (credentials are injected by the network proxy; one call per page). Result URLs are masked; read each result's `breadcrumb` and `title` to identify the page.
2. Fetch the main ranking pages (aim for 8–10 that load; skip directories that block you) into a folder as `.html`.
3. Copy `research/semantic/semantic_score.py` into your own folder, run `python3 semantic_score.py build corpus/*.html` there, then `python3 semantic_score.py score <your built page html> --missing`.
4. If your page is below baseline + 11, work the missing relevant terms into the copy naturally (never stuff). Report the baseline average and your score.
