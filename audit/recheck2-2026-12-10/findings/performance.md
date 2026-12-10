# Performance + Images third pass - dailydeserttours.com (2026-12-10)
[M]=measured live (curl), [E]=estimate. Repo read-only; no build.

## PageSpeed Insights
6 requests (home, /trip/8-days-tour-from-fes, /it x mobile/desktop) -> all HTTP 429 again [M]. No lab or CrUX numbers. Scores below are estimates.

## Scores (estimates, evidence-based)
- Performance: 83/100 [E] (prev 82 [E])
- Images: 74/100 [E] (prev 71 [E])

## Verified change (commit dab2909)
- /images/* static: Cache-Control public, max-age=2592000, stale-while-revalidate=86400 [M] (hero-3.jpg, logo.png, tour hero.jpg all confirmed).
- /_next/image responses: same header public, max-age=2592000, stale-while-revalidate=86400 [M] (was max-age=0, must-revalidate in prior pass). Verified for hero-1 w=828/1920, logo w=640, tour hero w=1920; both HIT and MISS responses carry it.
- Repeat visitors now skip revalidation for images for 30 days (browser-side win; the main gain of this pass).
- HTML still public, max-age=0, must-revalidate, Vercel HIT (correct for HTML). /favicon.ico still max-age=0 (minor).

## Measured numbers [M]
- HTML: home 149,170 B; /trip/8-days-tour-from-fes 130,336 B; /it 151,061 B. TTFB single samples: home 0.33 s, trip 0.58 s, /it 0.19 s (one-off, network noisy; not p75).
- Home hero-1 AVIF: w=828 q80 14,391 B; w=1920 45,869 B. Tour hero (8-days-from-fes) w=1920 q80 AVIF 43,298 B; w=640 q75 30,650 B.
- Logo: source PNG 1600x206 30,028 B; served w=640 AVIF 9,267 B.
- hero-3.jpg 817,687 B source (unchanged; only fetched via optimizer if used).
- Home: 11 script tags; 3 font preloads; image preloads: logo then hero-1 (fetchPriority=high) [M].

## Remaining issues
1. Logo preload still emitted before the hero preload (React auto-hint, accepted by owner). Cost: ~9 KB AVIF, small contention on mobile; low impact now but it is the only extra image in the LCP critical path. Its srcset still offers 15 widths up to 3840 for a ~250px slot.
2. Tour hero sources 600-700px stretched to 100vw: soft on desktop/retina; a 1920 AVIF is only ~43 KB because upscaled. Quality, not speed, issue (unchanged).
3. alt="" on all card images (tour/blog/home cards) - image-search value lost (unchanged). 7 tours share identical hero bytes per prior audit.
4. hero-3.jpg 817 KB, hero-2 ~212 KB, contact-hero ~369 KB oversized sources (unchanged).
5. Home JS ~195 KB gz (earlier measure), unprofiled; no INP data.
6. Ken Burns animation on LCP image (minor).
7. Optimizer cache MISS on first request of uncommon widths (e.g. w=1920) means cold transforms for first visitors; acceptable.

## Scoring rationale
Performance +1: browser caching of images for repeat visits is real, but no lab/field data, logo preload and JS unchanged. Images +3: long-lived browser cache for both /images and /_next/image is a genuine fix; alt text, source resolution, and oversized sources untouched, so held in mid 70s. No inflation: ceiling limited by unmeasured CWV.
