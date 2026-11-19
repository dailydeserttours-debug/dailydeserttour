# Analytics and Search Console

- Installed: Vercel Web Analytics and Speed Insights. No GA4 or GTM tags (grep for gtag/googletagmanager found none). `public/c17a56...txt` looks like a verification file; its purpose is unconfirmed.
- No consent banner exists. GA4 would need one for EU visitors.
- Proposed event taxonomy (not implemented): tour_view, enquiry_start, enquiry_submit_success (only after FormSubmit ok), enquiry_submit_failure, whatsapp_click, email_click, with no personal data in parameters. A WhatsApp click is not a booking.
- Search Console: NEEDS ACCESS. No data was seen and nothing was submitted. Request: a Performance export (queries and pages, 16 months), the Page indexing report, and sitemap status.

## Search Console data received 2026-11-19 (Performance + Coverage exports, last 28 days)
- Performance (Oct 21 - Nov 17): 5 clicks, ~8,500 impressions, 99% desktop. Impressions were 4-29/day until Nov 12, then jumped to 1,000-2,000/day at position ~7-9.
- One query drives it: "things to do in marrakech" (8,187 impressions, 3 clicks, pos 8.7). Top page is the Marrakech blog post, seen under both the legacy root URL (7,897) and /blog/ (1,821). CTR 0.03-0.11%.
- Top countries by impressions: US, Brazil, Russia, UAE (mostly non-target). Morocco: 101 impressions, 1 click.
- Tour pages: 1-22 impressions each, mostly position 40+.
- Coverage (Nov 16): 14 indexed / 76 not indexed (was 40 indexed in Sept). Critical: 33 page-with-redirect (expected, legacy WP URLs), 36 crawled-not-indexed (URL list NOT exported, cause unconfirmed), 5 not found (404), 2 noindex (/privacy, /terms, intentional).
- Not yet available: CrUX/field CWV, per-URL lists for the 404 and crawled-not-indexed groups, sitemap status.
