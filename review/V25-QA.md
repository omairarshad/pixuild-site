# V25 verification · 16 December 2026

**Branch** `v25-signature-experience` from `v24-founder-led-structure` at `835b48716e714f143a2c92dd34e9bf375ce9c653`. Reviewed against the V24 audit, verification notes and the rendered V24 preview. The deployed site still had the earlier orange design during this review.

## Reproduce locally

From the repository root with Node and a writable output location, run the following. The repository contains compiled browser modules, with no package.json, package installation, TypeScript build or npm test target.

```sh
node review/v24-regression.mjs
node review/build-preview.mjs ../Pixuild-V25-Preview.html
node review/v24-regression.mjs --v25 ../Pixuild-V25-Preview.html
```

Open the generated HTML in an ordinary browser. It embeds the scripts, styles, illustrations, portrait and bridge media. Public Supabase projects, website previews and webfonts require internet access. The launcher blocks form delivery and Supabase writes and replaces the admin route with the public home view. Use an HTTP server with an index fallback to test the actual routes. Do not submit real enquiries in a local review.

## Results

| Check | Evidence |
|---|---|
| Baseline | Initial Windows checkout passed 26/28. The two embedded module comparisons differed only by CRLF. Normalising line endings restored 28/28. |
| V25 | 37/37. Reused V24 checks with the mobile accordion assertion updated for native selection. Added checks for the new entries, preserved live frame body, reduced motion, capture safety and portrait bytes. |
| Desktop, laptop, tablet, phone | Headless Chrome on Windows via Playwright. Full-page 1440 × 900, 1280 × 720, 768 × 1024 and touch-emulated 390 × 844. Also checked widths 1024, 901 and 320. No page overflow or measured overflow in the tested headings, picker or wordmark. |
| Motion | Scrubbed and reversed the real video to time zero. Reduced-motion captures at 1440, 390 and 320. Changing the preference at runtime removed the video source and left no running animation at rest on desktop and mobile. Mobile uses the completed bridge still. |
| Browser flows | 56 passing assertions across the site and file preview including app exceptions, navigation, artwork decoding for all five services, local enquiry error handling, consultation overwrite, touch selection, menu focus trap and Escape, project links, archive filtering, home fallback with blocked CMS and the client-side 404. Space toggled the marquee. No live message sent. |
| CMS | Observed seven published projects and one homepage response, six featured positions on the homepage. The Digital filter returned three items including Oxagon. No database writes. Existing custom images take precedence over the two illustrated defaults. |
| Live projects | Both client sites reject localhost and file framing. V25 gives local visitors a cover, direct website link and link to the corresponding live Pixuild case study. Verified automatic frame load and synchronisation on the existing live Wang Studio and MyHijama pages, including Wang on mobile. The production iframe function body matches V24. This does not constitute a V25 deployment test. |
| Film | 49 seconds, 1440 × 900, H.264, 30 fps, silent. Frame-stepped browser recording with a cut to the Wang case and its actual hosted preview. The hosted segment shows the current live header. Checked the encoded stream and sampled frames. |
| Capture method | Full-page desktop and laptop stills collapse the extra sticky hero scroll distance to avoid a blank region. The actual site and film retain the scroll range. Comparison views are ordinary viewport captures. |
| Review | Independent agent sampled the first cut and screenshots. The second pass addressed the hero exit, NCM drawing, portfolio crops, statement pacing, footer and walkthrough. See V25-DIRECTION.md. |

## Open checks

No deployment, database edits, authenticated admin changes, production email delivery, real payment or consultation purchase. Safari, Firefox, physical devices, screen readers, field performance and server-level HTTP 404 status remain unverified. The existing server rewrite configuration is untouched. The standalone preview depends on live public content and may change with the CMS. The existing site is delivered as bundles. The V25 CSS imports the existing cascade and the readable new React functions live in the versioned application module.

## Changed files

- `index.html` selects three V25 assets. Metadata and runtime configuration stay intact.
- `assets/index-pixuild-v25.js` contains the work, statements, services, studio, process, contact, footer and local preview changes.
- `assets/pixuild-v25.css` adds the responsive layouts and motion. `assets/pixuild-v7/hero-v25.js` adds type assembly, aperture progress and cleanup.
- `images/ncm-construction.svg` and `images/drawing-desk.svg` are original illustrations.
- `review/build-preview.mjs`, `review/v24-regression.mjs` and the three V25 review notes cover packaging, tests, decisions and attribution. Large media deliverables are outside the repository.
