# Implementation log (branch audit/safe-improvements)
1. b47471f docs: CLAUDE.md script docs. Rollback: git revert.
2. 57ef234 forms (EN+IT, 4 files): "submitted/received" wording, role=status. Risk: low. Rollback: git revert.
3. 5152b1a src/app/not-found.tsx, error.tsx (uses `retry` per Next 16 docs). Verified: 404 status, single noindex.
4. 57cf5e7 HeroSlideshow: slides 2+ mount after window load. Risk: low (first change of slide before load still mounts active slide).
Each: lint + build + check:build-output + validate:tours passed after change.
