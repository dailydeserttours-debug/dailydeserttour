# Conversion (code review only; no user testing or analytics data)

Present today: sticky header, floating WhatsApp button, per-tour inquiry form with the tour prefilled, contact form with 4 required fields, related tours, FAQ. No fake urgency or scarcity found.

Recommendations (none implemented):
- Show a WhatsApp CTA and the inquiry form earlier on tour pages on mobile.
- Prefill the WhatsApp message with the tour title, encoded with `encodeURIComponent`.
- Add the originating page to the form payload.
- Consider making last name optional on the contact form.
- Prices are not shown anywhere; the owner may want "price on request" stated plainly.
