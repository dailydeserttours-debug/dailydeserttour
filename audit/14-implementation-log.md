# Implementation log (branch audit/safe-improvements)
1. b47471f docs: CLAUDE.md script docs. Rollback: git revert.
2. 57ef234 forms (EN+IT, 4 files): "submitted/received" wording, role=status. Risk: low. Rollback: git revert.
3. 5152b1a src/app/not-found.tsx, error.tsx (uses `retry` per Next 16 docs). Verified: 404 status, single noindex.
4. 57cf5e7 HeroSlideshow: slides 2+ mount after window load. Risk: low (first change of slide before load still mounts active slide).
Each: lint + build + check:build-output + validate:tours passed after change.
5. a33ddf5 Header logo `sizes`. 
6. Slug rename Fes 3-day tour (+ redirects EN/IT, image dir moved with git mv, blog links). Rollback: revert commit; redirects removed with it.
7. Title suffix dropped for tour names > 40 chars (generateMetadata EN+IT).
8. Agadir 6-day title corrected (EN+IT).
9. Fes tours: meetingPoint -> hotel/riad; label "Pickup". Owner-confirmed via question.
10. /trip title+description shortened (EN+IT).
After each: lint, build, check:build-output, validate:tours (0 errors, 0 warnings) passed.
