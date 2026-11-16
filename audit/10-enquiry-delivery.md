# Enquiry delivery

Lifecycle: client-side validation -> browser POST to `https://formsubmit.co/ajax/<business email>` -> FormSubmit response -> UI state. There is no server endpoint, rate limiting, logging or retry.

| Finding | Status |
|---|---|
| Success is shown only when `res.ok` and `success` is not false (not on validation alone) | CONFIRMED ok |
| Copy said "sent!"; a FormSubmit 2xx proves acceptance, not inbox delivery, and unactivated forms may still return 2xx | CONFIRMED; wording FIXED |
| The contact form's honeypot path shows success without sending | CONFIRMED, intentional for bots |
| Delivery to the inbox | NOT VERIFIED: the owner must send a test enquiry. This audit sent no messages |
| Server-side validation, rate limiting, logging | absent; FormSubmit-only spam filtering. Project notes say a server-side relay fails from Vercel IPs |
| Context carried | trip form sends the tour name; contact form sends tour interest, group size and dates. Originating URL is not sent (suggestion) |
| WhatsApp number | `+212 666 151 703` is consistent in site.ts, blog.ts and llms.txt; the owner must confirm it is correct |
| Analytics PII | no analytics events exist, so nothing leaks |
