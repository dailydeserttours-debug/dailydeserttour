# Testing (actually run)
- eslint: pass. next build: pass. check:build-output: 144 files, 0 issues. validate:tours: 0 errors, 1 warning (Agadir).
- Manual: prod server, /nope-xyz and /trip/does-not-exist -> 404 with custom page; /terms-and-conditions -> 308 /terms.
- NOT run: unit/e2e (none exist), accessibility tooling, Lighthouse/CWV, real form delivery, browser/mobile testing, structured-data validators.

## Update: browser and schema tests
- Playwright/Chrome, local production build: 25 checks, 23 pass; the 2 "failures" are an sr-only skip link / inline text links under the target-size exception, and Vercel analytics scripts 404 locally. See 13-accessibility.md.
- Schema validator: 0 errors across 690 JSON-LD blocks (07-geo-aeo-schema.md). Added to `npm run check:build-output`.
- After the accessibility fixes: lint pass, build pass, check:build-output pass (jsonld, schema, links 74/0 broken, seo 144 files 0 issues), validate:tours 0 errors 0 warnings.
- Still not run: screen reader, axe-core, Italian pages in the browser, form submission end to end.

## Final run (branch HEAD)
lint pass; build pass; `npm audit` 0 vulnerabilities after patching Next.js 16.4.4 -> 16.4.6 (advisory GHSA-mfr8-8qww-v76h, which affects `use cache` via `unstable_cache`; this site uses neither); check:build-output pass (jsonld, schema, links, seo); validate:tours 0/0; axe 0 violations x 40 page-views; Playwright 23/25 (2 expected, see 13); live crawl 140/140 sitemap URLs 200.
Note: one `next build` attempt failed with a SecurityFatalError about the Next.js advisory while a local server was running; the next attempt and all later builds passed (it was flaky). The patched version builds cleanly.
Preview: https://dailydeserttour-33x13c0k6-daily-desert-tours.vercel.app (protected; 200/308/404 spot checks pass).
