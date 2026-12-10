# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

**Read `AGENTS.md` first, seriously.** This project runs Next.js 16, which has breaking changes vs. training data (App Router conventions, config, typed routes, etc.). Before touching routing, data fetching, metadata, or config, check the matching guide under `node_modules/next/dist/docs/` for the specific API — don't assume older Next.js patterns apply. Notably, page/layout prop types like `LayoutProps<"/">` (see `src/app/layout.tsx`) come from Next's generated typed-route types, not hand-written interfaces.

## Commands

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config via `eslint.config.mjs`, `eslint-config-next` core-web-vitals + typescript rulesets)

- `npm run validate:tours` — data sanity checks over EN + IT tours (duplicate slugs, itinerary day count/numbering, nights vs days, title/route consistency). Errors fail the run; warnings are for human review. Run after editing `tours.ts` / `tours.it.ts`.
- `npm run check:build-output` — **requires a prior `npm run build`**; scans `.next/server/app/**/*.html` for invalid/duplicate JSON-LD, broken internal `[label](/path)` links in the data files, and SEO metadata problems (duplicate titles/descriptions, canonical, single H1, hreflang pairs). Runs `scripts/check-jsonld.mjs`, `check-schema.mjs`, `check-links.mjs`, `check-seo.mjs` in sequence (stops at the first failure).

There is no unit test suite and no separate typecheck script — TypeScript is checked as part of `next build`; the scripts above are the only automated checks.

## Architecture

This is a marketing/booking site for a Morocco desert tour operator, built on Next.js App Router with **no database or CMS** — all content lives in typed TypeScript data files under `src/data/`:

- `src/data/tours.ts` — the `Tour[]` array (every itinerary, day-by-day content, included/excluded lists) plus lookup helpers `getTourBySlug`, `getFeaturedTours`, `getRelatedTours`, `getTourFaqs`, and the derived `departureCities` list. This is the single source of truth for tour content; routes under `src/app/(main)/trip/` read from it and use `generateStaticParams` to pre-render one page per tour slug.
  - `getRelatedTours` is simple: same departure city first, then tours within ±1 day of the same duration. `overlapScore` from `src/lib/related.ts` (a word-overlap heuristic, proper nouns weighted 2x) is used by the trip/blog page files to rank related blog posts/tours at the page level, not inside `getRelatedTours`.
  - `destinations` (also in this file) is *derived* from `departureCities`, not hand-authored: for each city it picks a hero tour, merges in hand-written copy from the local `destinationContent` map (falling back to generic copy for any city not in that map), and counts matching tours. `src/app/(main)/destinations/[slug]/page.tsx` reads from this derived array. Adding a new departure city to a tour automatically creates/updates its destination page; add an entry to `destinationContent` to give that city custom tagline/intro/highlights instead of the generic fallback.
- `src/data/blog.ts` — the `BlogPost[]` array (slug, excerpt, date, body paragraphs). Same static-generation pattern under `src/app/blog/[slug]/`.
- `src/data/site.ts` — global site config: `siteConfig` (name/tagline/url, used as `metadataBase`), `contactInfo`, `navLinks`, `footerLinks`, `socialLinks`, `featureList`, `stats`.

Adding or editing a tour/blog post means editing these arrays directly — there's no admin UI or content pipeline. Images for a tour live at `public/images/tours/<slug>/hero.jpg`, keyed by the `slug` field, so a new tour needs a matching image directory. `public/images/` also contains many untracked raw camera files (`IMG_*.jpeg`, a `.mov`, UUID-named jpegs) that aren't tied to any tour slug — don't commit or reference them as-is; optimize/rename them into the proper `public/images/tours/<slug>/` structure first. Free-text content fields (tour/blog body paragraphs, FAQ answers) support an inline `[label](url)` link syntax rendered by `src/lib/richText.tsx`'s `renderRichText` — internal paths use `next/link`, `http...` URLs open in a new tab.

### Internationalization (English + Italian)

No i18n library or middleware — locales are plain route trees:
- English lives in the `src/app/(main)/` route group (no URL prefix); Italian is a literal `src/app/it/` tree mirroring it page-for-page. Each is its own **root layout** (there is no `src/app/layout.tsx`): `(main)/layout.tsx` and `it/layout.tsx` render `<RootShell lang="en"|"it">` (`src/components/RootShell.tsx`: `<html lang>`, fonts, site-wide JSON-LD, analytics) plus the shared chrome (`Header`, `Footer`, `WhatsAppButton`, `ScrollToTopButton`). Shared pieces: `src/lib/fonts.ts`, `src/lib/rootMetadata.ts` (`metadataBase`, title template, OG defaults). 404s: `(main)/not-found.tsx` / `it/not-found.tsx` handle `notFound()`; `src/app/global-not-found.tsx` (needs `experimental.globalNotFound` in `next.config.ts`) handles URLs matching no route, always in English. `error.tsx` is likewise per locale. Switching EN↔IT is a full page load (different root layouts).
- **Do not use `headers()`, cookies, or middleware for locale detection** — that forced every route dynamic and broke static generation of all pages. `<html lang>` is instead set statically by the per-locale root layout.
- Italian content lives in sibling data files `tours.it.ts`, `blog.it.ts`, `site.it.ts`, with `*It`-suffixed helpers (e.g. `getTourBySlugIt`). **Slugs and `departureCity` values must stay byte-identical to the English source** — they drive routing, and `sitemap.ts` emits `hreflang` alternates assuming `/it/<same path>`.
- Shared chrome strings live in `uiText` (keyed `en`/`it`) in `src/data/i18n.ts`; `localizeHref(href, lang)` prefixes internal links with `/it`.
- Adding a tour/blog post/UI string means updating both the English and Italian files. The `it/` page files are separate copies, not parameterized, so structural changes to an English page usually need mirroring in its `it/` counterpart.

Routes of note:
- `src/app/(main)/trip/page.tsx` (server) renders static copy and delegates filtering to `src/components/TripExplorer.tsx` (`"use client"`, shared by both locales), which does in-memory search/city/duration filtering over the full `tours` array passed down as props — no server-side filtering or pagination.
- `src/app/(main)/trip/[slug]/page.tsx`, `.../blog/[slug]/page.tsx`, and `.../destinations/[slug]/page.tsx` are statically generated per-item pages (`generateStaticParams` + `generateMetadata`), calling `notFound()` for unknown slugs.
- `src/app/sitemap.ts` and `src/app/robots.ts` generate `sitemap.xml`/`robots.txt` from the same `tours`/`blogPosts`/`siteConfig` data — new tour/blog entries are automatically included.
- `ContactForm.tsx`/`InquiryForm.tsx` (and the Italian `ContactFormIt.tsx`/`InquiryFormIt.tsx`) submit directly from the browser to FormSubmit's AJAX endpoint (`https://formsubmit.co/ajax/<email>`, email from `contactInfo.email`) — there's no backend API route for these. This was deliberate: FormSubmit's AJAX endpoint rejects requests proxied through Vercel's serverless functions (works fine from a real browser, fails server-to-server from Vercel's IPs), so delivery must happen client-side. FormSubmit also requires a one-time manual "Activate Form" click (link emailed to the destination address) before the first real submission will deliver.
- Structured data: `src/lib/schema.ts` builds JSON-LD objects (`organizationSchema`, `breadcrumbSchema`, `faqSchema`; page files also inline one-off schemas like `TouristDestination`/`TouristTrip`), rendered via the `src/components/JsonLd.tsx` `<script>` wrapper. Only feed it trusted, statically-typed site data — never user input — since it injects via `dangerouslySetInnerHTML`.

Redirects and audit docs:
- `next.config.ts` `redirects()` holds permanent redirects for legacy WordPress-era URLs (old blog slugs, `/trip-types/*`, `/activities/*`, `/destination/*`, `/terms-and-conditions`, etc.) so Search Console 404s resolve. When removing or renaming a route or slug, add a redirect here rather than leaving a 404.
- `audit/` holds the numbered SEO/CWV/accessibility audit reports and `14-implementation-log.md` (changes made, owner approvals, deploy/rollback notes). Check it before re-litigating a past SEO or content decision, and log significant changes there.

Styling: Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`). The custom palette (`sand-*`, `terracotta-*`, `night-*`) and font variables (`--font-body`, `--font-display`, mapped from the Geist-replacement fonts loaded in `src/app/layout.tsx` via `next/font/google`) are defined in `src/app/globals.css` using `@theme inline`. Use these existing tokens rather than introducing new ad hoc colors.

Path alias: `@/*` maps to `src/*` (see `tsconfig.json`).
