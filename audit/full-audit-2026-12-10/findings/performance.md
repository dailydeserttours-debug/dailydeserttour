# Performance and Images audit - dailydeserttours.com (2026-12-10)

Method: PSI API (unauthenticated) returned HTTP 429 "Queries per day" quota exceeded for all 6 requests (home, /trip/8-days-tour-from-fes, /it x mobile/desktop). No lab or field CWV numbers exist for this audit. Everything below is MEASURED from the local production build (.next/) and tracked files in public/, or labelled ESTIMATE. Untracked raw photos in public/images ignored. Re-run PSI with an API key or in the browser to get real LCP/INP/CLS.

## Scores
- Performance: 80/100 (ESTIMATE, static analysis only; no lab/field data)
- Images: 68/100 (ESTIMATE)

## Measured: payloads
| Item | Raw | Gzip (gzip -9) |
|---|---|---|
| Home HTML | 171,398 B | 23,408 B |
| Tour page HTML (8-days-tour-from-fes) | 152,437 B | 20,865 B |
| /it HTML | 161,085 B | 23,782 B |
| Home: 11 script chunks referenced | 625,293 B | 195,156 B |
| Global CSS (1 file, render-blocking) | 50,218 B | 8,576 B |
| All .next/static | 1.5 MB | - |
| Fonts preloaded on home (3 woff2) | 48.3 + 45.5 + 36.5 = ~130 KB | - |
| Total tracked public/ | 5.84 MB (50 files) | - |

- Server-rendered/static HTML for all pages (good TTFB on Vercel CDN, ESTIMATE <200ms edge).
- Home JS 195 KB gz is the main concern: 625 KB raw parsed on mobile. Largest chunks: 229 KB, 164 KB, 136 KB, 123 KB, 113 KB raw. Likely React/Next runtime + lucide-react + client components (HeroSlideshow, TripExplorer, Header). Cause not profiled (ESTIMATE: ~110 KB gz is framework baseline). Run `ANALYZE` / next experimental bundle analyzer to confirm.
- 3rd party: only @vercel/analytics and @vercel/speed-insights (injected at runtime from /_vercel/, same-origin, small). No GA/GTM/Facebook pixel/embeds in HTML. External domains in home HTML are only outbound links (tripadvisor, facebook, instagram, wa.me). Good.

## Measured: LCP handling (home)
- Hero slide 0 uses next/image fill with `preload` (priority), sizes="100vw", quality 90; HTML contains `<link rel=preload as=image imagesrcset>` for hero-1.jpg. Good. Slides 2/3 only load after window `load`. Good.
- hero-1.jpg source: 1600x1080, 160,854 B. Served via /_next/image avif/webp (formats configured). Quality 90 is high; 75 would cut AVIF/WebP bytes (ESTIMATE ~25-35%), small visual loss under overlay (45% dark overlay).
- Ken Burns animation (`kenburns 9s`) on the LCP image: transform animation, not a CLS issue, but animating a full-viewport image continuously costs compositing on low-end phones (ESTIMATE minor).
- Logo is also `preload`ed (header) and emitted a 15-width srcset preload: logo.png is 1600x206 PNG source (measured) rendered at ~h-8/h-9 (about 250x32 CSS px). The preload competes with the hero for bandwidth. Recommend removing `preload` on the logo (or ship a small ~560px-wide SVG/WebP) - ESTIMATE saves one early request, LCP effect small.
- Min-height 680px / 88svh hero on a bg-night-900 background: no layout shift expected (ESTIMATE CLS ~0).

## Measured: LCP on tour page
- Tour hero `<Image fill preload quality=90 sizes=100vw>` with `opacity-60`. Correct priority handling. BUT source heroes are tiny: 700px wide for ~37 of 46 tours (measured counts: 700x515 x6, 700x467 x6, 600x400 x3 etc.; only 4 are >=990 wide). A 700px (or 600px) image stretched to 100vw (1280-1920 CSS px, 2x DPR) is upscaled and soft - an image-quality issue, not a byte issue. 8-days-tour-from-fes/hero.jpg is 700x490, 110,618 B. LCP bytes are small (good for LCP), quality is poor on desktop.
- quality=90 on 700px images is wasteful; next/image will not upscale, so it serves the 750w variant at q90.

## Font loading (measured)
- next/font/google (self-hosted, no external request), Inter (variable) and Fraunces with weights 500/600/700 x normal+italic -> 18 Fraunces @font-face rules (unicode-range subsets), 7 Inter. Next adds 3 preload links (~130 KB). `font-display: swap` is next/font default; size-adjust fallbacks ("Fraunces Fallback", "Inter Fallback") present, so CLS from fonts should be low. 
- Recommendation: Fraunces is a variable font; omit `weight` (use `axes`/variable) or trim to the weights/italic actually used; drop italic if only used for a small span (home hero headline uses italic). ESTIMATE saves 40-80 KB on pages that load italic faces.

## Measured: other
- Single 50 KB CSS (8.6 KB gz) - fine.
- next.config.ts: images.formats avif+webp (good), qualities [75,90]. No custom Cache-Control in headers() for /images (Vercel serves public/ assets with `max-age=0, must-revalidate` by default - ESTIMATE; verify with curl -I). /_next/image minimumCacheTTL is the default. Consider long-cache headers for /images/* (filenames are not hashed, so use e.g. 30 days + stale-while-revalidate).
- Inline script in <head> for html lang: tiny, non-blocking cost.
- No CLS risks found in code: images use fill inside aspect-ratio containers; logo has width/height.
- INP (ESTIMATE): low risk. Main interactive client components are HeroSlideshow (setInterval 7.5s, light state) and TripExplorer (in-memory filter of 46 tours). Tour page HTML is ~150 KB; DOM size not measured.

## Images section

### Inventory (tracked, measured)
- 46 tour heroes (jpg), 3 blog images (jpg), 3 hero (jpg), about-hero, contact-hero (jpg), logo.png. All JPEG/PNG sources; no AVIF/WebP in repo, but next/image converts at request time (avif/webp), so delivered formats are modern. 
- Heaviest sources: hero/hero-3.jpg 817,687 B (1600x2133 portrait; used as a blog image and in site.it.ts), contact-hero.jpg 369,083 B, 3-day-desert-tour-from-errachidia-to-fes hero 297,435 B, blog 15-things... 287,429 B, hero-2 212,338 B, blog explore-the-best... 200,773 B (1000x667), about-hero 178,950 B.
- Source bytes are not delivered bytes (next/image resizes), so impact is mainly first-request CPU on the optimizer (cold cache) and the Vercel image-optimization quota. Recommend recompressing hero-3 (portrait 2133px tall, 817 KB) to ~1200px q80 (ESTIMATE ~200 KB).
- 7 tour heroes share identical byte size 117,539 B (8-days-tour-from-marrakech, 5-days-morocco..., 5-days-kasbahs..., 4-days-desert..., 3-days-private..., 10-days-grand-tour-from-marrakech) = the same photo reused on 6 tours: duplicate imagery, not a perf issue, a content/uniqueness one.

### Alt text (measured in built HTML + source)
- Tour page hero `<Image alt="">` (trip/[slug]/page.tsx:116, same in it/). Treated as decorative; the hero is the page's primary image, a descriptive alt (e.g. "{tour.title} - Sahara desert route") is better for image search and accessibility. Because of opacity-60 + overlay + H1 on top it is arguably decorative, but the image-SEO value is lost.
- TourCard, BlogCard, related-tour cards, destination cards, home cards: all `alt=""`. These cards are links whose adjacent text is the title, so empty alt is acceptable for a11y (avoids duplicate announcement) but there is no image-search value. Blog post hero alt="" (blog/[slug]/page.tsx:116).
- Good: logo alt="Daily Desert Tours"; home hero slides have descriptive alt (e.g. "A Berber guide leading two camels across the Erg Chebbi dunes at golden hour"); about hero alt="Morocco landscape" (generic, improve).
- Tour page built HTML contains alt="" on hero + related cards; home has 13 alt="" of 15 <img>.

### sizes / srcset (measured)
- Cards: sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" on tour/blog cards. Home card grid sizes "(min-width:1024px) 22vw, 30vw, 45vw" (4-col grid) matches. Appropriate. Cards use lazy loading (default) - correct.
- Hero: sizes="100vw", preload. Correct.
- Header logo: sizes "(min-width:640px) 280px,250px" vs rendered ~250x32; since next/image picks from a 15-entry srcset including 3840w for a 1600px source, ok but the source is oversized (1600x206 PNG, palette) for a ~36px-high render; the optimizer serves ~512-750w variants (ESTIMATE ~5-15 KB). 

### Image recommendations (priority)
1. High: replace upscaled 600-700px tour heroes with >=1600px sources for at least the featured/top tours (SEO + visual quality on desktop); quality drops are not perf wins here, fidelity is the problem.
2. High: add meaningful alt to tour hero and blog hero images (EN+IT; also keep IT alt in Italian).
3. Medium: recompress hero-3.jpg, contact-hero.jpg, errachidia-to-fes hero, blog images (target <=200 KB sources).
4. Medium: lower quality 90 -> 80 on heroes (keep 90 only if desired) to shrink LCP bytes; qualities array already includes 75 only, add 80.
5. Low: remove `preload` from the logo; use SVG logo.
6. Low: set long Cache-Control on /images/*.

## Prioritized performance recommendations
1. Get real data: run PSI with API key (or CrUX via crux_history) for / , /trip/8-days-tour-from-fes, one blog, /it; compare field LCP/INP/CLS at p75.
2. Trim home JS (195 KB gz): analyze bundle, dynamic-import below-the-fold client components, check lucide-react imports are per-icon (they are tree-shaken in v0.4+ typically), keep TripExplorer off the home page.
3. Reduce font payload: variable Fraunces without per-weight/italic duplicates; keep 2 preloads max.
4. Drop logo preload; lower hero image quality.
5. Cache headers for /images/*.
