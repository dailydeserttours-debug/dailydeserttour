# Deployment and rollback

No deployment was done.

Preview: pushing `audit/safe-improvements` would create a Vercel preview (needs owner OK to push). The preview must not receive real enquiries: FormSubmit is hard-wired to the business email, so do not submit forms on the preview unless intended. Confirm the preview is noindex.

Preview checklist:
- home page and hero load
- custom 404 page
- `/terms` still noindex
- form success and error states
- hreflang
- WhatsApp link
- run `npm run check:build-output` against the preview build

Rollback: in the Vercel dashboard, redeploy the previous production deployment. For code, `git revert` the branch commits listed in `14-implementation-log.md`.

A production deploy requires explicit owner approval.
