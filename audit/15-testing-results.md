# Testing (actually run)
- eslint: pass. next build: pass. check:build-output: 144 files, 0 issues. validate:tours: 0 errors, 1 warning (Agadir).
- Manual: prod server, /nope-xyz and /trip/does-not-exist -> 404 with custom page; /terms-and-conditions -> 308 /terms.
- NOT run: unit/e2e (none exist), accessibility tooling, Lighthouse/CWV, real form delivery, browser/mobile testing, structured-data validators.

## Update: browser and schema tests
- Playwright/Chrome, local production build: 25 checks, 23 pass; the 2 "failures" are an sr-only skip link / inline text links under the target-size exception, and Vercel analytics scripts 404 locally. See 13-accessibility.md.
- Schema validator: 0 errors across 690 JSON-LD blocks (07-geo-aeo-schema.md). Added to `npm run check:build-output`.
- After the accessibility fixes: lint pass, build pass, check:build-output pass (jsonld, schema, links 74/0 broken, seo 144 files 0 issues), validate:tours 0 errors 0 warnings.
- Still not run: screen reader, axe-core, Italian pages in the browser, form submission end to end.
