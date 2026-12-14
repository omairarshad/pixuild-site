# MyHijama portfolio integration (V19 handoff)

This branch contains a new project record and a reference parent-side live-preview component. It is **not a deployable copy of Pixuild V19**: the repository's main branch contains only a README, and the available V6 branch predates the dedicated project pages. Do not deploy this branch in place of the working website.

## Integrate in the actual V19 source
1. Add project.json to the same project collection that powers Wang Studio (map field names to the real schema; the JSON is a portable record, not an assumed CMS schema).
2. Reuse the Wang Studio card and dedicated route component at /work/myhijama, including its existing device auto-selection, full-length scroll-linked preview and case study layout. Do not create a modal.
3. Use the final homepage's approved cover image after verifying it is publicly available; do not copy private treatment media.
4. Extend the existing parent-side bridge's project-origin allowlist to the MyHijama origins in project.json; validate both event.origin and event.source. The child uses the existing pixuild-preview-v18 channel and hello/size/scroll/scroll-to/edge messages. If the original parent is unavailable, the reference preview.js and preview.css can be mounted in the project page.
5. Keep the record unpublished and livePreview.enabled false until the V2 site is publicly deployed, approved for portfolio use, and the correct homepage is verified. Then enable both. The preview should mount immediately on entering the project route without a Load website button.
6. Keep a direct Visit website link and contained-scroll fallback when the bridge is unavailable. Never embed admin, API or private review URLs.

## Client-side dependency
MyHijama branch portfolio/pixuild-preview, commit e11056c696a7408cf4a118e3a767170f4e629f92, based on release/v2. Only live public homepage framing is enabled; admin and API retain their original security headers. Merge into the actual release after review; do not switch production to this branch without integrating later release changes.

## Acceptance checks after deployment
- MyHijama card opens /work/myhijama directly; browser refresh/back work and Wang Studio is unchanged.
- Confirm the V2 homepage (not the legacy site) appears automatically.
- At 390, 768, 1440 and 1920px widths verify correct mobile/tablet/desktop breakpoints, no horizontal overflow, full-length parent scroll, and synchronized scroll animations.
- Verify the handshake and height changes after images/fonts/video load. Test links, touch scrolling, keyboard navigation, and fallback if the bridge is disabled.
- Check CSP frame-ancestors on the public homepage; verify non-Pixuild sites cannot frame it and admin/API are not embeddable cross-origin.
- Verify cover asset, no private review media, no unintended booking submissions and no production deployment until review.
