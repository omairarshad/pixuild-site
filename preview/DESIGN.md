# Pixuild — proposed website refinement
Status: isolated concept, not approved or deployed. The main branch contains only a README; the original React source and live Hostinger configuration could not be recovered. Do not replace production with this prototype.

## Brand contract
Reference: recovered July 2026 PIXUILD brand identity guidelines layout. Preserve the continuous P bowl, detached black pixel and larger orange pixel; the supplied SVG is a vector reconstruction, not the original production geometry. Proposed palette from the board: Ink #1A1A1A, Build Orange #FF6A2A, Slate #5A5A5A, Concrete #DAD6CC, Canvas #F7F5F0. Typography: Space Grotesk (display), Inter (body), IBM Plex Mono (utility); the prototype uses local fonts/fallbacks only until production font files are recovered.
Audience: established and growing businesses whose branding no longer reflects the quality of their work. Prioritize actual portfolio projects and enquiry conversion. No invented projects, logos, testimonials or results.
Direction: editorial studio, asymmetrical layout, architectural spacing, visible construction grid, monochrome canvas with deliberate orange accents. One branded hero visual; motion restricted to subtle transform-based interaction. No generic glass cards, expensive video or gratuitous animation.

## Creative Engine references consulted
- skills/website-design/SKILL.md; art-direction, frontend-implementation, ui-ux and website-qa modules
- skills/creative-workflow/SKILL.md and registry.json
- Hallmark skill as an anti-generic reference for the isolated concept, not an executed or passed audit.
- No upstream packages or scripts installed, no paid services or CI added.

## Production integration
1. Recover original React source archive and deployed asset set; preserve existing config.js, Supabase schema, /admin, project ordering, drafts and publish flows. Never commit secrets.
2. Capture baseline screenshots and existing interactions before modifying.
3. Integrate proposed hero and spacing tokens selectively, retaining real work and case study assets. Restore verified navigation, contact address and form behaviour.
4. Make work grid image ratios stable; preserve natural crops and solid hero grid-hover style where approved.
5. Verify at 360, 390, 768, 1024 and 1440 CSS pixels; keyboard, focus, contrast, reduced motion, link checks, admin regression and real browser performance. Aim LCP <=2.5s, CLS <=0.1, INP <=200ms (field targets).
6. Review against original brand and compare screenshots before deployment.

## Current limitations
The isolated HTML is a design prototype only. It does not include the production portfolio or admin and must not be uploaded over the live website. Contact address is taken from the design board and needs verification. No live baseline or browser rendering has been verified in this GitHub operation. Fonts may fall back on devices without them installed. Do not mark this as a production redesign or approved QA pass.
