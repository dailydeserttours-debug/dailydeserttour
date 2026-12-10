# Sitemap + architecture re-check (2026-12-10)

Method: curl of sitemap.xml and all 158 URLs (batches of 5, 1s gap), HTML parsed for canonical, robots, html lang, H1, hreflang, anchors. No redirects followed (so any 3xx would show as non-200).

## Pass/fail
- Sitemap XML valid, 158 URLs, 200: PASS
- All 158 URLs return 200, no 3xx: PASS
- Canonical equals sitemap URL (158/158; home canonical = apex path-less form): PASS
- No noindex on any sitemap URL: PASS
- html lang correct (EN pages "en", /it/* pages "it"): PASS (no layout-split regression)
- Single H1 on every page: PASS
- hreflang: every page has en / it / x-default in sitemap AND in rendered HTML, identical sets, fully reciprocal, all targets in sitemap: PASS
- Footer fix: PASS with caveat. EN and IT footers now link /privacy and /terms (200). /it/privacy and /it/terms still 404, but no longer linked.
- Header/footer/nav intact on both locales, language switcher present (IT post -> EN equivalent): PASS
- Orphans: none. Min total inbound 2. Internal links to non-sitemap URLs: only /privacy and /terms (200, noindex,follow, canonical self; intentionally excluded from sitemap).
- Crawl depth: 22 at depth 1, 78 at depth 2, 57 at depth 3, home 0. Max 3 (unchanged).
- Sitemap hygiene: priority/changefreq still emitted on every URL (Info); lastmod on 56 URLs only (blog posts) (Low, unchanged).

## Improvements vs baseline
- Footer 404 links (Medium) resolved.
- EN blog inbound improved: all EN posts except unique-cultural-experiences now have >=3 total inbound (best-time 3, explore-the-best 3, packing-list 3, solo-female 3, how-many-days 4, money-tipping 4, cuisine 4, safety 4).
- 404 handling: unknown URLs (EN and /it) return real 404 with noindex.

## Regressions
- None functional. Minor: global-not-found renders lang="en" with English "Page not found" title even for /it/* 404s (cosmetic, noindex).

## Remaining issues
Medium
- Italian blog contextual links were not mirrored. IT blog posts with 0 inbound links from other IT posts/trips (only IT blog index + EN language-switcher): 15-things-to-do-in-marrakech-and-around, best-time-to-visit-morocco, explore-the-best-of-morocco-top-tours-for-every-type-of-traveler, from-casablanca-to-the-sahara-itinerary-options, moroccan-cuisine-dishes-to-try, sahara-desert-safety-heat-sun-tips, unique-cultural-experiences-in-morocco. Total inbound still 2 each (unchanged from baseline). 3 more have 1: ouarzazate, solo-female, what-to-pack. Fix: mirror the link edits/related-post scoring in blog.it.ts. Note both data files each have 75 [..](/path) links, so check IT link targets/coverage rather than count.
- EN unique-cultural-experiences-in-morocco has 0 inbound from other posts/trips (total inbound 2: blog index + IT twin switcher). Unchanged from baseline; the "12 posts" fix did not reach it.
Low
- Italian footer legal links point to English-only /privacy and /terms (noindex). Add /it/privacy and /it/terms when owner legal drafts approved (audit/19).
- EN posts with 1 content-page inbound (best-time, explore-the-best, how-many-days, packing-list, solo-female).
- lastmod only on blog posts; tours/destinations/static pages lack it.
- 404 page lang always "en".
Info
- priority/changefreq are ignored by Google; can drop.
