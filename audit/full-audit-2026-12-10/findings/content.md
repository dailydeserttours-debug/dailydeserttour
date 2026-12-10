# Content Quality / E-E-A-T audit: dailydeserttours.com (EN + IT)

Date: 2026-12-10. Source: local production build `.next/server/app` (built 2026-12-10 21:14; verified to include commit 4e4de3c "Overview" paragraphs) plus `src/data/*.ts`. Word counts are `<main>` text only (header, footer and scripts removed). The live site was not re-crawled; the build is the same code as `master`.
Method: Node scripts (5-word shingle duplication, Flesch on `<p>` text, internal link graph, metadata pattern checks). The claude-seo `metadata_template.py` helper is not installed, so the templating check was done by hand with the same rules.

## Scores

| Area | Score |
|---|---|
| **Content Quality (overall)** | **54 / 100** |
| **On-Page SEO** | **68 / 100** |
| E-E-A-T composite (internal weights 20/25/25/30) | 40 / 100 |
| - Experience | 35 |
| - Expertise | 50 |
| - Authoritativeness | 35 |
| - Trustworthiness | 40 |
| AI-citation readiness | 55 / 100 |

Why: the structure is solid. Every page has one H1, question-style H2s that open with the answer, FAQPage, TouristTrip and BlogPosting schema, and blog-to-tour links. The weak points are trust and experience signals (placeholder legal pages, backdated posts, nobody named, no prices or reviews on the site, unused real photos), thin unique copy on the newest tours, and templated or truncated metadata.

---

## Critical

### C1. /privacy and /terms are visible placeholders
- Evidence: `/privacy` has 96 words, `/terms` has 82. Both say "Placeholder — this page was not part of the content copied from the original site and needs to be replaced ... before launch." The meta descriptions are 38 and 57 characters.
- Impact: this is a direct Trust failure under the QRG for a site that takes enquiries, collects personal data through FormSubmit and sells multi-day trips. Anyone (rater or user) who opens these pages sees an unfinished business.
- Fix: publish the reviewed text from `audit/19-legal-drafts-for-owner.md` in `src/app/(main)/privacy/page.tsx` and `src/app/(main)/terms/page.tsx`. Add IT versions under `src/app/it/` (these don't exist yet). Cover deposit and payment, cancellation and refunds, liability, insurance, the data processor (FormSubmit), and retention. This needs owner approval.

### C2. Backdated blog publish dates (misleading freshness)
- Evidence: the comment at `src/data/blog.ts:29-33` says the WordPress bodies were Lorem Ipsum and that "the copy below is original writing for this rebuild". The file was first committed on 2026-09-24. Even so, 12 posts show and emit `datePublished` 2023-12-12 to 2025-09-02 (e.g. `unique-cultural-experiences-in-morocco`, `best-time-to-visit-morocco` 2024-02-14, `sahara-desert-safety-heat-sun-tips` 2025-09-02). The visible bylines repeat these dates (e.g. "January 9, 2025" on the Ait Ben Haddou card).
- Impact: the QRG treats inaccurate dates as a deception and Trust signal. The dates also claim more history than the site has.
- Fix: set `date` to the real first-publication date (2026-09-24 or later) for every post whose body was written in the rebuild, and keep `updated` only for real revisions (`src/data/blog.ts`, `src/data/blog.it.ts`). Old WordPress URLs already redirect, so nothing depends on the old dates.

### C3. No verifiable business identity (licence, people, history)
- Evidence: `/about` (493 words) names nobody. It says "founded by our father", "a close-knit team of siblings" and "Decades of experience" but gives no founding year, no names, no photos of the team, no Ministry of Tourism licence or agrément number, and no RC/ICE company IDs. `stats` in `src/data/site.ts:92` claims "+1000 Happy Clients" with no source. The homepage honestly says "We don't reproduce quotes here that we can't tie to a real guest", so the site has no reviews at all.
- Impact: Expertise and Authoritativeness can't be checked, and travel is a money-handling topic.
- Fix (owner input needed): (1) add the founder's and siblings' names, roles, years guiding and real photos to `src/app/(main)/about/page.tsx` and `src/app/it/about/page.tsx`. (2) Add the licence number, legal entity name and registration IDs to the About page and footer (`src/data/site.ts` contactInfo), and add `legalName`/`identifier` to `organizationSchema` in `src/lib/schema.ts`. (3) Embed 3-6 real reviews with name, date and source link (Tripadvisor, Google), or show the Tripadvisor rating and count. Add `aggregateRating` only if it comes from first-party reviews shown on the page.

## High

### H1. Thin unique copy on tour pages; the newest four tours are now the most exposed
- Page word counts (EN): tours run 626-1,281 words (median ~790). But 30-45% of each tour page is shared boilerplate: included/excluded lists, 5 templated FAQs (`getTourFaqs`, `src/data/tours.ts:1593`), the enquiry form and related cards. Estimated unique words per page:
  - Lowest: `4-days-round-trip-desert-tour-from-marrakech` ~172, `5-days-kasbahs-and-sahara-tour-from-marrakech` ~175, `4-days-sahara-desert-tour-from-casablanca-to-marrakech` ~224, `5-days-imperial-cities-tour-from-casablanca` ~237, `6-days-tour-from-tangier` ~246, `3-days-desert-tour-from-fes-to-marrakech` ~253, `3-days-desert-tour-from-marrakech-to-merzouga` ~254.
  - The 6 "crawled - not indexed" tours that just got an Overview now sit in the top half: errachidia-to-fes ~518, 10-days-grand-tour-from-marrakech ~519, 5-days-ouarzazate-to-marrakech ~512, 8-days-tour-from-fes ~480, 4-days-desert-tour-from-marrakech-to-fes ~447, 3-days-tour-from-ouarzazate-to-merzouga ~407. That should help. But the Overview text only restates the day-by-day itinerary in prose ("derived only from existing itinerary data"), so it adds length without new information. Google may still see little added value.
- Day descriptions are very short on many tours: average words per day of 19-22 on `8-days-tour-from-tangier`, `6-days-tour-from-fes`, `6-days-tour-from-tangier`, `10-days-tour-from-tangier`, `8-days-tour-from-fes` and `10-days-grand-tour-from-marrakech`, with a minimum of 8 words in a day.
- Fix (`src/data/tours.ts` + `tours.it.ts`): add facts that appear nowhere else instead of restating the itinerary: driving hours and km per day, accommodation type and standard per night (camp tent type, private bathroom yes/no), best months for this route, who it suits and who it doesn't, vehicle, language options, price range, and one guide anecdote or tip per tour. Replace 2 of the 5 template FAQs with tour-specific ones (e.g. "How long is the drive on day 1?"). Start with the four newest tours, which are also unreviewed by the owner (memory note: "written by me from existing site facts").

### H2. No prices anywhere
- Evidence: 0 currency mentions in `tours.ts`, no `offers` on `TouristTrip`. The only cost guidance is "No payment required to inquire".
- Impact: a buyer comparing private desert tours can't get a basic answer. AI answers about "how much is a 3-day Merzouga tour from Marrakech" can't cite the site. Trust also suffers because cost and terms aren't transparent.
- Fix: add "from EUR X per person (2 travellers, standard camp)" or a range per tour (`Tour.priceFrom`), show it on the tour page and card, and emit `offers` (`price`, `priceCurrency`, `availability`) in the TouristTrip schema in `src/app/(main)/trip/[slug]/page.tsx` and its IT twin. Owner must supply the figures.

### H3. Real first-hand photos are not used; all images have empty alt
- Evidence: 143 untracked owner photos and video sit in `public/images/` (IMG_*.jpeg, IMG_5227.mov), but each tour has exactly one `hero.jpg` (38 files) and there are only 3 dedicated blog images. 1,186 of 1,190 `<img>` in `<main>` have `alt=""`, including the tour hero (`src/app/(main)/trip/[slug]/page.tsx:118`), blog hero (`blog/[slug]/page.tsx:116`), `TourCard.tsx:17` and `BlogCard.tsx:17`.
- Impact: this is the cheapest Experience signal available (real camps, vehicles, guides, guests) and it's going unused. Image search and image understanding get nothing.
- Fix: compress and add a 4-8 photo gallery per tour (`public/images/tours/<slug>/`), the team photo on /about, and a captioned photo in each blog post. Give hero images descriptive alt text (`alt={tour.title}` at minimum, or a per-image `alt` field). Card thumbnails next to a linked title can stay decorative.

### H4. Italian blog posts link to English tour URLs
- Evidence: in the build, 5 IT posts link to `/trip/...` (EN) instead of `/it/trip/...`: `/it/blog/15-things-to-do-in-marrakech-and-around`, `/from-casablanca-to-the-sahara-itinerary-options`, `/how-many-days-do-you-need-for-a-sahara-desert-tour`, `/imperial-cities-of-morocco-rabat-meknes-fes-itinerary`, `/planning-a-morocco-desert-tour-in-2027`. Source: `[label](/trip/...)` links in `src/data/blog.it.ts` (e.g. lines 96, 1242, 1285). `renderRichText` doesn't localise them.
- Fix: rewrite those links to `/it/trip/...` in `blog.it.ts`, or have `renderRichText` in `src/lib/richText.tsx` call `localizeHref` when lang is "it". Extend `scripts/check-links.mjs` to flag EN paths in IT pages.

### H5. Destination pages: thin and partly templated, with one false claim
- Evidence: Agadir 329, Errachidia 346, Ouarzazate 344 and Tangier 328 words, of which ~220 are unique. /destinations hub is 197 words. The destination FAQs are templated (`getDestinationFaqs`, `src/data/tours.ts:1707`). "How far is Tangier from the Sahara desert?" is answered with a non-answer ("Driving time varies by route ..."). "ranging from short desert loops to longer grand tours" is wrong for Tangier: its tours are 6, 8 and 10 days, and the 8-day tour has no desert leg. Destinations link to zero blog posts, and only 3 of 28 posts link to a destination.
- Fix: in `destinationContent` (`src/data/tours.ts:1634`), add per-city facts: real driving time and km to Merzouga or Erg Chebbi, airport name, best season, 1-2 local tips, and a "read more" link to the matching guide (Marrakech to `15-things...`, Fes to `fes-vs-marrakech...`, Ouarzazate to `ouarzazate-hollywood-of-africa`, Casablanca to `from-casablanca-to-the-sahara...`). Generate the distance FAQ from per-city data and drop the "short desert loops" phrasing when a city's minimum days is over 4.

### H6. Contradiction on the core offer (private-only vs small-group)
- Evidence: the site everywhere says "Private ... you won't be joined with other travelers". But `src/data/blog.ts:131` says "our small-group and private desert tours", and `blog.it.ts:96` says "in piccoli gruppi o privati".
- Fix: change both to "private desert tours" (or have the owner confirm that shared tours exist).

## Medium

### M1. Templated or truncated metadata
- Tours (76 pages EN+IT): every description is `"{N}-day private tour from {City}: {summary}…"` (`metaDescription`, `src/app/(main)/trip/[slug]/page.tsx:20`) and all 38/38 per locale end in a mid-sentence "…". templated_ratio = 1.0 for tour pages and site_risk = medium. There is no shared CTA phrase, but the prefix repeats the H1 and title, which is a `description_echoes_title` pattern. Descriptions are all unique, so this is not duplicate metadata.
- Destinations (14 pages): `` `${tagline}. ${intro}`.slice(0,160) `` (`destinations/[slug]/page.tsx:26`, EN+IT) cuts mid-word with no ellipsis, e.g. "...which makes it a ". The tagline also repeats the first sentence of the intro.
- Fix: add a hand-written `seoDescription` (140-155 chars, complete sentences) to the `Tour` and `Destination` data, as `BlogPost.seoDescription` already does. At least cut at a word boundary.
- Titles over 60 chars: 4 EN tours, 6 EN blog posts, the homepage (65) and 8 IT tours (e.g. `/it/trip/8-days-tour-from-casablanca` at 65). Low impact. Shorten with `seoTitle`.

### M2. Readability: long chained sentences
- Paragraph-level estimates: blog averages about 39 words per sentence, Flesch about 32 (FK grade about 18); tours about 37 words per sentence, Flesch about 10. 370 of 567 blog sentences and 362 of 668 tour sentences are over 30 words. The hardest pages are `moroccan-etiquette-and-customs-guide` and `chefchaouen-blue-city-morocco` (44 words per sentence) and `5-days-tour-from-agadir-to-marrakech`. These figures are approximate because the parser counts some lists as sentences.
- Em-dash chaining is heavy: 169 in blog.ts, plus the "— here's what/why/how ..." excerpt formula 16 times and "genuine" 26 times. Tour copy uses stock adjectives ("vibrant" 11, "authentic" 11, "magic" 5, "breathtaking" 3). These are the generic-phrasing markers the QRG associates with low-effort AI text.
- Fix: split sentences to 15-22 words, cut the em-dash joins, vary the excerpt formula, and replace the adjectives with specifics (distances, names, times).

### M3. New blog posts are short and source-free
- Body words: `from-casablanca-to-the-sahara-itinerary-options` 177, `imperial-cities-of-morocco...` 182, `what-to-pack-for-a-sahara-desert-camp-night` 186, `how-many-days...` 219, `planning-a-morocco-desert-tour-in-2027` 300. The other 23 posts run about 445-650 body words, all below the 1,500-word coverage guide for blog posts. The pairs Casablanca-to-Sahara / imperial-cities (26% shingle containment) and unique-cultural / what-to-pack (25%) overlap noticeably.
- Only 8 of 28 posts have any external source link. `morocco-visa-requirements-guide` hedges throughout ("depends entirely on your passport") and names no official portal, list of visa-free countries or fee.
- Fix: expand the 5 November posts to 700-1,000 words with first-hand detail (camp names, real drive times, a guide's packing list), merge or clearly separate the Casablanca and imperial-cities posts, and cite official sources (Moroccan consular eVisa portal, government travel advisories) in the visa, safety and money posts.

### M4. No author or reviewer
- BlogPosting `author` = the Organization. No byline, bio or "reviewed by". Fix: add an `author` field (a named family member or guide) with a short bio box, and a `Person` in the schema (`src/app/(main)/blog/[slug]/page.tsx`, IT twin).

### M5. NAP and profile consistency
- The address is Fès (site, schema) but the Tripadvisor listing is filed under Casablanca (`...g293732...Casablanca_Casablanca_Settat`). The Google link is a `share.google` short link and isn't in schema `sameAs`. Fix: align the Tripadvisor location with the owner, and add the canonical Google Business Profile URL (maps/cid) to `socialLinks` and `sameAs` in `src/data/site.ts`.

### M6. Internal linking gaps
- Lowest in-content inbound links (EN): `/about` 0, `/blog/unique-cultural-experiences-in-morocco` 1, `/trip/3-days-private-desert-tour-from-marrakech-to-fes`, `/trip/immerse-yourself-...` and `/trip/the-ultimate-moroccan-adventure-...` 2 each, with none from blog posts. No tour or blog page links to /about in content. Fix: add contextual links from relevant posts to these tours, and a short "Who's guiding you" block on tour pages that links to /about.
- Docs drift: CLAUDE.md says `getRelatedTours` uses `overlapScore` from `src/lib/related.ts`, but `src/data/tours.ts:1578` ranks by same city, then similar duration. Either update CLAUDE.md or wire in the scorer.

### M7. Italian quality (sampled)
- Fluent and accurate overall, and the slugs match. Issues:
  - English-style Title Case throughout IT headings and titles ("Quali Sono le Cose Migliori da Fare nella Medina di Marrakech?", "Tour del Deserto di 4 Giorni con Partenza e Ritorno a Marrakech"). Italian uses sentence case.
  - Mixed forms of address: blog mostly "tu" (about 50 hits), tours mostly "voi" (about 38). Pick one site-wide (voi or Lei is usual for agencies).
  - Calques: "con tempo per respirare" (from "room to breathe"), and "Stai organizzando Marrakech?" in the Marrakech seoDescription, which is ungrammatical; it should read "Stai organizzando un viaggio a Marrakech?".
  - `/it/blog/15-things...` shows `updated` 2026-09-24 while the EN version is 2026-11-27.
- Fix: run a native-speaker pass on `src/data/*.it.ts` covering headings, register and the seoDescriptions.

## Low
- FAQPage schema on commercial pages no longer earns rich results (Google limited them in 2023). Harmless, but don't count on it.
- Long marketing-style slugs (`in-9-days-taste-see-and-experience-morocco-a-sensory-travel-experience`, `the-ultimate-...`) don't match their current titles. Rename only with redirects in `next.config.ts`, and only if the owner agrees.
- `/destinations` hub is 197 words. Add 150-250 words on how to choose a departure city.

---

## Word-count summary (main content, EN; IT runs about 8-15% longer)
| Page type | Count | Range | Against guide |
|---|---|---|---|
| Home | 1 | 936 | OK (500) |
| About | 1 | 493 | Borderline; thin on substance |
| Contact | 1 | 506 (mostly form) | OK |
| Privacy / Terms | 2 | 96 / 82 | Placeholder |
| Tour pages | 38 | 626-1,281 (unique est. 172-917) | Page length OK; unique copy thin on ~10 |
| Blog posts | 28 | page 516-1,062; body 177-653 | All below the 1,500 coverage guide; 5 new posts under 300 |
| Destination pages | 7 | 328-740 (unique ~220-617) | 4 generic-feeling pages around 330 |
| Destinations hub | 1 | 197 | Thin |

## Strengths (keep)
- One H1 per page. Question H2s with answer-first paragraphs in blog posts (good for AEO).
- TouristTrip with ItemList itinerary, BlogPosting, BreadcrumbList, FAQPage, and TravelAgency with full address and hours.
- Clear contact options: phone, WhatsApp, email, Fès street address, office hours.
- An honest stance on reviews ("we don't reproduce quotes we can't tie to a real guest"); it now needs real reviews to back it up.
- Little exact duplication between tours: only one identical day description across 38 tours, and the highest non-boilerplate pair overlap is 38% (`immerse-yourself-9-days` vs `the-ultimate-moroccan-adventure-10-days`).
- Blog-to-tour linking is strong: every post links to 3+ tours.

## Prioritised fix list
1. Publish real Privacy and Terms (EN+IT). Owner.
2. Correct the backdated blog `date` values (`blog.ts`, `blog.it.ts`).
3. About page: names, photos, founding year, licence and company IDs, plus schema `legalName`/`identifier`. Owner.
4. Show real reviews (with source links) and add price-from per tour plus `offers`. Owner.
5. Expand the 4 newest and ~6 thinnest tours with non-derivative facts, and make 2 of 5 FAQs tour-specific.
6. Add real photos to tour, about and blog pages; descriptive alt on hero images.
7. Fix IT-to-EN links in `blog.it.ts` and localise in `renderRichText`.
8. Fix the "small-group" contradiction (`blog.ts:131`, `blog.it.ts:96`).
9. Hand-written `seoDescription` for tours and destinations; stop mid-word truncation.
10. Destination facts and FAQs (drive times), plus destination-to-blog links.
11. Readability pass (sentence length, em-dashes, stock adjectives); native IT pass (sentence case, single register).

## Structured findings (for audit-data.json, category "Content Quality")
```json
[
 {"id":"CQ-C1","severity":"critical","title":"Privacy and Terms pages are visible placeholders","evidence":"/privacy 96 words, /terms 82 words, text says 'Placeholder ... before launch'","fix":"Publish reviewed text (audit/19-legal-drafts-for-owner.md) in src/app/(main)/privacy|terms/page.tsx + IT"},
 {"id":"CQ-C2","severity":"critical","title":"Blog datePublished backdated to 2023-2025 for 2026-written content","evidence":"src/data/blog.ts:29-33 comment; 12 posts dated 2023-12-12..2025-09-02; file first committed 2026-09-24","fix":"Set date to real publication date in blog.ts/blog.it.ts"},
 {"id":"CQ-C3","severity":"critical","title":"No verifiable identity: no names, licence, founding year, on-site reviews; unsourced '+1000 Happy Clients'","evidence":"/about, src/data/site.ts:92","fix":"Add team names/photos, licence/legal IDs, real attributed reviews; schema legalName/identifier"},
 {"id":"CQ-H1","severity":"high","title":"Thin unique copy on tour pages (unique est. 172-254 words on 7 tours)","evidence":"4-days-round-trip-desert-tour-from-marrakech ~172, 5-days-kasbahs ~175, 4-days-casablanca-marrakech ~224, 5-days-imperial ~237; 30-45% boilerplate","fix":"Add drive times, accommodation detail, season, suitability, price; tour-specific FAQs in tours.ts/tours.it.ts"},
 {"id":"CQ-H2","severity":"high","title":"No prices or offers","evidence":"0 price fields; TouristTrip without offers","fix":"Tour.priceFrom + offers schema"},
 {"id":"CQ-H3","severity":"high","title":"Real photos unused; 1186/1190 images alt=\"\"","evidence":"143 untracked owner photos in public/images; 1 hero per tour","fix":"Tour galleries, team photo; descriptive alt on heroes"},
 {"id":"CQ-H4","severity":"high","title":"5 Italian blog posts link to English /trip/ URLs","evidence":"blog.it.ts lines 96, 1242, 1285 etc.","fix":"Use /it/trip/ or localizeHref in renderRichText"},
 {"id":"CQ-H5","severity":"high","title":"Destination pages thin/templated; Tangier FAQ factually wrong; FAQ non-answer on distance","evidence":"getDestinationFaqs tours.ts:1707; Agadir/Errachidia/Ouarzazate/Tangier ~330 words","fix":"Per-city drive time/airport/season facts and blog links in destinationContent"},
 {"id":"CQ-H6","severity":"high","title":"'small-group and private' contradicts private-only offer","evidence":"blog.ts:131, blog.it.ts:96","fix":"Change to 'private'"},
 {"id":"CQ-M1","severity":"medium","title":"Templated tour meta descriptions (38/38 prefix + ellipsis) and destination descriptions cut mid-word","evidence":"trip/[slug]/page.tsx:20; destinations/[slug]/page.tsx:26 .slice(0,160)","fix":"Hand-written seoDescription fields"},
 {"id":"CQ-M2","severity":"medium","title":"Low readability; generic AI-style phrasing","evidence":"~37-39 words/sentence; 169 em-dashes in blog.ts; 'genuine' x26","fix":"Sentence-length and specificity edit"},
 {"id":"CQ-M3","severity":"medium","title":"Newest 5 posts 177-300 body words; few external citations","evidence":"8/28 posts cite any source","fix":"Expand and cite official sources"},
 {"id":"CQ-M4","severity":"medium","title":"No named author on blog","fix":"Author field + Person schema"},
 {"id":"CQ-M5","severity":"medium","title":"Tripadvisor listing in Casablanca vs Fes address; GBP not in sameAs","fix":"Align listing; add canonical GBP URL"},
 {"id":"CQ-M6","severity":"medium","title":"Internal link gaps (/about 0 in-content links; 3 tours with 0 blog links; destinations->blog 0)","fix":"Contextual links"},
 {"id":"CQ-M7","severity":"medium","title":"Italian: English Title Case, mixed tu/voi register, calques","fix":"Native-speaker pass on *.it.ts"}
]
```
