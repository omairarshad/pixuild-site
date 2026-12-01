# Pixuild creative reset — phase 1, 2026-12-01

Status: research and proposals, no design approval or production modifications.
Goal: make a credible independent Newcastle creative studio website, with branding, websites and content as the core offers and genuine client work as proof. Prioritize the homepage and retain working inner pages, admin, Supabase content and static Hostinger deployment. Tonight's target is a reviewed homepage release, conditional on design approval and real testing; do not promise delivery or deploy a regression.

## Baseline audit
Sources: recovered July 16 editable React archive (HomePage.jsx, HeroMotif.jsx, index.css, App.jsx), July 22 emergency compiled archive, user's V1.2 screenshots and feedback. July 16 is NOT the production source of truth. Preserve newer editable homepage settings, data-loading fixes, routes, case studies, configuration and storage. Project directory in backup lacks actual client images; verify published content before selecting lead project. V1.2 changed headline to rust and introduced disappearing logo hover; V2 rejected. Never use either as approved reference. Live Pixuild could not be opened in research environment; audit not a live browser review.

## Brand constraints
Official July 22 SVG geometry; #FF5A1F accent per user-approved mark and feedback; original warm ivory and ink; existing site uses Space Grotesk, Inter, JetBrains Mono (not IBM Plex Mono, which appeared on an earlier board). Do not recolor orange for headings without approval; use large type and appropriate contrast surfaces. Preserve original grid until a better interaction is approved. No generic card grids, fabricated client imagery, dummy metrics, unsolicited dark-theme redesign or new logos.

## Reference observations and adaptations
- Bili: https://webgeniuslab.net/preview/?theme=bili-creative-agency-wordpress-theme ; vendor page https://webgeniuslab.net/portfolio/bili-creative-agency-wordpress-theme/ ; alternate light edition screenshot https://www.behance.net/gallery/182533311/Bili-Light-Version-Creative-Digital-Agency . Preview wrapper accessible but underlying live demo not; light edition still shows strong headline overlapping image and asymmetric text/image arrangement. Adapt editorial overlap and imagery, not theme assets or exact layout.
- Studio Freight: https://studiofreight.com/ ; archived imagery https://www.landing.love/sites/studiofreight-2/ and https://www.siteinspire.com/website/9889-studio-freight . Distinct historical layouts, e.g. irregular image matrix with generous whitespace; adapt a purposeful portfolio-led composition rather than generic tiles. Live text accessible only without JS.
- Locomotive: https://locomotive.ca/en ; screenshot examples https://www.awwwards.com/locomotive/ . Live textual hierarchy features selected work, concise studio proposition, direct enquiry. Archived visual shows large type with project artwork layered over it. Adapt a single purposeful reveal, not copied animations or graphic assets.
- Koto: https://koto.com/ ; https://madebyon.com/case-studies/koto-studio/ . Clear studio positioning, work as proof, case-specific stories and modular publishing. Adapt project names with one-line genuine context and editable structured portfolio.
- MadeByShape: https://madebyshape.co.uk/ . Clear regional positioning, selected projects before deeper expertise and enquiry. Archived screenshot shows project media intruding into hero. Adapt approachable local credibility and visible work.
- User's second Behance link https://www.behance.net/gallery/259129959/Creative-Agency-Website-Design-UIUX could not be fetched. Do not pretend it was reviewed; request screenshot or use other verified references.

## Proposed design direction, not approved
Light editorial portfolio-first concept: compact header, clear short headline, large real project imagery with an art-directed crop; orange pixel motif acts as a purposeful reveal rather than an empty panel. Strong work-first hierarchy, offset project pairs with captions, short studio statement, compact service descriptions, a single clear enquiry section. Test alternatives as high-fidelity visuals before modifying production. Alternative 1: immersive full-bleed actual project showreel only if appropriate media exists. Alternative 2: typographic experimental studio with image mosaic and pixel reveal.

## Sprint gates
1. Select one direction and approved hero/portfolio composition (desktop/mobile).
2. Select real portfolio assets, not reference screenshots or fake projects. If unavailable, use explicitly labeled layout placeholders for mockups only.
3. Produce high-fidelity mockup and 3 motion checkpoints, obtain approval.
4. Restore source baseline and reconcile July 22 compiled changes; if not feasible, use narrowly scoped changes with tests against latest build, not wholesale replacement.
5. Browser screenshots desktop/mobile; test menu, project links, admin, editor, contact, content fallback, hover, focus, reduced motion. No production pass without evidence.
6. Deliver direct public_html ZIP, excluding config.js and existing uploads; preserve .htaccess; backup actual current index before deployment. Rollback to verified original. No Node deployment.
