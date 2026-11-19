# Homepage

Implementation (`HeroSlideshow.tsx`): 4 chapters in a client component. The first image is preloaded; slides 2-4 are deferred until window load (this branch). The Ken Burns animation is disabled under `prefers-reduced-motion`. The pause/play and per-chapter controls are real labelled buttons, and auto-advance pauses on hover and focus. The H1 text changes with each slide; "Let's get you into the dunes" is slide 1's headline.

Not done:
- No redesign (identity preserved) and no screenshot or visual review.
- `public/images/hero` has hero-1 to hero-3 only; whether the 4th chapter reuses another image was not checked.
- H1: DONE 2026-11-19 (owner-chosen): stable H1 "Private Morocco & Sahara desert tours" (IT: "Tour privati in Marocco e nel Sahara", my translation, needs owner check). Slide headlines are now `<p>`; per-slide kicker no longer rendered (location line remains).
- Mobile LCP is above target; see `09-core-web-vitals.md`.
