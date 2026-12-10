# Content Quality / On-Page SEO: third pass, dailydeserttours.com (EN + IT)

Date: 2026-12-10. Compared against the second pass in `audit/recheck-2026-12-10/findings/content.md`, which scored Content 57 and On-Page 70. The first audit scored 54 and 68.

Source: the local production build in `.next/server/app`. `BUILD_ID` is dated 22:05:16 and commit dab2909 is dated 22:07:08, so the build came from the working tree just before that commit. The build output confirms the build includes dab2909's changes: "Tangeri" is rendered on 78 IT pages, the new FAQ wording is present, and the new blog links are present.

Scope: 160 HTML pages were parsed (162 minus the not-found and error shells). Word counts are `<main>` text only. Contextual links are counted only when they sit inside `<p>`. The `src/data/*.ts` files and the dab2909 diff were also read. The live site was not crawled. `metadata_template.py` was run directly with Python, because the `claude-seo` wrapper reported "runtime is not ready".

## What changed since the second pass (verified)

| Claimed change | Verified result |
|---|---|
| Italian "Tangeri" instead of "Tangier" | **Fixed.** The visible text, `<title>`, meta description, H1, breadcrumb, `TouristDestination.name` and FAQ JSON-LD on all IT pages now say "Tangeri". This includes `/it/destinations/tangier` ("Tour Privati nel Deserto da Tangeri") and the IT tour `meetingPoint`. "Tangier" survives only as the `<option value>` and in the RSC payload on `/it/trip`. That is correct, because `departureCity` has to stay byte-identical. |
| FAQ "What's included" answer no longer says "everything else" when the list has 3 or fewer items | **Fixed, on 6 pages** (3 EN, 3 IT): `3-days-desert-tour-from-marrakech-to-merzouga`, `5-days-imperial-cities-tour-from-casablanca` and `8-days-tour-from-tangier`. The other 35 pages per locale still use "plus everything else", which is correct because their lists are longer. **New finding exposed by this fix:** see H8. |
| Post-to-post links in 15 IT and 3 EN posts | **Done, with gaps.** IT now has 23 blog-to-blog body links from 18 source posts, pointing at 13 targets. EN has 7 links from 6 posts, pointing at 5 targets. The second pass counted 4 in total. All 3 new EN links point to the same post (`unique-cultural-experiences-in-morocco`). **23 of 28 EN posts and 15 of 28 IT posts still get no in-body link from any other post.** Most new links are a "See also" sentence added to the end of the closing paragraph. There are 0 broken internal links. |

Unchanged (confirmed against data and build):
- `/privacy` (98 words) and `/terms` (85 words) still show the text "Placeholder". Both are `noindex`, and there is no IT version.
- 12 posts are still dated 2023-12-12 to 2025-09-02. For example, `best-time-to-visit-morocco` has `datePublished` 2024-02-14.
- "+1000 Happy Clients" is still unsourced (`src/data/site.ts:92`).
- There are still no names, licence, reviews, prices or `offers`.
- 1,186 of 1,190 `<main>` images have `alt=""`.
- Tour descriptions still follow the `"{N}-day private tour from {City}: …"` template.
- `tours.ts` changed only in the FAQ generator, so the tour body copy is the same.
- The destination FAQ still claims "short desert loops", and still gives a non-answer to the distance question in both EN and IT.

## Scores

| Area | 1st audit | 2nd pass | **3rd pass** | Change vs 2nd |
|---|---|---|---|---|
| **Content Quality (overall)** | 54 | 57 | **58** | +1 |
| **On-Page SEO** | 68 | 70 | **71** | +1 |
| E-E-A-T composite (20/25/25/30) | 40 | 41 | **41** | 0 |
| - Experience | 35 | 35 | 35 | 0 |
| - Expertise | 50 | 50 | 50 | 0 |
| - Authoritativeness | 35 | 35 | 35 | 0 |
| - Trustworthiness | 40 | 41 | 41 | 0 (the FAQ fix removes one false claim, but exposes the flagship tour's meals-only inclusions list) |
| AI-citation readiness | 55 | 55 | **55** | 0 (no new quotable facts: no prices, drive times or sourced figures) |

**Content +1.** The IT Tangeri fix closes the localisation part of M7. Two High issues are unchanged: thin tour copy (H1) and the destination FAQ errors (H5). M2 and M3 are unchanged, and so is every Critical. The new links are mostly "See also" sentences added at the end of a paragraph, and they add no new information. Several are loosely related, for example a solo-female-travel link at the end of the travelling-with-kids post.

**On-Page +1.** The blog-to-blog link graph has grown from 4 to 30 links across both locales, and the IT city name now appears correctly in titles, H1s and schema. Several things keep the score from rising further:
- EN gained only 7 links, against 23 for IT.
- 17 of 38 tours in each locale still get no contextual blog link.
- Destination pages link to 0 blog posts.
- The 76 tour descriptions are unchanged, about 30 to 34 of 38 per locale cut mid-word, and every IT one capitalises the word after the colon.
- 21 titles are still over 60 characters.

### Technical on-page checks (pass)
- Exactly one H1 on all 160 pages.
- Self-canonical on all 160 pages.
- 0 duplicate titles and 0 duplicate descriptions.
- hreflang pairs on every page except `/privacy` and `/terms`.
- 0 links pointing from IT pages to EN URLs.
- 0 broken internal links.

### Templated-metadata heuristic (`metadata_template.py`)
- All 160 pages: `site_risk` low, `templated_ratio` 0.0, `shared_cta_phrases` {}. The only flag is `brand_suffix_in_description` (secondary) on 6 pages: `/contact`, `/destinations` and their IT versions, plus `/privacy` and `/terms`. In each case the brand name sits naturally in the sentence, so this is benign.
- 76 tour pages: `templated_ratio` 0.0, no flags.
- **This tool does not detect the tour template.** The descriptions don't repeat the title and have no shared CTA. They do share a fixed "N-day private tour from City:" prefix, and the summary after it is cut off. The second pass reported "templated_ratio 1.0 / site_risk medium" for these pages. That was its own prefix-based heuristic, not this tool's output, and the two figures should not be compared. My own count again finds 38 of 38 descriptions per locale using the prefix, all ending in "…".

---

## Remaining issues by severity

### Critical (all unchanged, owner input needed)
- **C1. `/privacy` and `/terms` are visible placeholders.** 98 and 85 words, noindex, no IT version.
- **C2. Backdated blog dates.** 12 posts dated 2023-12-12 to 2025-09-02 (in `src/data/blog.ts` and in `datePublished`), although the copy was written during the 2026 rebuild.
- **C3. No verifiable identity.** No named people, licence or company IDs, and no reviews. "+1000 Happy Clients" is unsourced (`src/data/site.ts:92`).

### High
- **H1. Thin or derivative tour copy (unchanged).** The tour data changed only in the FAQ generator. Tour pages run 649-1,295 words in EN and 702-1,461 in IT, and much of that is the template (FAQs, inclusions, related cards). The same low shingle-uniqueness pages as before, e.g. `4-days-round-trip-desert-tour-from-marrakech` and `5-days-kasbahs-and-sahara-tour-from-marrakech`.
- **H2. No prices or `offers`** (unchanged).
- **H3. Real photos unused.** 1,186 of 1,190 images have empty alt text (unchanged).
- **H5. Destination pages are thin and templated, and the FAQ has errors (unchanged).** EN pages run 336-762 words, median 354.
  - The "short desert loops to longer grand tours" claim is still shown for Tangier, which only has 6-, 8- and 10-day tours. It appears in both EN and IT (`tours.it.ts` "da brevi circuiti nel deserto").
  - "How far is X from the Sahara?" still gets a non-answer.
  - Destination pages link to 0 blog posts.
- **H7. 17 of 38 tours get no contextual link from any blog post (unchanged in both locales).** The new links point at blog posts, not tours. Tour copy itself has 0 inline links. The 17 tours: `10-day-morocco-desert-adventure-from-marrakech-to-casablanca`, `10-days-tour-from-casablanca`, `10-days-tour-from-tangier`, `3-days-private-desert-tour-from-marrakech-to-fes`, `4-days-desert-tour-from-ouarzazate`, `5-days-morocco-tour-from-marrakech-to-fes`, `5-days-tour-from-fes-to-marrakech`, `6-days-tour-from-fes`, `7-days-tour-from-casablanca`, `7-days-tour-from-fes`, `8-days-tour-from-casablanca`, `8-days-tour-from-tangier`, `desert-tour-from-errachidia-to-marrakech`, `immerse-yourself-in-morocco-9-days-...`, `in-9-days-taste-see-...`, and both `the-ultimate-...` tours.
- **H8 (new). The flagship tour's inclusions list contains only meals.** This is pre-existing data, exposed by the FAQ fix.
  - In `src/data/tours.ts:1153-1157`, `3-days-desert-tour-from-marrakech-to-merzouga` lists only "Dinner and breakfast on Day 1; Meals and traditional music experience on Day 2; Breakfast on Day 3".
  - The FAQ answer and its FAQPage JSON-LD now say this "full list" is all that's included, with no transport, desert camp or camel ride.
  - The itinerary and highlights for the same tour do include a camel ride and a camp night. The same list is in IT.
  - This is the most-linked tour on the site (7 blog body links) and a `featured` tour, so the gap affects trust and conversion.
  - Fix: use `standardIncluded()` plus the camp and camel items, as the other tours do.

### Medium
- **M1. Templated or truncated metadata (unchanged apart from Tangeri).**
  - Tours: 38 of 38 descriptions per locale follow the prefix template and end in "…". About 30-34 per locale end with a cut word. All 38 descriptions in each locale capitalise the word after the colon ("Tour privato di 10 giorni da Agadir: Un itinerario…").
  - Destinations: 14 of 14 still open with the tagline, which the intro then repeats, and end in "…" mid-sentence.
  - Titles over 60 characters (21, unchanged list): 6 EN blog, 4 EN tours, 3 IT blog, 8 IT tours. Most are 1-5 characters over.
  - Descriptions over 160 characters (6): `/destinations` (165), `/blog/moroccan-etiquette...` (163), `/blog/volubilis...` (162), and IT `15-things` (162), `camel-trekking` (162), `morocco-visa` (163).
  - Fix: hand-written `seoDescription` fields for tours and destinations.
- **M2. Readability and generic phrasing (unchanged).** `blog.ts` has 169 em-dashes and uses "genuine" 26 times. `tours.ts` uses "vibrant", "authentic" and "breathtaking" 25 times in total.
- **M3. Short, source-free newer posts (unchanged).**
- **M4. No named author or Person schema (unchanged).**
- **M5. Tripadvisor listing is in Casablanca but the address is in Fès, and the Google Business Profile is not in `sameAs` (unchanged).**
- **M6. Internal linking is still uneven (partly improved).**
  - Blog-to-blog links went from 4 to 7 in EN and to 23 in IT. The two locales are no longer mirrors of each other, so EN posts have far fewer related-reading paths than IT posts.
  - Posts with no inbound link from another post's body: 23 of 28 in EN, 15 of 28 in IT. The EN ones include high-intent guides such as `best-time-to-visit-morocco`, `how-many-days-do-you-need-for-a-sahara-desert-tour` and `camel-trekking-in-the-sahara-guide`.
  - Targets are concentrated: `unique-cultural-experiences-in-morocco` gets 3 of 7 EN links and 3 IT links, and `best-time-to-visit-morocco` gets 4 IT links.
  - The destination pages for Agadir, Casablanca and Errachidia still get 0 contextual inbound links in both locales. `/about` gets 2 per locale.
  - Fix: mirror the IT links into EN, and put new links inside the body paragraph where they are relevant rather than as a closing "See also".
- **M7. Italian quality (partly improved).** Tangeri is fixed. English Title Case is still used in IT titles and headings (e.g. "Periodo Migliore per Visitare il Marocco"). The tu/voi register is still mixed, e.g. "Indicaci" in blog copy against "Comunicateci" in the FAQ. New link copy has errors:
  - "è raccontata in [la guida a Ouarzazate]" should read "nella guida a Ouarzazate".
  - "Il ritiro avviene da Tangeri" should read "a Tangeri". This comes from the FAQ template and is pre-existing.

### Low
- The home title "Morocco Desert Tours | Private Sahara Travel" leaves out the brand name (same in IT).
- The FAQ "included" answer joins items with semicolons but keeps the capital letter at the start of each item.
- Weak anchors remain: "built that way" and "inquire" (EN), and "itinerary"/"itinerario" in the travelling-with-kids post (EN and IT).
- `/destinations` hub is thin (199 EN / 208 IT words). Marketing-style long slugs (unchanged).

## Word-count summary (`<main>` text)
| Page type | EN | IT |
|---|---|---|
| Home | 960 | 1,016 |
| About | 499 | 539 |
| Contact | 526 | 657 |
| Privacy / Terms | 98 / 85 (placeholder, noindex) | none |
| Tours (38) | 649-1,295, median 808 | 702-1,461, median 914 |
| Blog posts (28) | 524-1,091, median 903 | 560-1,209, median 1,041 |
| Destinations (7) | 336-762, median 354 | 372-874, median 403 |
| Destinations hub | 199 | 208 |
| /trip hub | 2,026 | 2,305 |

These counts are a little higher than in the second pass (for example, home went from 936 to 960). The text-stripping method changed slightly. The copy itself is the same apart from the new link sentences.

## Prioritised next fixes
1. **Owner:** Privacy and Terms (EN and IT), real blog dates, an identity block on About, licence, reviews and prices.
2. **H8 (quick, no owner input):** fix the inclusions list for `3-days-desert-tour-from-marrakech-to-merzouga` in EN and IT.
3. **H5:** fix the destination FAQ generator so each city gets its real drive time, and drop the "short loops" claim when the shortest tour is over 4 days. Add destination-to-blog links.
4. **H7 / M6:** add body links to the 17 tours that have none. Mirror the IT post-to-post links in EN. Spread link targets more evenly.
5. **M1:** hand-written `seoDescription` for 38 tours and 7 destinations (EN and IT). Lower-case the word after the colon in the meantime.
6. Descriptive alt text and galleries from the owner photos.
7. **M7:** IT pass to fix the "in la guida" error and the FAQ's "avviene da", and to convert titles to sentence case. Trim the 21 long titles.

## Structured findings (for audit-data.json, category "Content Quality")
```json
[
 {"id":"CQ-C1","severity":"critical","status":"open","title":"Privacy and Terms pages are visible placeholders","evidence":"/privacy 98 words, /terms 85; noindex; no IT versions"},
 {"id":"CQ-C2","severity":"critical","status":"open","title":"Blog dates backdated 2023-2025 for 2026-written content","evidence":"12 posts in src/data/blog.ts; datePublished 2024-02-14 on best-time-to-visit-morocco"},
 {"id":"CQ-C3","severity":"critical","status":"open","title":"No verifiable identity: names, licence, reviews; unsourced +1000 Happy Clients","evidence":"/about; src/data/site.ts:92"},
 {"id":"CQ-H1","severity":"high","status":"open","title":"Thin/derivative unique copy on tour pages","evidence":"tours.ts body unchanged since 2nd pass"},
 {"id":"CQ-H2","severity":"high","status":"open","title":"No prices or offers"},
 {"id":"CQ-H3","severity":"high","status":"open","title":"Real photos unused; 1186/1190 images alt=\"\""},
 {"id":"CQ-H5","severity":"high","status":"open","title":"Destination pages thin/templated; 'short desert loops' claim false for Tangier (EN+IT); distance FAQ non-answer; 0 destination->blog links"},
 {"id":"CQ-H7","severity":"high","status":"open","title":"17/38 tours receive zero contextual links from blog body copy (EN and IT); tour copy has 0 inline links"},
 {"id":"CQ-H8","severity":"high","status":"new","title":"Flagship 3-day Marrakech-Merzouga tour 'included' list contains only meals; FAQ + FAQPage JSON-LD now present it as the full list","evidence":"src/data/tours.ts:1153-1157 (+ IT mirror)"},
 {"id":"CQ-M1","severity":"medium","status":"open","title":"Templated tour descriptions (76, ~30-34 per locale cut mid-word, IT capital after colon on 38/38); destination tagline echo + ellipsis; 21 titles >60; 6 descriptions >160","evidence":"metadata_template.py: site_risk low, templated_ratio 0.0, no shared CTA (prefix template not detected by the tool)"},
 {"id":"CQ-M2","severity":"medium","status":"open","title":"Long sentences and generic phrasing","evidence":"169 em-dashes, 'genuine' x26 in blog.ts"},
 {"id":"CQ-M3","severity":"medium","status":"open","title":"Newer posts short and source-free"},
 {"id":"CQ-M4","severity":"medium","status":"open","title":"No named author / Person schema"},
 {"id":"CQ-M5","severity":"medium","status":"open","title":"Tripadvisor city mismatch; GBP not in sameAs"},
 {"id":"CQ-M6","severity":"medium","status":"partial","title":"Internal linking uneven","evidence":"blog->blog body links EN 7 (was ~2), IT 23; 23/28 EN and 15/28 IT posts have no inbound post link; Agadir/Casablanca/Errachidia destinations 0 contextual inbound"},
 {"id":"CQ-M7","severity":"medium","status":"partial","title":"Italian quality: Tangeri fixed; Title Case, mixed tu/voi, 'raccontata in la guida', 'Il ritiro avviene da' remain"}
]
```
