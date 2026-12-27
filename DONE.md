# DONE.md — phase log

| Phase | State | Notes |
|---|---|---|
| 0 Research and discovery | done, Gate 0 approved | `RESEARCH.md`; raw files in `research/raw/` |
| 1 Architecture | done | 85 URLs; data-driven from `src/config.ts`, content collections and JSON data files |
| 2 Design system and scaffold | done | Astro 5.18, Tailwind 3.4, self-hosted fonts, one inline module script |
| 3 Templates and copy | done, Gate 3 approved | 71 content pages plus 14 structural pages; neutral wording throughout |
| 4 Images | done, shown at Gate 4 | 136 photos (GPT Image 2 via kie.ai), logo lockups, favicon set |
| 5 SEO, schema and agent layer | done | LocalBusiness block on home and contact only; markdown mirrors, `llms.txt`, `.well-known` |
| 6 QA gates | see below | |
| 7 Build, deploy, handoff | see below | `HANDOFF.md` |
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
| 8 articles | recorded below when complete | |
