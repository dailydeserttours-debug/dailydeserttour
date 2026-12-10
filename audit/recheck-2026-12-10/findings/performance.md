# Performance + Images re-check - dailydeserttours.com (2026-12-10)

PSI retry: 6 requests (home, /trip/8-days-tour-from-fes, /it x mobile/desktop) all HTTP 429 daily quota again. Blog page not attempted separately (same quota). No lab/field CWV numbers. Static analysis + live curl only. [M]=measured, [E]=estimate.

## Scores
- Performance: 82/100 [E] (baseline 80 [E])
- Images: 71/100 [E] (baseline 68 [E])

## Verified changes
- Home hero: fetchPriority=high, quality 80, preload link in live HTML, sizes=100vw [M]. hero-1 /_next/image w=828 q=80 AVIF = 14,391 B [M].
- Tour hero quality=80 (page.tsx:122), preload present on live /trip/8-days-tour-from-fes [M].
- minimumCacheTTL 2592000 (30d) in .next/images-manifest.json and next.config.ts; qualities [75,80,90] [M].
- Two root layouts: /it serves <html lang="it"> without script [M]. Fonts: 3 woff2 preloads on home [M].
- CSP enforcing on live (img-src 'self' data: blob:; no violations for images, fonts self-hosted) [M].
- /_next/static: Cache-Control public,max-age=31536000,immutable, br-encoded [M].

## NOT as claimed
- Logo is STILL preloaded: live home and fresh .next/server/app/index.html both contain `<link rel=preload as=image>` for logo.png with 15-width srcset, emitted BEFORE the hero preload (2 image preloads on home). `loading="eager"` alone does not remove it in this Next version. Fix: drop eager (default lazy is wrong for header too) -> use `unoptimized` small SVG/webp, or pass `loading="eager"` removed plus accept auto preload=false; simplest is a ~560px SVG/WebP logo. Logo 1600x206 PNG source is 30,028 B; served 640w AVIF 9,267 B [M] for a ~250px display (still ~4x too wide; fallback src is w=3840).

## Measured numbers
- TTFB (single curl, EU): home HTML 149,170 B, Vercel HIT; /trip/8-days-tour-from-fes 130,336 B ttfb 0.24 s; /it 151,061 B ttfb 0.26 s; blog post 106,216 B ttfb 0.85 s (one sample, likely cold) [M].
- Home: 11 script tags [M]; prior build measure 625 KB raw / 195 KB gz JS [M, earlier audit].
- Tour hero 4-days-tour-from-fes-to-marrakech w=640 q=75 WebP = 37,222 B [M].

## Caching headers (live)
- /_next/image: `Cache-Control: public, max-age=0, must-revalidate`, X-Vercel-Cache HIT with Age (second request) [M]. The 30-day TTL governs Vercel's edge/optimizer cache, NOT the browser: repeat visitors still revalidate every image (conditional request). minimumCacheTTL therefore helps origin/transform quota, not browser repeat views.
- /images/* (public/, unhashed): `public, max-age=0, must-revalidate` [M]. Still no long-cache headers; headers() in next.config.ts has only a /:path* rule (security headers), none for /images.
- HTML: max-age=0, must-revalidate, Vercel HIT [M].

## Remaining issues (priority)
1. Logo preload competes with LCP hero; 1600px PNG for 250px slot (M).
2. Browser cache for images is max-age=0: add headers() Cache-Control public, max-age=2592000, stale-while-revalidate for /images/:path*; /_next/image browser caching is controlled by Vercel (cannot override via minimumCacheTTL).
3. Home JS ~195 KB gz (unprofiled).
4. Unchanged by design/scope: 600-700px tour hero sources stretched to 100vw (soft on desktop/retina), hero-3.jpg 817,687 B (M), hero-2 212 KB, contact-hero 369 KB; alt="" on cards/tour heroes (image-search value lost); 7 tours share identical hero bytes (117,539 B) per prior audit.
5. Fraunces/Inter weights+italics: 3 preloaded fonts ~130 KB.
6. Ken Burns animation on LCP image (minor, mobile compositing).

## Scoring rationale
Performance +2: hero LCP priority/quality and lang fix are real but small; logo preload not fixed, no field data, JS unchanged. Images +3: q80 and cache TTL help server side; sources, alt, and browser cache untouched, so capped at low 70s.
