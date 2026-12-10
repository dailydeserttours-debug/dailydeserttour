# GEO / AI Search Readiness re-check - dailydeserttours.com (2026-12-10)

Status: COMPLETE. Baseline: 63/100 (`audit/full-audit-2026-12-10/findings/geo.md`, same day).
Method: live curl fetches with an OAI-SearchBot UA (11 pages: home, /it, about, 2 EN tours, 1 IT tour, 3 EN posts, 1 IT post, 1 destination), robots.txt, llms.txt, sitemap.xml and the IndexNow key file. I also checked 9 bot UAs, parsed paragraphs, headings and JSON-LD with a script, read the repo (`src/app/llms.txt/route.ts`, `src/app/sitemap.ts`, `src/data/blog.ts`) and checked git history (commits 94f8248, 02d58b8, e7d69be, d1f025d). No project files were modified apart from this findings file. I did not run DataForSEO, live ChatGPT or Perplexity, or brand-mention checks, so there are no brand-mention numbers here.

## Score: 64 / 100 (was 63)

| Dimension | Weight | Baseline | Now | Weighted | Why |
|---|---|---|---|---|---|
| Citability | 25% | 60 | 60 | 15.0 | No new facts, prices or longer answer passages. Internal links don't change how quotable a passage is. |
| Structural readability | 20% | 80 | 81 | 16.2 | All blog posts now have contextual internal links in the body. BlogPosting has a WebPage mainEntityOfPage. |
| Multi-modal | 15% | 45 | 45 | 6.75 | No change: no video, maps or tables. |
| Authority & brand | 20% | 40 | 41 | 8.2 | Schema cleanup only (ImageObject logo, E.164 phone, sameAs without tracking parameters). The entity gaps are unchanged. |
| Technical accessibility | 20% | 85 | 90 | 18.0 | llms.txt is complete and generated from data. The IndexNow key is live. `<html lang="it">` is fixed. TouristTrip has an @id. |
| **Total** | | **63** | **~64** | **64.15** | |

The gain is small because the shipped changes improve discovery and plumbing. The things that limit AI citation (hard facts, prices, named experts, off-site entity) are unchanged, and they need input from the owner.

Platform estimates (my judgement, not measured): Google AIO 60 (unchanged; Google ignores llms.txt and IndexNow), ChatGPT Search 59 (+1), Perplexity 63 (+1), Bing Copilot 60 (+2, because IndexNow feeds Bing directly).

## Verified improvements

1. **llms.txt generated from data.** `src/app/llms.txt/route.ts` (force-static) replaces `public/llms.txt`, which is now deleted. Live /llms.txt returns 200 text/plain, 9.9 KB, 82 lines, with 38 tour links (matching the 38 in the data), 28 guide links including the 5 Nov-27 posts, and all 7 departure cities including Errachidia. The duration range (3–12 days) is computed. Its shape is valid: H1, blockquote summary, H2 sections.
2. **IndexNow.** `/ca07fd2e3b3248f7944b00795e666aa8.txt` returns 200, and its body equals the key. The sitemap has 158 `<loc>`. I could only verify the key file. I could not check from here whether the submission of the 158 URLs was accepted (HTTP 200/202). Bing Webmaster Tools > IndexNow shows that.
3. **`<html lang>` on /it.** /it, /it/trip/8-days-tour-from-fes and /it/blog/best-time-to-visit-morocco now serve `lang="it"` in the raw HTML, through separate root layouts (d1f025d). An older scratch capture of an /it tour page from before the fix showed `lang="en"`. Italian BlogPosting has `inLanguage: "it"`.
4. **Schema changes, confirmed live:** `logo` is an ImageObject, `telephone` is `+212666151703`, the Facebook sameAs no longer has `?mibextid`, TouristTrip has `@id .../trip/<slug>#trip`, and BlogPosting has `inLanguage` and `mainEntityOfPage: {"@type":"WebPage"}`. All JSON-LD on the 11 pages parsed with no errors.
5. **Internal linking.** All 28 EN posts have at least 1 inline internal link in the body. Older posts have 1-6. Live post bodies have 12-15 internal links inside `<main>`, counting related-post and CTA links.
6. **Access unchanged and fine.** robots.txt is `User-Agent: * / Allow: /`. OAI-SearchBot, Claude-SearchBot, PerplexityBot, GPTBot, ClaudeBot, Googlebot, bingbot, CCBot and Applebot all got 200 with no X-Robots-Tag. All sampled pages are SSG HTML with the full content.

## AI crawler access

| Crawler | Governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed (200) |
| Claude-SearchBot | Claude search citations | Allowed (200) |
| PerplexityBot | Perplexity | Allowed (200) |
| Googlebot | Google Search + AI Overviews | Allowed (200) |
| Bingbot | Bing / Copilot | Allowed (200) |
| GPTBot / ClaudeBot / CCBot | Training only | Allowed (200) |
| Google-Extended / Applebot-Extended / cohere-ai | Training (and Gemini grounding) only | Allowed (wildcard) |

## Remaining issues by severity

### High (owner input required, unchanged)
- **geo-01: few hard facts.** Of the first 22 EN posts, 15 still have 0 numeric facts (km, hours, °C, altitude, price). Only tipping (7), Todra (6) and Erg Chebbi vs Chigaga (4) have several. Tour pages: 0-1 per page. Answer engines have nothing quantitative to quote.
- **geo-02: no named people or E-E-A-T.** BlogPosting `author` still points to the Organization @id. The About page has no names, founding year or licence number.
- **geo-03: entity conflict.** The Tripadvisor sameAs is still `...-Casablanca_Casablanca_Settat.html`, but the business is in Fès. sameAs also lacks GBP, Wikidata and YouTube.

### Medium
- **geo-04: no prices or `offers`** (TouristTrip has 0 `offers`). The site can't be cited for cost queries.
- **geo-05: Nov-27 posts still thin.** About 2,800 words of source text across the last 6 posts, roughly 470 each including FAQs. The live `how-many-days...` page has about 600 words in `<main>` (including related/CTA text), a median paragraph of 47 words, 0 paragraphs in the 134-167 word range and 0 numeric facts. By contrast, `best-time-to-visit-morocco` has 3 paragraphs in that range (6 in IT).
- **geo-10 (new, regression): the "Notes for AI assistants" section was dropped** when llms.txt moved to the generator. The old file said prices are on request, all tours are private with a dedicated driver-guide, and how to book. The summary still says the tours are private, but the prices-on-request and booking guidance is gone. Add a static `## Notes for AI assistants` block to `route.ts`. Effort: XS.

### Low
- geo-07: no video, route maps or comparison tables. The owner's photos and `IMG_5227.mov` are still untracked and unused.
- geo-08: tour and destination URLs still have no `lastmod` (`src/app/sitemap.ts`; only posts get one). TouristTrip has no dateModified.
- geo-11: no `/it/llms.txt` (404) and no `/llms-full.txt` (404). llms.txt link entries have no descriptions (titles only), which costs a little context. Optional.
- RSL 1.0 `/license.xml`: 404. Optional, owner policy.

### Info
- Training-bot policy is unchanged (all allowed). Blocking them would not affect search citations, and it is the owner's decision.

## Top 5 next changes

| # | Change | Effort |
|---|---|---|
| 1 | Owner-confirmed fact blocks per tour (km, drive hours, camp nights, camel-trek length, passes) + 134-167-word numeric answer paragraph in each guide | M, owner |
| 2 | Named founder/guides on /about + Person author on BlogPosting + foundingDate | M, owner |
| 3 | Fix the Tripadvisor location to Fès, add the GBP canonical URL, create YouTube and add it to sameAs | S on-site / M off-site |
| 4 | Restore the "Notes for AI assistants" block in `src/app/llms.txt/route.ts` | XS |
| 5 | "From" prices + `offers` on TouristTrip; expand the 5 Nov-27 posts to 700-900 words with a comparison table | S code + owner / M content |

## Not verified
Reddit, YouTube and LinkedIn brand mentions. Live ChatGPT, Perplexity and AIO citations. Whether IndexNow accepted the submission. Google Rich Results Test. I did not guess any of these.

## Structured findings (audit-data.json, "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 64,
  "baseline_score": 63,
  "dimensions": {"citability": 60, "structural_readability": 81, "multimodal": 45, "authority_brand": 41, "technical_accessibility": 90},
  "resolved": [
    {"id": "geo-06", "title": "llms.txt generated from data: 38/38 tours, 28/28 posts, 7 cities", "files": ["src/app/llms.txt/route.ts"]}
  ],
  "findings": [
    {"id": "geo-01", "severity": "high", "title": "Few quantitative first-hand facts; 15/22 sampled posts have 0", "files": ["src/data/tours.ts", "src/data/blog.ts"]},
    {"id": "geo-02", "severity": "high", "title": "No named people; BlogPosting author is Organization", "files": ["src/app/(main)/about/page.tsx", "src/lib/schema.ts", "src/app/(main)/blog/[slug]/page.tsx"]},
    {"id": "geo-03", "severity": "high", "title": "Tripadvisor sameAs filed under Casablanca vs Fès address; no GBP/Wikidata/YouTube sameAs", "files": ["src/data/site.ts"]},
    {"id": "geo-04", "severity": "medium", "title": "No prices / offers on TouristTrip", "files": ["src/data/tours.ts"]},
    {"id": "geo-05", "severity": "medium", "title": "Nov-27 posts still thin (~470 words source)", "files": ["src/data/blog.ts", "src/data/blog.it.ts"]},
    {"id": "geo-10", "severity": "medium", "title": "Regression: 'Notes for AI assistants' (prices on request, private tours, booking) dropped from generated llms.txt", "files": ["src/app/llms.txt/route.ts"]},
    {"id": "geo-07", "severity": "low", "title": "No video, maps or comparison tables", "files": ["public/images/"]},
    {"id": "geo-08", "severity": "low", "title": "No lastmod for tour/destination URLs", "files": ["src/app/sitemap.ts"]},
    {"id": "geo-11", "severity": "low", "title": "No /it/llms.txt or /llms-full.txt; llms.txt links lack descriptions", "files": ["src/app/llms.txt/route.ts"]},
    {"id": "geo-09", "severity": "info", "title": "All AI crawlers allowed; SSR content fully accessible; IndexNow key live; html lang=it fixed", "files": ["src/app/robots.ts"]}
  ],
  "not_verified": ["Reddit/YouTube/LinkedIn brand mentions", "Live ChatGPT/Perplexity/AIO citations", "IndexNow submission response", "Google Rich Results Test"]
}
```
