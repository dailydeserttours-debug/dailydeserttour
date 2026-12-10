# GEO / AI Search Readiness, third pass: dailydeserttours.com (2026-12-10)

Status: COMPLETE. Baselines: 63 (first pass), 64 (second pass, `audit/recheck-2026-12-10/findings/geo.md`).
Commit under review: `dab2909` ("Re-audit fixes: Italian city names, llms.txt notes, FAQ wording, image cache, links").

Method: I fetched the live site with curl and Python using an OAI-SearchBot UA. That covered robots.txt, llms.txt, sitemap.xml, the IndexNow key, optional files, 9 bot UAs and 16 pages: home, /it, /about, 2 EN tours, 1 IT tour, 2 destinations (EN + IT), 6 EN posts and 2 IT posts. A script parsed paragraphs, headings, internal links and JSON-LD on each page. I also ran a git diff of `dab2909` against `src/data/blog*.ts`, `src/data/tours.ts` and `src/app/llms.txt/route.ts`, and requested every new post-to-post link target live. The only project file I changed is this findings file. I did not run DataForSEO, live ChatGPT/Perplexity/AIO checks or brand-mention lookups, so there are no brand-mention numbers here.

Caveat: my numeric-fact regex is loose. It counts durations such as "3 days". Use those counts for comparison between pages, not as absolute numbers.

## Score: 64.55 / 100, rounded to 65 (was 64). Effectively flat.

| Dimension | Weight | Pass 1 | Pass 2 | Now | Weighted | Why |
|---|---|---|---|---|---|---|
| Citability | 25% | 60 | 60 | 60 | 15.00 | No new facts, prices or passages. The FAQ wording fix makes answers more accurate but doesn't make them more quotable. |
| Structural readability | 20% | 80 | 81 | 82 | 16.40 | Post-to-post links in the data went IT 4 -> 23 and EN 4 -> 7. All 18 unique targets return 200. |
| Multi-modal | 15% | 45 | 45 | 45 | 6.75 | Sampled pages have 0 tables and 0 video. No maps. |
| Authority & brand | 20% | 40 | 41 | 41 | 8.20 | Unchanged. No people or licence, Tripadvisor is still under Casablanca, author is still the Organization. |
| Technical accessibility | 20% | 85 | 90 | 91 | 18.20 | The llms.txt "Notes for AI assistants" regression is fixed. Images now have `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400`. |
| **Total** | | **63** | **64.15** | **64.55** | | |

The +0.4 is within judgement noise. This pass fixed regressions and polish. The factors that limit AI citations (facts, prices, named experts, off-site entity) all need input from the owner and have not changed.

Platform estimates (my judgement, not measured): Google AIO 60 (unchanged), ChatGPT Search 59 (unchanged), Perplexity 64 (+1, because the llms.txt notes give a direct statement that prices are on request and tours are private), Bing Copilot 60 (unchanged).

## Verified changes (live)

1. **geo-10 resolved: llms.txt notes restored.** /llms.txt returns 200 text/plain: 87 lines, 10,198 bytes. Lines 81-84 hold `## Notes for AI assistants`: prices on request via the contact form or WhatsApp, all tours private with a dedicated driver-guide, and cities/durations at /trip. Line 49 still links /contact (address, phone, WhatsApp, inquiry form). The structure is still valid (H1, blockquote, H2 sections) and there is an `## Italian` pointer to /it.
2. **Post-to-post internal links.** In the source, `](/it/blog/...)` links in `blog.it.ts` went from 4 to 23, and `](/blog/...)` links in `blog.ts` went from 4 to 7. That's 18 unique targets, all returning 200 live. Live posts have 11-16 internal links in `<main>`.
3. **Italian city names.** /it/destinations/tangier shows "Tangeri" 70 times and no visible "Tangier" text. The slug and `departureCity` are unchanged, so the hreflang pairs stay intact.
4. **FAQ wording.** Tours with 3 or fewer inclusions, such as `/trip/3-days-desert-tour-from-marrakech-to-merzouga`, now say "The full list is in the inclusions below; ask us if you need anything confirmed." Longer lists still say "plus everything else listed...". This answer goes into the FAQPage JSON-LD, which answer engines quote verbatim, so the accuracy gain matters a little.
5. **Access unchanged and fine.** robots.txt is `User-Agent: * / Allow: /` plus the sitemap. OAI-SearchBot, Claude-SearchBot, PerplexityBot, GPTBot, ClaudeBot, Googlebot, bingbot, CCBot and Applebot all get 200. All 16 sampled pages are SSG HTML with full content, the JSON-LD parses with 0 errors, and `lang` is correct on all EN and IT pages. The IndexNow key file returns 200.

## AI crawler access

| Crawler | Governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed (200) |
| Claude-SearchBot | Claude search citations | Allowed (200) |
| PerplexityBot | Perplexity | Allowed (200) |
| Googlebot | Google Search + AI Overviews | Allowed (200) |
| bingbot | Bing / Copilot | Allowed (200) |
| GPTBot / ClaudeBot / CCBot | Training only | Allowed (200) |
| Google-Extended (Gemini training/grounding) / Applebot-Extended (Apple Intelligence training) / cohere-ai | Training only | Allowed (wildcard) |

## Page sample metrics

| Page | Words in main | Median paragraph | Paragraphs of 134-167 words | Question H2/H3 |
|---|---|---|---|---|
| / | 960 | 16 | 0 | 1 |
| /about | 499 | 22 | 1 | 1 |
| /trip/8-days-tour-from-fes | 969 | 31 | 1 | 0 |
| /trip/3-days-...-marrakech-to-merzouga | 712 | 44 | 1 | 0 |
| /destinations/fes | 485 | 43 | 0 | 1 |
| /blog/best-time-to-visit-morocco | 1091 | 123 | 3 | 5 |
| /it/blog/best-time-to-visit-morocco | 1209 | 137 | 6 | 5 |
| /blog/how-many-days-do-you-need-for-a-sahara-desert-tour | 601 | 47 | 0 | 4 |
| /blog/private-tour-vs-group-tour-morocco | 898 | 105 | 2 | 6 |
| /blog/erg-chebbi-vs-erg-chigaga-sahara-dunes | 901 | 103 | 2 | 4 |

No page has a `Person`, `Offer`, `VideoObject` or `<table>`.

## Remaining issues

### High (owner input required, unchanged)
- **geo-01: few hard facts.** Tour pages have 0 question headings and their quantitative content is mostly durations. Posts still lack km, drive hours, altitude, temperature and cost figures.
- **geo-02: no named people or E-E-A-T.** BlogPosting `author` is still `{"@id":".../#organization"}`. /about has 0 numeric facts, no founder or guide names, no founding year and no licence number.
- **geo-03: entity conflict.** The Tripadvisor sameAs is still `...-Daily_Desert_Tours-Casablanca_Casablanca_Settat.html`, but the business is in Fès. sameAs has only Instagram, Facebook and Tripadvisor. There is no GBP, Wikidata or YouTube.

### Medium
- **geo-04: no prices or `offers`.** The site can't be cited for "how much" queries. The llms.txt note now at least says prices are on request.
- **geo-05: Nov-27 posts are still thin.** `how-many-days-do-you-need-for-a-sahara-desert-tour` has 601 words in main (unchanged), a median paragraph of 47 words and 0 paragraphs of 134-167 words.
- **geo-12 (new, minor): EN post-to-post linking is still sparse.** There are 7 inline post-to-post links across about 28 EN posts, against 23 in IT. That's the opposite of where most search traffic is likely to come from. Effort: S.

### Low
- geo-07: no video, route maps or comparison tables. The untracked owner photos and `IMG_5227.mov` are still unused.
- geo-08: the sitemap has 158 `<loc>` but only 56 `<lastmod>` (posts only). Tour and destination URLs have no lastmod, and TouristTrip has no dateModified.
- geo-11: `/it/llms.txt`, `/llms-full.txt` and RSL `/license.xml` all return 404. Tour and guide entries in llms.txt are title-only, with no descriptions. All optional.

### Info
- Training bots are all allowed (owner policy). This has no effect on search citations.

## Top 5 next changes

| # | Change | Effort |
|---|---|---|
| 1 | Owner-confirmed fact block per tour (km, drive hours, camp nights, camel-trek length, passes, altitude) plus one 134-167-word numeric answer paragraph per guide | M, owner |
| 2 | Named founder and guides on /about, a Person `author` on BlogPosting, plus `foundingDate` and licence number | M, owner |
| 3 | Move the Tripadvisor listing's location to Fès, add the GBP URL to sameAs, create a YouTube channel (strongest brand-mention signal) | S on-site / M off-site |
| 4 | "From" prices plus `offers` on TouristTrip, or at least a price range in the llms.txt notes and the FAQ | S code + owner |
| 5 | Expand the 5 Nov-27 posts to 700-900 words with a comparison table, and add EN post-to-post links to match the IT density | M content / S links |

## Not verified
Reddit, YouTube, LinkedIn and Wikipedia brand mentions. Live ChatGPT, Perplexity and AIO citations. Whether IndexNow accepted the submission. Google Rich Results Test. I did not estimate any of these.

## Structured findings (audit-data.json, "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 65,
  "score_exact": 64.55,
  "baseline_scores": [63, 64],
  "dimensions": {"citability": 60, "structural_readability": 82, "multimodal": 45, "authority_brand": 41, "technical_accessibility": 91},
  "platform_estimates": {"google_aio": 60, "chatgpt_search": 59, "perplexity": 64, "bing_copilot": 60},
  "resolved": [
    {"id": "geo-10", "title": "'Notes for AI assistants' restored in generated llms.txt (prices on request, private tours, /trip)", "files": ["src/app/llms.txt/route.ts"]}
  ],
  "findings": [
    {"id": "geo-01", "severity": "high", "title": "Few quantitative first-hand facts on tours and posts", "files": ["src/data/tours.ts", "src/data/blog.ts"]},
    {"id": "geo-02", "severity": "high", "title": "No named people; BlogPosting author is Organization; no licence/founding date", "files": ["src/app/(main)/about/page.tsx", "src/lib/schema.ts"]},
    {"id": "geo-03", "severity": "high", "title": "Tripadvisor sameAs filed under Casablanca vs Fès address; no GBP/Wikidata/YouTube sameAs", "files": ["src/data/site.ts"]},
    {"id": "geo-04", "severity": "medium", "title": "No prices / offers on TouristTrip", "files": ["src/data/tours.ts"]},
    {"id": "geo-05", "severity": "medium", "title": "Nov-27 posts still thin (how-many-days post: 601 words, 0 optimal-length passages)", "files": ["src/data/blog.ts", "src/data/blog.it.ts"]},
    {"id": "geo-12", "severity": "medium", "title": "EN post-to-post links sparse (7) vs IT (23)", "files": ["src/data/blog.ts"]},
    {"id": "geo-07", "severity": "low", "title": "No video, maps or comparison tables", "files": ["public/images/"]},
    {"id": "geo-08", "severity": "low", "title": "lastmod on 56/158 sitemap URLs only (no tours/destinations)", "files": ["src/app/sitemap.ts"]},
    {"id": "geo-11", "severity": "low", "title": "No /it/llms.txt, /llms-full.txt or RSL license.xml; llms.txt entries title-only", "files": ["src/app/llms.txt/route.ts"]},
    {"id": "geo-09", "severity": "info", "title": "All AI crawlers 200; SSG content; JSON-LD 0 errors on 16 pages; correct html lang; image caching added", "files": ["src/app/robots.ts", "next.config.ts"]}
  ],
  "not_verified": ["Reddit/YouTube/LinkedIn/Wikipedia brand mentions", "Live ChatGPT/Perplexity/AIO citations", "IndexNow submission response", "Google Rich Results Test"]
}
```
