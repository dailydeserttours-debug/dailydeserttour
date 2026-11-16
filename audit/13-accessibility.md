# Accessibility: browser test run (Chrome via Playwright, local production build)

Run against `next start` on localhost at mobile 390x844 and desktop 1366x800. 25 checks. Script lives outside the repo (needs `playwright-core`); results below.

## Fixed in this pass
| Finding | Fix |
|---|---|
| Pressing Escape closed the mobile menu but focus fell to `<body>` | Escape now returns focus to the menu button |
| Menu button had no `aria-controls` | Added `aria-controls="mobile-menu"` and the matching id |
| Footer links, footer contact links, breadcrumbs and the "All <city> tours" link were 16-20px tall | Added vertical padding; targets are now at least 24px tall |
| Hero caption lines (location, "01 / 04") were faint tan on a tan photo | Raised text opacity (sand-100 at 95% / 85%) |

## Passed
- Mobile: no horizontal scroll on home, tour, contact, destination and 404 pages; menu opens with `aria-expanded`; Tab moves into the menu links; Escape closes; a menu link navigates and closes the menu; menu button is 40x40 px.
- Desktop keyboard: first Tab stop is the skip link; the first 14 tab stops all show a visible focus indicator; tab order runs logo, nav, language switch, Plan My Trip, hero controls.
- Hero: pause/resume and all 4 chapter buttons work by keyboard; with `prefers-reduced-motion` the slideshow does not auto-advance (checked over 9 s).
- Contact form: submitting empty shows 4 inline errors, marks the fields `aria-invalid`, and sends nothing.

## Remaining, judged acceptable
- Small targets still reported: the sr-only skip link (1x1 until focused), phone and email links written inside a sentence (WCAG 2.5.8 inline exception), and a footer "Fes" link 1px under 24px wide with ample spacing around it.
- Console 404s for `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js`: these scripts exist only when hosted on Vercel, so this is a local-only artefact.

## Visual review (screenshots of home, menu, tour, contact, destination, 404 at mobile and desktop)
- Layout is clean at both sizes; the hero headline and CTA read well.
- Observations, not changed: the floating WhatsApp button covers part of the text at the bottom right while scrolling on mobile; the tour-page breadcrumb wraps with a stray chevron at the start of line 2; the desktop skip link overlaps the logo when focused (normal for skip links).

## Not covered
Screen reader (NVDA/VoiceOver) testing, full WCAG contrast measurement over photos, an axe-core run, and the Italian pages. Pages other than those listed were not opened in the browser.

## Update: axe-core run
axe-core 4.10 (wcag2a/aa, wcag21a/aa, wcag22aa, best-practice) on 20 pages (EN and IT: home, trip list, tour pages, destinations, blog list and post, about, contact, terms, 404) at mobile and desktop widths.
First run found 4 issue types, all fixed: unnamed city/duration selects on /trip (critical), unlabelled "Trip" field on tour pages (critical), WhatsApp button outside any landmark, sidebar `<aside>` nested inside `<main>`. Re-run: 0 violations on all 20 pages x 2 viewports. Italian pages: html lang="it" correct, no horizontal scroll.
Still not done: screen reader (NVDA/VoiceOver) testing; contrast over rotating photos is only checked by axe where it can compute it.
