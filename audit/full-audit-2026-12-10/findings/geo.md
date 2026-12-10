# GEO / AI Search Readiness - dailydeserttours.com (2026-12-10)

Status: COMPLETE. Method: live curl fetches (OAI-SearchBot and other bot UAs), HTML parse of 8 sample pages (home, about, 2 EN tours, 1 IT tour, 2 blog posts, 1 destination), sitemap.xml, robots.txt, llms.txt, plus repo reads (`src/app/robots.ts`, `src/lib/schema.ts`, `src/data/site.ts`, `src/data/blog.ts`, blog page templates). No project files modified. claude-seo runtime not installed, so DataForSEO / ChatGPT-scraper checks were not run.

## Score: 63 / 100

| Dimension | Weight | Score | Weighted |
|---|---|---|---|
| Citability | 25% | 60 | 15.0 |
| Structural readability | 20% | 80 | 16.0 |
| Multi-modal content | 15% | 45 | 6.8 |
| Authority & brand signals | 20% | 40 | 8.0 |
| Technical accessibility | 20% | 85 | 17.0 |
| **Total** | | | **~63** |

Platform estimates (judgement, not measured): Google AI Overviews 60, ChatGPT Search 58, Perplexity 62, Bing Copilot 58. Main limits on all four are the weak off-site entity footprint and few hard facts (prices, distances, drive times) that answer engines like to quote.

## AI crawler access

`robots.txt` (from `src/app/robots.ts`): `User-Agent: * / Allow: /` + sitemap. No bot-specific rules. Live test: every UA tried returned HTTP 200 (GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot, CCBot, Google-Extended, Bingbot, OAI-SearchBot). No `X-Robots-Tag` header seen.

| Crawler | What it controls | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed |
| Claude-SearchBot | Claude search citations | Allowed |
| PerplexityBot | Perplexity index | Allowed |
| Googlebot | Google Search + AI Overviews | Allowed |
| Bingbot | Bing / Copilot | Allowed |
| GPTBot | OpenAI training only | Allowed |
| ClaudeBot | Anthropic training only | Allowed |
| Google-Extended | Gemini/Vertex training + grounding only (not AIO) | Allowed |
| Applebot-Extended | Apple Intelligence training only | Allowed (wildcard) |
| CCBot, cohere-ai | Training only | Allowed (wildcard) |

Verdict: nothing blocks search. Allowing the training bots is a business choice. Blocking them would not change AI search citations. Per `audit/07-geo-aeo-schema.md` a policy change needs owner approval.

## llms.txt / RSL

- `/llms.txt` is **present** (static file `public/llms.txt`, 5.5 KB, valid shape: H1, blockquote summary, H2 link lists, "Notes for AI assistants"). `/llms-full.txt` 404, `/it/llms.txt` 404, `/license.xml` (RSL 1.0) 404.
- **It is out of date** because it is maintained by hand:
  - It lists only 9 of the 38 EN tours in the sitemap.
  - It leaves out the 5-6 newest blog posts (e.g. `planning-a-morocco-desert-tour-in-2027`, `how-many-days-do-you-need-for-a-sahara-desert-tour`, `from-casablanca-to-the-sahara-itinerary-options`, `what-to-pack-for-a-sahara-desert-camp-night`, `imperial-cities-of-morocco-rabat-meknes-fes-itinerary`).
  - The summary names 6 departure cities and leaves out Errachidia. `homeFaqs` in `src/data/site.ts` names 7.
- Google ignores llms.txt, so this has little impact. It is still a cheap fix.

## Rendering / technical

- All sampled pages are server-rendered static HTML (Next.js SSG, `X-Vercel-Cache: HIT`). Full day-by-day itineraries, FAQs and blog bodies are in the raw HTML with no JS needed. This is good.
- `sitemap.xml` has 158 URLs with hreflang. Blog `lastmod` values come from post dates. Tour and destination URLs have no lastmod (comment in `src/app/sitemap.ts:35`).
- JSON-LD on every page: TravelAgency + WebSite site-wide. TouristTrip (with an itinerary ItemList) on tours. BlogPosting (datePublished/dateModified) on posts. TouristDestination on destination pages. AboutPage, BreadcrumbList and FAQPage where relevant. The earlier validator run (audit/07) found 0 errors.

## Citability (passage level)

Strengths:
- Blog sections use question H2s ("What Is Erg Chebbi Like?", "Is Five Days Worth It?"), and each answers in its first sentence. This is deliberate (comment in `src/data/blog.ts:35-38`).
- Every tour has an Overview, a Highlights list, numbered day-by-day H3s, Included/Excluded lists, and a 5-question FAQ that carries FAQPage schema.
- The home, trip, destination, about, contact and blog index pages also have visible FAQs.

Weaknesses:
1. **Passages are short.** In the sampled pages, 0 paragraphs fall in the 134-167 word citation range. Most are 20-60 words. Tour day descriptions run about 25-60 words.
2. **Few hard facts.** Most of the 28 blog posts have 0 quantitative facts: no km, drive hours, temperatures, prices or altitudes. A script count found numbers mainly in the tipping, Todra and Erg Chebbi-vs-Chigaga posts. Answer engines prefer to quote things like "Marrakech to Merzouga is about 560 km / 9-10 hours of driving". The site does not state facts like this.
3. **No price information anywhere** ("prices on request", per llms.txt). For "how much does a 3-day Sahara tour from Marrakech cost" queries, the site cannot be cited, so competitors and OTAs are cited instead. This was an earlier deliberate decision not to invent prices. Only the owner can supply "from" prices.
4. **The 5 posts added on 2026-11-27 are thin.** For example, `how-many-days-do-you-need-for-a-sahara-desert-tour` has about 370 words: 4 sections of 1 short paragraph each, and FAQ answers of about 15 words. Older posts run about 550-750 words.
5. **The home page is mostly marketing fragments.** 31 of its 37 paragraphs are under 25 words. This is fine for a home page, but it is not a citation source.

## Authority / entity signals

- Organization: `TravelAgency` with @id, logo (200), full PostalAddress (Fès), phone, email, opening hours, and sameAs (Instagram, Facebook, Tripadvisor). NAP is the same in site.ts, schema and the contact page.
- **NAP / entity conflict:** the Tripadvisor listing in sameAs is filed under **Casablanca** (`...-Casablanca_Casablanca_Settat.html`), but the business address is **Fès**. Search engines use sameAs to merge entities, so this mismatch weakens the connection.
- The **Google Business Profile** is excluded from sameAs because only a `share.google` short link exists. The canonical Maps/GBP URL (`https://www.google.com/maps?cid=...`) should be added once the owner supplies it.
- **No named people anywhere.** The About page says "founded by our father" and lists Guiding, Logistics and Hospitality roles, but gives no names, photos, founding year, licence number or languages spoken. BlogPosting `author` is the Organization (`src/app/(main)/blog/[slug]/page.tsx:87`). Nothing on the site shows the experience behind the content (E-E-A-T).
- **"+1000 Happy Clients"** (`stats` in `src/data/site.ts:92`) has no source and no on-site reviews. There is no review or aggregateRating markup, which is correct since no verified reviews are on the site.
- **Freshness:** blog posts show a visible date, an "Updated" `<time>` when one exists, and matching dateModified. Tour pages have no dates.
- **Off-site brand presence (only partly checked):** Wikipedia search for "Daily Desert Tours" returned 0 hits, and Wikidata has no entity. I could **not** check Reddit, YouTube or LinkedIn mentions or live ChatGPT/Perplexity citations (no DataForSEO tools, and those platforms cannot be reliably checked by fetch). I have not guessed these numbers. Memory notes say Search Console shows about 19 indexed pages and 1 click per week, which points to a low overall footprint.

## Multi-modal

- Every tour and post has a hero image with descriptive alt text. There is no video, no route map, and no comparison table (e.g. tour-length or Erg Chebbi vs Chigaga tables).
- The repo has many new owner photos and `public/images/IMG_5227.mov`, all untracked and unused. Real trip photos and video would back up first-hand experience claims. YouTube is the strongest known correlate of AI citations.

## Prioritized recommendations

| # | Severity | Change | Files | Effort |
|---|---|---|---|---|
| 1 | High | Add first-hand, numeric "fact blocks". On each tour: total km, longest drive (h), nights in camp, camel-trek length, altitude passes (Tizi n'Tichka 2,260 m), best months. On blog guides: a 134-167 word answer paragraph with numbers. Add an optional `facts` field to `Tour` and render it as a `<dl>`. Owner must confirm the figures. | `src/data/tours.ts`, `tours.it.ts`, `src/app/(main)/trip/[slug]/page.tsx`, `src/app/it/trip/[slug]/page.tsx`, `src/data/blog.ts` | M (2-3 days with owner input) |
| 2 | High | Entity and E-E-A-T: name the founder and siblings on /about with photos, founding year, Moroccan tourism licence no. (if any) and languages. Add `founder`/`employee` Person and `foundingDate` to `organizationSchema()`. Make blog `author` a named Person (with `knowsAbout`, linked to /about#name). Only use details the owner provides. | `src/app/(main)/about/page.tsx`, `src/app/it/about/page.tsx`, `src/lib/schema.ts`, blog `[slug]/page.tsx` (both locales), `src/data/blog.ts` (add `author`) | M |
| 3 | High | Fix entity consistency: ask the owner to correct the Tripadvisor listing location to Fès (or confirm why it is Casablanca). Add the canonical Google Maps/GBP URL to sameAs. Create a Wikidata item (business-notability rules apply) and a YouTube channel, and add both to sameAs. | `src/data/site.ts` `socialLinks`; off-site work | S on-site / M off-site |
| 4 | Medium | Publish indicative "from" prices per tour (per person, by group size, season). Then add `offers` to TouristTrip. This needs owner approval and must not be invented. | `src/data/tours.ts`, tour page templates, `public/llms.txt` notes | S code + owner input |
| 5 | Medium | Expand the 5 thin Nov-27 posts to about 700-900 words. Add a comparison table (3 vs 4 vs 5 days: nights, km, hours driving, camp nights) and 40-60-word FAQ answers. | `src/data/blog.ts`, `src/data/blog.it.ts` | M |
| 6 | Low | Generate llms.txt from data (route handler `src/app/llms.txt/route.ts` reading `tours`/`blogPosts`/`departureCities`) so it lists all 38 tours, all posts and all 7 cities. Optionally add `/it/llms.txt`. Remove `public/llms.txt` when switching. | `public/llms.txt` -> `src/app/llms.txt/route.ts` | S |
| 7 | Low | Multi-modal: embed the owner's real trip photos and video (e.g. IMG_5227.mov, hosted on YouTube with a VideoObject) on relevant tour and camp pages. Add a simple static route map image per tour. | `public/images/`, tour/blog pages | M |
| 8 | Low | Add tour `dateModified`/lastmod (an `updated` field on Tour) so freshness reaches the sitemap and TouristTrip. | `src/data/tours.ts`, `src/app/sitemap.ts` | S |
| 9 | Info | robots.txt needs no change for AI search visibility. If the owner wants to opt out of training, add disallow groups for GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot and cohere-ai only. Keep OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot and Bingbot allowed. | `src/app/robots.ts` | S (owner decision) |

## Structured findings (for audit-data.json, category "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 63,
  "dimensions": {"citability": 60, "structural_readability": 80, "multimodal": 45, "authority_brand": 40, "technical_accessibility": 85},
  "findings": [
    {"id": "geo-01", "severity": "high", "title": "Few quantitative, first-hand facts (distances, drive times, prices) in tours and most blog posts", "files": ["src/data/tours.ts", "src/data/blog.ts"]},
    {"id": "geo-02", "severity": "high", "title": "No named people / Person authors; BlogPosting author is the Organization; About page lacks names, founding year, licence", "files": ["src/app/(main)/about/page.tsx", "src/lib/schema.ts", "src/app/(main)/blog/[slug]/page.tsx"]},
    {"id": "geo-03", "severity": "high", "title": "Tripadvisor sameAs listing located in Casablanca vs Fès business address; no GBP/Wikidata/YouTube in sameAs", "files": ["src/data/site.ts"]},
    {"id": "geo-04", "severity": "medium", "title": "No prices or offers; site cannot be cited for cost queries", "files": ["src/data/tours.ts"]},
    {"id": "geo-05", "severity": "medium", "title": "Five 2026-11-27 blog posts are thin (~370 words)", "files": ["src/data/blog.ts", "src/data/blog.it.ts"]},
    {"id": "geo-06", "severity": "low", "title": "llms.txt is hand-maintained and stale: 9/38 tours, missing newest posts, omits Errachidia", "files": ["public/llms.txt"]},
    {"id": "geo-07", "severity": "low", "title": "No video, maps or comparison tables; owner photos/video unused", "files": ["public/images/"]},
    {"id": "geo-08", "severity": "low", "title": "Tour pages have no modified date / sitemap lastmod", "files": ["src/app/sitemap.ts"]},
    {"id": "geo-09", "severity": "info", "title": "All AI crawlers (search and training) allowed; SSR content fully accessible", "files": ["src/app/robots.ts"]}
  ],
  "not_verified": ["Reddit/YouTube/LinkedIn brand mentions", "Live ChatGPT/Perplexity/AIO citations", "Google Rich Results Test"]
}
```
