# V24 stages 3–4 — review candidate

Implemented: first-render fallback and background hydration; cached image visibility; shorter desktop hero and statement timelines; static mobile hero and touch/reduced-motion statement; fine-pointer desktop work motion with keyboard focus scroll; mobile service accordion; consistent service mats; overwrite service and consultation enquiry fields; mobile menu focus trap, Escape, scroll-spy; accessible marquee toggle; 404 route; case-study neighbours and paired galleries; live iframe cover; form email fallback; unified CSS entry, removed observer and view-timeline form animation; initial social metadata.

Static validation: 12/12 checks plus JS syntax and preview embedded module equality. Existing CMS, project routes, live iframe postMessage validation, founder portrait and hidden lottery retained. No live submissions or production writes performed.

Release gates: real Chromium/Safari/Firefox viewport and keyboard interaction tests; confirm actual Supabase hydration and iframe handshake; measure scroll reach with real project counts, validate all text/controls and OG image dimensions; production HTTP 404 status (SPA rewrite currently returns 200); CSS consolidation retains historical cascade for compatibility, and complete dead-code pruning requires original unbundled source or coverage. Do not merge until these checks are satisfactory.
