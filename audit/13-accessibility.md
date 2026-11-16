# Accessibility (source review only; NO automated or screen-reader testing run)

Observed in code: skip link, `main#main`, a `:focus-visible` style in globals.css, labelled form fields with aria-invalid and aria-describedby, a pause control on the auto-advancing hero, reduced motion respected, decorative images with `alt=""`, and form success state now `role="status"` (this branch). An earlier commit ("Accessibility pass") already covered palette gaps, alt text and the menu.

Not verified:
- colour contrast of text over hero photos
- touch target sizes
- mobile menu focus handling
- error summary behaviour on submit failure (an `aria-live` region is present)

Recommendation: run axe and Lighthouse accessibility on the preview.
