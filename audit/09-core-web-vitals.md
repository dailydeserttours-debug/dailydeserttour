# Core Web Vitals — local production build (lab data only)
Method: `next build && next start` on localhost, Lighthouse 12 (Chrome headless), default mobile profile (simulated slow 4G, 4x CPU) and desktop preset. **Lab data, not field data**; no CrUX/GSC data was available. Local server => TTFB is not representative of Vercel. INP cannot be measured in Lighthouse (TBT is only a proxy).

## Desktop (1 run each)
| Page | Perf | LCP | CLS | TBT |
|---|---|---|---|---|
| / | 99 | 0.9 s | 0 | 20 ms |
| /trip/4-days-tour-from-fes-to-marrakech | 99 | 0.9 s | 0 | 20 ms |
| /contact | 99 | 0.8 s | 0 | 70 ms |

## Mobile
| Page | Perf | LCP | CLS | TBT |
|---|---|---|---|---|
| / (3 runs, before logo fix) | 54 / 90 / 78 | 6.2 / 3.6 / 4.4 s | 0 | 790 / 80 / 300 ms |
| / (3 runs, after logo fix) | 74 / 85 / 87 | 5.1 / 3.7 / 3.7 s | 0 | 310 / 230 / 180 ms |
| /trip/4-days-tour-from-fes-to-marrakech (1 run) | 64 | 4.4 s | 0 | 770 ms |
| /contact (1 run) | 91 | 3.4 s | 0 | 100 ms |

## Findings
- CLS is 0 everywhere measured (target <= 0.1: met).
- Desktop LCP meets the 2.5 s target.
- Mobile LCP is above 2.5 s on every page in these runs (3.4-6.2 s). Target NOT met in lab.
- Run-to-run variance on the same page is large (54-90), so the before/after difference from the logo fix is NOT statistically meaningful. What is verified: the logo request dropped from `w=3840` to `w=640`.
- Home mobile LCP element is hero-1 (a ~15 KB image); LCP time is dominated by "load time" (~70%) behind main-thread work, not by image size. Main-thread work ~4.3 s (simulated), mostly framework/hydration JS (~71 KB + 45 KB chunks) and the inline RSC payload in the HTML.
- Unused JS estimated at only 26 KiB; total page weight 663 KiB.

## Not done / next ideas (unmeasured)
Field data from Search Console/CrUX; real-device tests; reducing hydration cost of the client-side hero + header; testing on the deployed preview.

## Update: live site (Vercel) and hero experiment
Live https://www.dailydeserttours.com/ (current production, old code), Lighthouse 12, 3 mobile runs: perf 92 / 94 / 90, LCP 3.3 / 3.0 / 3.6 s, TBT 40-60 ms, CLS 0, TTFB about 40 ms. Desktop (1 run): perf 99, LCP 0.9 s, TBT 10 ms, CLS 0.
Mobile LCP is still above the 2.5 s target in lab. About 78% of it is render delay, not image load (hero image arrives in about 16 ms). Unthrottled request timings show CSS (9 KB), 3 font files (about 130 KB) and the hero image all complete by about 300 ms; the 3 s figure comes from Lighthouse simulated slow 4G / 4x CPU.
Experiment: removed the hero zoom (Ken Burns) and text fade-in on a local build. Median LCP 4.35 s vs 4.32 s baseline (3 runs each): NO effect. Reverted; not shipped.
No field data (CrUX/Search Console) was obtained: the keyless PageSpeed API returned a quota error (429).
Remaining lever, not done (design decision): reduce the 3 web font files.
