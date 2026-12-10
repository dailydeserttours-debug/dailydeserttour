# Re-audit summary (2026-12-10, after the audit fixes)

Same seven specialist reviews and weights as `audit/full-audit-2026-12-10/`. Reviewers were told to score on evidence only and not to credit anything the baseline listed as missing. Details: `findings/*.md`.

**Overall SEO Health Score: 71 / 100** (baseline 69; +~3).

| Category | Weight | Baseline | Now |
|---|---|---|---|
| Technical SEO | 22% | 82 | 85 |
| Content Quality | 23% | 54 | 57 |
| On-Page SEO | 20% | 68 | 70 |
| Schema | 10% | 68 | 74 |
| Performance (estimate) | 10% | 80 | 82 |
| AI Search Readiness | 10% | 63 | 64 |
| Images (estimate) | 5% | 68 | 71 |

Weighted: 18.70 + 13.11 + 14.00 + 7.40 + 8.20 + 6.40 + 3.55 = 71.4.
SXO gap score (separate, not in the total): 47 -> 47. E-E-A-T composite 40 -> 41.

Performance and Images remain estimates: PageSpeed Insights returned a daily-quota 429 on every call in both audits.

## Corrections found by the re-audit
- Logo is still preloaded (`loading="eager"` did not remove the preload in this Next version).
- `/_next/image` and `/images/*` still get `max-age=0` in browsers; `minimumCacheTTL` only affects the CDN.
- 404 pages for unknown tour/blog slugs render `<html id="__next_error__">` without `lang` and reuse home og tags; `/it/<unmatched>` 404s are English (global-not-found).
- Italian footer links the English `/privacy` and `/terms` (no Italian versions yet).
- Generated `/llms.txt` dropped the old "Notes for AI assistants" section (restorable from git: `git show 94f8248:public/llms.txt`).
- English "Tangier" appears on Italian pages (departureCity shown as-is); needs an Italian display-name map.
- FAQ "What's included" still says "everything else listed below" even when the list is only a few lines.
- Italian posts and `unique-cultural-experiences` still have only 2 inbound links (the link pass added outbound links, not post-to-post ones).

## Unchanged, owner input needed
Placeholder /privacy and /terms; backdated blog dates; no names/licence/reviews; no prices; tour inclusions; empty image alt text and unused photos; Tripadvisor listing filed under Casablanca; no Merzouga hub page.
