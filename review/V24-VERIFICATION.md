# V24 verification

- Executed 28 dependency-free regression checks against final source: 28 passed.
- Parsed JavaScript application body, hero script and preview bootstrap; checked embedded module equivalence.
- Removed nine unreferenced legacy React components (including obsolete case study, studio, process and custom cursor implementations). App reduced from 191403 to 168473 characters. Historical source assets retained for rollback; only one active stylesheet.
- OG JPEG header: 1200 x 630 pixels. Matches target.
- Run locally: node review/v24-regression.mjs

**Not verified:** real rendered desktop, tablet and mobile interaction/visual checks, live Supabase reads, cross-origin client-site iframe sync, live contact delivery, actual HTTP 404 status. The environment could not download the repo into Chromium (network/DNS unavailable). Static route displays the 404 page; server rewrite still needs deployment-level status verification. Keep main unchanged pending browser review.
