# Pixuild V27 • Motion and nominations

Development branch `v27-motion-nominations`, based on `8b76c0213f35f084780e406f2db631cf9d17ba8f`. No deployment, CMS writes, email delivery or database migration.

## Review guide

Open Pixuild-V27-Preview.html in Chrome. Portfolio data, external links and web fonts need internet access. The file includes the bridge and local imagery. Both mail routes are blocked and the nomination button checks the fields locally. The form films show simulated successful responses. No example business is a published episode.

- Walkthrough.mp4 follows the homepage, services, Lottery and nomination route through to the footer.
- Process.mp4 shows the live entrance followed by four individual replays in Chrome. Each study also has its own cropped clip.
- Hero-0 through Hero-100 are normal 1440 × 900 viewport captures. The video reached 0, 2.1372, 3.5562, 5.14032 and 6 seconds, then returned through 3.5562 to 0. The reverse frames matched the same visible headline.
- Nomination.mp4 and Enquiry.mp4 show test data. Screenshots named Nominate-1440 and Nominate-390 show the whole page.

## Implementation

Kept the original V26 bridge controller and media, typography entrance, CTAs and approved contrast overlay. Removed the scroll masks and fade from the title. Small screens and reduced motion retain the completed bridge.

The four original SVG studies use local CSS timelines. Each starts at 68% SVG visibility and pauses out of view. Desktop starts are staggered by 490 ms. Mobile has no shared delay. Use the circular arrow beside any step to replay it with pointer, touch, Enter or Space. Reduced motion shows the final graphics directly. Consultation still follows the rail.

Creative Hub research included Creative Engine's motion master, Scroll Studio, website motion and QA, Creative Director, Unslop, Physical Motion spring and checklist examples, Anime.js stagger and SVG studies, GSAP and microinteraction references. React, CSS transforms, SVG path drawing and IntersectionObserver cover these interactions without another animation runtime. Original illustrations and timing. No third-party demo code imported.

The Lottery CTA leads to /website-lottery/nominate. React Helmet owns the canonical and social tags. Apache rewrites the nested route to the existing SPA. Owners and customers can nominate without a site or contact details. Only business, town and reason are required. The release gate and public gallery rules are unchanged.

The existing enquiry handler, recipient, service and consultation inputs remain intact. Both forms use visible, interactive entrances, active labels, animated underlines, selection feedback, native validation and pending states. The nomination handler accepts same-site POST requests with a honeypot, fixed recipient hello@pixuild.com, separate subject, optional validated reply address and a plain text body. Only hashed network identifiers and timestamps go to the temporary rate file. Limits are four attempts per address in ten minutes, eight total per minute and eighty per day. No public read route or marketing integration. PHP mail acceptance does not establish inbox delivery.

## Review and verification

Independent review sampled actual recordings, including all four individual replays. The second pass parked devices fully outside the frame, kept loose tiles in bounds, removed premature lettering, restored square rail markers, aligned rail timing, strengthened placeholder contrast and stacked the radio choices on phones. Further review identified text crossing the navigation during a scroll. The nomination route now uses an opaque split header and extra focus clearance.

| Check | Result |
| --- | --- |
| V24, V25 and V26 original suites at the parent revision | 28/28, 37/37, 43/43 |
| Existing Chrome journeys against V27 and file preview | 58/58 |
| New V27 Chrome checks | 44/44 |
| Isolated PHP 8.3 handler with mail sink | 18/18 |

The historical suites expect the parent index to load V26 assets. Run them against that revision. V27 has its own browser checks and no package build step. Generate the preview with `node review/build-v27.mjs`. Serve the site locally with a history fallback. Run `node review/v27-browser.cjs http://127.0.0.1:4825/ Pixuild-V27-Preview.html` with Playwright and Chrome available. The test intercepts both send routes. Run a copy of v27-endpoint.mjs in a test folder with @php-wasm/node and @php-wasm/universal 3.1.71, passing the path to send-nomination.php. The runner substitutes a local sink before executing the handler.

Tests cover Chrome autofill, keyboard focus and replay, touch emulation, service and consultation prefilling, simulated errors, duplicate attempts, success, URL and email validation, timing and pixel changes. Widths reviewed include 320, 390, 768, 1024 and 1440. Existing case links were checked with the approved Wang Studio and MyHijama live previews. No new production build was used there.

Unverified on physical devices, assistive technology, Safari, Firefox, authenticated admin, hosted Apache rewrites or production mail. Confirm the PHP host's mail transport, writable private temporary directory and nested route in staging before any release.
