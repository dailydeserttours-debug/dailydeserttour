# Content Quality / On-Page SEO re-check: dailydeserttours.com (EN + IT)

Date: 2026-12-10 (re-check of `audit/full-audit-2026-12-10/findings/content.md`).
Source: local production build `.next/server/app` (built 21:48, which includes commits up to 2ac31df, so it contains 94f8248 "Audit fixes" and e7d69be "FAQ semicolons"). The only later commit, d1f025d, changes the `<html lang>` layout and no content. Data files `src/data/*.ts` were also read. 160 HTML pages were parsed (162 minus the not-found and error shells). Word counts are `<main>` text only. The live site was not crawled.
Method: Node scripts in the session scratchpad: regex HTML parse, 5-gram shingle uniqueness within each page type, internal link graph from `<p>` links plus `[label](/path)` links in the data files, and length, template and duplicate checks on metadata.

## What changed in the build since the baseline (verified)

Commit timing matters here. The baseline build (21:14) already contained 1a8b43d ("shorter titles/descriptions", 20:38) and 4e4de3c ("Overview paragraphs", 21:15). So the **Overview paragraphs and the seoTitle shortening were already counted in the baseline** and earn no new credit. The changes shipped after the baseline are 94f8248 and e7d69be.

| Claimed change | Verified result |
|---|---|
| Italian blog links localized to `/it` | **Fixed.** No IT page has a `<main>` link to an EN internal path (it was 5 posts before). `blog.it.ts` uses `/it/...` throughout. |
| 'small-group' wording removed | **Fixed.** 0 matches for "small-group" or "piccoli gruppi" in `src/` or the build. |
| 12 contextual blog links (EN+IT) | **Done.** About 12 new or changed links per locale. `/about` now has 2 in-content inbound links per locale (was 0). `/destinations/fes` and `/destinations/ouarzazate` get 2 each, and `/destinations/marrakech` and `/destinations/tangier` get 1 each. The anchors are mostly descriptive. |
| Destination descriptions cut at a word boundary | **Partly fixed.** No more mid-word cuts, but all 14 still end in "…" mid-sentence. They also still start with the tagline, which the first intro sentence then repeats (e.g. "The door of the desert. Known locally as the "door of the desert," ..."). |
| FAQ "included" answer uses semicolons | **Done.** The answer renders as "Private transport ...; Accommodation ...; One or more nights ..., plus everything else ...". Each item after a semicolon still starts with a capital letter, which reads oddly. |
| Titles shortened (seoTitle, home, destinations) | Home is now 44 chars (EN) and 48 (IT). Destination titles are 50-59. **21 titles are still over 60 chars**: 6 EN blog, 4 EN tours, 3 IT blog, 8 IT tours (list below). The baseline counted 19, including the home page. The 3 IT blog titles were missed then, not newly introduced. |
| Overview paragraphs on 6 tours | Present, but already in the baseline. The six tours now rank 464-607 shingle-unique tokens (top half), which is unchanged. |

Not changed (confirmed): `/privacy` (96 words) and `/terms` (82) are still visible placeholders (both `noindex, follow`, with no IT version and no hreflang). Blog `date` values are still 2023-12-12 to 2025-09-02 for the 12 rebuild-written posts (e.g. `datePublished` "2024-02-14" on best-time-to-visit). The `+1000 Happy Clients` stat has no source. The site still has no prices, reviews, named people or licence number. 1,186 of 1,190 `<img>` in `<main>` have `alt=""`.

## Scores

| Area | Baseline | Re-check | Change |
|---|---|---|---|
| **Content Quality (overall)** | 54 | **57** | +3 |
| **On-Page SEO** | 68 | **70** | +2 |
| E-E-A-T composite (20/25/25/30) | 40 | **41** | +1 |
| - Experience | 35 | 35 | 0 |
| - Expertise | 50 | 50 | 0 |
| - Authoritativeness | 35 | 35 | 0 |
| - Trustworthiness | 40 | 41 | +1 (the private vs small-group contradiction is gone) |
| AI-citation readiness | 55 | 55 | 0 (no new quotable facts: no prices, drive times or sourced figures) |

Rationale: two High findings are closed (H4 IT-to-EN links, H6 small-group contradiction) and one Medium is partly closed (M6 internal links). Every Critical is unchanged, and so are the thin or derivative tour copy, the templated tour metadata and the destination FAQ errors. On-Page gains come from correct IT link localization, word-boundary descriptions and better anchor coverage for /about and some destinations. They are capped by the 76 templated tour descriptions, which still cut mid-word, and the 21 long titles.

---

## Remaining issues by severity

### Critical (all unchanged)
- **C1. /privacy and /terms are placeholders.** 96 and 82 words, with the visible text "Placeholder — ... needs to be replaced". `noindex` limits the SEO impact, but footer users still see an unfinished business. No `/it/privacy` or `/it/terms`. Owner input needed (`audit/19-legal-drafts-for-owner.md`).
- **C2. Backdated blog dates.** 12 posts dated 2023-12-12 to 2025-09-02 in `src/data/blog.ts` (lines 46-692) and in `datePublished`, although the copy was written in the 2026 rebuild.
- **C3. No verifiable identity.** /about (493 EN, 534 IT words) names no one and gives no licence or company IDs. `src/data/site.ts:92` still claims "+1000 Happy Clients" with no source, and the site shows no reviews.

### High
- **H1. Thin or derivative tour copy (unchanged).** Lowest shingle-unique token counts (EN): `4-days-round-trip-desert-tour-from-marrakech` 227/714, `5-days-kasbahs-and-sahara-tour-from-marrakech` 236/716, `4-days-sahara-desert-tour-from-casablanca-to-marrakech` 297/750, `6-days-tour-from-tangier` 297/712, `3-days-desert-tour-from-fes-to-marrakech` 309/700, `5-days-imperial-cities-tour-from-casablanca` 309/668. This method counts tokens, not words, so it isn't directly comparable to the baseline's ~172-254 estimate, but the same pages are at the bottom. Tour page word range is still 626-1,281 (EN) and 684-1,450 (IT). Templated FAQs (`getTourFaqs`) are still 5 per tour.
- **H2. No prices or `offers`** (unchanged).
- **H3. Real photos unused, 1,186/1,190 empty alt** (unchanged). 143 owner photos are still untracked in `public/images/`.
- **H5. Destination pages thin and templated, with a factual error (unchanged).** Tangier 343, Agadir 344, Ouarzazate 355 and Errachidia 358 tokens, of which ~250 are unique. `src/data/tours.ts:1711` still tells Tangier visitors "ranging from short desert loops to longer grand tours" (Tangier has only 6-, 8- and 10-day tours). `tours.ts:1716` still answers "How far is Tangier from the Sahara desert?" with "Driving time varies by route ...". Destination pages link to **0** blog posts (EN and IT).
- **H7 (newly surfaced). 17 of 38 tours get no contextual link from any blog post** (EN and IT alike), e.g. `10-days-tour-from-casablanca`, `10-days-tour-from-tangier`, `7-days-tour-from-fes`, `8-days-tour-from-casablanca`, `8-days-tour-from-tangier`, `immerse-yourself-in-morocco-9-days-...`, `in-9-days-taste-see-...`, both `the-ultimate-...` tours, `3-days-private-desert-tour-from-marrakech-to-fes`, `desert-tour-from-errachidia-to-marrakech`. Body links are concentrated: `/trip` hub ×17, `3-days-desert-tour-from-marrakech-to-merzouga` ×7. The only path to these tours is the hub, related cards and the sitemap. Tour copy (`tours.ts`) has 0 inline links, and blog-to-blog body links total 4. (The baseline's "every post links to 3+ tours" counted related-tour cards, not body copy.)

### Medium
- **M1. Templated or truncated metadata (partly fixed).**
  - Tours, unchanged: 38/38 EN descriptions follow `"{N}-day private tour from {City}: …"`, all end in "…", and 34 cut mid-word (e.g. "came…", "Cheb…", "m…"). IT: 38/38 are templated, 35 cut mid-word, and all 38 capitalize the word after the colon ("Tour privato di 4 giorni da Marrakech: Un viaggio…"). templated_ratio is 1.0 for tour pages and site_risk is medium. The pattern is `description_echoes_title`. There is no shared CTA phrase, and there are no duplicate titles or descriptions.
  - Destinations: no mid-word cuts now, but there is still a tagline echo and an ellipsis on 14/14.
  - Fix: add hand-written `seoDescription` fields to `Tour` and `Destination`.
  - Titles over 60 chars (21): EN blog `from-casablanca-to-the-sahara-itinerary-options` 64, `solo-female-travel-morocco` 63, `volubilis-roman-ruins-guide` 63, `ouarzazate-hollywood-of-africa` 62, `sahara-desert-camp-first-night-in-merzouga` 61, `traveling-morocco-with-kids` 61. EN tours `3-day-desert-tour-from-errachidia-to-fes`, `4-days-desert-tour-from-ouarzazate`, `5-days-tour-from-ouarzazate-to-marrakech`, `in-9-days-taste-...` (all 61). IT blog `best-time-to-visit-morocco`, `essaouira-...`, `planning-...-2027` (61). IT tours `10-days-tour-from-casablanca` 65, `4-days-sahara-...-casablanca-to-marrakech` 65, `8-days-tour-from-casablanca` 65, `4-days-round-trip-...` 63, `6-days-desert-tour-from-agadir` 63, `10-days-tour-from-tangier` 62, `6-days-tour-from-tangier` 62, `5-days-tour-from-casablanca` 61. Most are only 1-5 chars over, mainly because of the " | Daily Desert Tours" suffix. Low impact.
  - Descriptions over 160 chars: `/destinations` 165, `/blog/moroccan-etiquette...` 163, `/blog/volubilis...` 162, and IT `15-things...` 162, `camel-trekking...` 162, `morocco-visa...` 163.
- **M2. Readability and generic phrasing (unchanged).** `blog.ts` still has 169 em-dashes, "genuine" ×26, and the "— here's what/why/how" formula ×14. `tours.ts` still has "vibrant" ×11, "authentic" ×11 and "breathtaking" ×3. A `<p>`-level re-measure with a different splitter than the baseline gives blog 29 words/sentence (377 of 796 sentences over 30 words, Flesch ~34) and tours 26 words/sentence (299 of 1,060 over 30 words, Flesch ~32). The copy is the same, so there's no real change.
- **M3. Short, source-free new posts (unchanged).** The weakest unique counts are `from-casablanca-to-the-sahara-itinerary-options` 306/559, `imperial-cities-of-morocco-...` 306/543, `what-to-pack-for-a-sahara-desert-camp-night` 318/555, `how-many-days-...` 388/613 and `planning-...-2027` 470/699. Blog page range: EN 516-1,076, IT 553-1,196.
- **M4. No named author or Person schema** (unchanged).
- **M5. Tripadvisor listing in Casablanca vs the Fès address; Google Business Profile not in `sameAs`** (unchanged).
- **M7. Italian quality (unchanged), plus a new item.** English Title Case is still used in IT titles and headings, register is still mixed between tu and voi, and the calques remain. **New: the English "Tangier" appears on 17 IT pages**, including the title `/it/destinations/tangier` "Tour Privati nel Deserto da Tangier" and IT tour descriptions "da Tangier". The cause is that `departureCity` is rendered as-is. Keep the slug and `departureCity` byte-identical as CLAUDE.md requires, but add a display-name map (Tangier to Tangeri) for IT text.

### Low
- The home title "Morocco Desert Tours | Private Sahara Travel" (44) leaves out the brand name "Daily Desert Tours". Consider "Morocco Desert Tours | Daily Desert Tours" or similar.
- In the FAQ "included" answer, the items after semicolons start with capitals. Lower-case the first letter when joining.
- A few weak anchors in `blog.ts`: "built that way", "itinerary", "inquire".
- `/destinations` hub is 197 words (IT 206). FAQPage rich results are limited. Long marketing-style slugs (unchanged).

## Word-count summary (main content)
| Page type | EN | IT |
|---|---|---|
| Home | 936 | 996 |
| About | 493 | 534 |
| Contact | 505 | 645 |
| Privacy / Terms | 96 / 82 (placeholder, noindex) | none |
| Tours (38) | 626-1,281, median 793 | 684-1,450, median 905 |
| Blog posts (28) | 516-1,076, median 887 | 553-1,196, median 1,012 |
| Destinations (7) | 328-740, median 346 | 365-857, median 395 |
| Destinations hub | 197 | 206 |
| /trip hub | 1,970 | 2,259 |

Technical on-page checks that passed: one H1 on all 160 pages, self-canonical on all 160, no duplicate titles or descriptions, and hreflang pairs on every page except /privacy and /terms (no IT versions exist).

## Prioritised next fixes
1. Owner: Privacy/Terms (EN+IT), real blog dates, About identity, licence, reviews, prices.
2. Fix the destination FAQ generator (`tours.ts:1707-1720`): per-city drive time, and no "short desert loops" claim when the shortest tour from the city is over 4 days. Add destination-to-blog links.
3. Hand-written `seoDescription` for 38 tours and 7 destinations (EN+IT), which ends the templated, mid-word metadata on 90 pages.
4. Add contextual blog body links to the 17 tours that have none, and 1-2 inline links per tour Overview to the matching guide.
5. Add an IT display-name map for Tangier to Tangeri.
6. Descriptive alt text on tour and blog hero images, and galleries from the owner photos.
7. Trim the 21 long titles. Readability and IT native-speaker pass.

## Structured findings (for audit-data.json, category "Content Quality")
```json
[
 {"id":"CQ-C1","severity":"critical","status":"open","title":"Privacy and Terms pages are visible placeholders","evidence":"/privacy 96 words, /terms 82; noindex; no IT versions"},
 {"id":"CQ-C2","severity":"critical","status":"open","title":"Blog dates backdated 2023-2025 for 2026-written content","evidence":"src/data/blog.ts lines 46-692; datePublished 2024-02-14 on best-time-to-visit-morocco"},
 {"id":"CQ-C3","severity":"critical","status":"open","title":"No verifiable identity: names, licence, reviews; unsourced +1000 Happy Clients","evidence":"/about; src/data/site.ts:92"},
 {"id":"CQ-H1","severity":"high","status":"open","title":"Thin/derivative unique copy on tour pages","evidence":"4-days-round-trip 227/714 unique tokens, 5-days-kasbahs 236/716; Overview paragraphs were already in baseline"},
 {"id":"CQ-H2","severity":"high","status":"open","title":"No prices or offers"},
 {"id":"CQ-H3","severity":"high","status":"open","title":"Real photos unused; 1186/1190 images alt=\"\""},
 {"id":"CQ-H4","severity":"high","status":"fixed","title":"Italian blog posts linked to English URLs","evidence":"0 IT->EN internal links in build"},
 {"id":"CQ-H5","severity":"high","status":"open","title":"Destination pages thin/templated; Tangier 'short desert loops' false; distance FAQ non-answer; 0 destination->blog links","evidence":"src/data/tours.ts:1711,1716"},
 {"id":"CQ-H6","severity":"high","status":"fixed","title":"'small-group' contradiction removed","evidence":"0 matches in src and build"},
 {"id":"CQ-H7","severity":"high","status":"open","title":"17/38 tours receive zero contextual links from blog body copy; tour copy has 0 inline links","evidence":"blog.ts link inventory; /trip hub x17, 3-days-marrakech-merzouga x7"},
 {"id":"CQ-M1","severity":"medium","status":"partial","title":"Templated tour descriptions (76 pages, 69 cut mid-word); destination descriptions tagline-echo + ellipsis; 21 titles >60 chars","evidence":"trip/[slug]/page.tsx metaDescription; destinations/[slug]/page.tsx"},
 {"id":"CQ-M2","severity":"medium","status":"open","title":"Long sentences and generic phrasing","evidence":"169 em-dashes, 'genuine' x26 in blog.ts"},
 {"id":"CQ-M3","severity":"medium","status":"open","title":"Five newest posts short and source-free"},
 {"id":"CQ-M4","severity":"medium","status":"open","title":"No named author / Person schema"},
 {"id":"CQ-M5","severity":"medium","status":"open","title":"Tripadvisor city mismatch; GBP not in sameAs"},
 {"id":"CQ-M6","severity":"medium","status":"partial","title":"Internal linking gaps","evidence":"/about now 2 in-content inbound per locale (was 0); destinations Agadir/Casablanca/Errachidia still 0 contextual inbound"},
 {"id":"CQ-M7","severity":"medium","status":"open","title":"Italian: Title Case, mixed register, calques; English 'Tangier' on 17 IT pages incl. title of /it/destinations/tangier"}
]
```
