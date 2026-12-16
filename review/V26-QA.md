# Pixuild V26 verification · 16 December 2026

**Source.** v26-cinematic-minimalism starts at V25 commit 3482747a23a3733929d7ac3297666165611e19e2. There is no package manifest or npm build target. The site uses bundled browser modules.

## Reproducible checks

Run from the repository root with Node. The V25 builder remains available for the historical test.

```sh
node review/v24-regression.mjs
node review/build-preview.mjs ../V25.html
node review/v24-regression.mjs --v25 ../V25.html
node review/build-v26.mjs ../V26.html
node review/v24-regression.mjs --v26 ../V26.html
```

| Area | Result |
|---|---|
| Static regression | V24 28/28, V25 37/37 and V26 43/43. The new suite checks the introduction independently of publication and permits native image timelines outside the enquiry form. |
| Chrome flows | 58 passing browser assertions. CMS hydration, six home projects, Digital filtering, empty portfolio fallback, unknown route, keyboard skip, menu focus and Escape, touch selection, five service artworks, enquiry and consultation prefill, local simulated failure, blocked review submission, navigation, back and a single portrait. |
| Campaign | Visible on the site and file preview with no episode. ArrowLeft changes the artwork split. Walkthrough exercises the slider. CMS defaults, custom title and visibility checked in memory. Publication switch and authenticated save not exercised against live data. |
| Viewports | Desktop 1440 × 900, laptop 1280 × 720, tablet 768 × 1024 and mobile 390 × 844. Also checked 1024, 901 and 320 widths. No horizontal document overflow. |
| Motion | Forward and reverse scrub. Video time, statement progress and process rail returned to zero. Switching reduced motion on at desktop and phone removed the film source and left zero running animations at rest. Reduced-motion renders at 1440, 390 and 320. |
| Timing | A local 1440 × 900 Chrome run sampled 270 requestAnimationFrame intervals while scrolling the film, statements and rail. Median 16.7 ms, 95th percentile 16.8 ms. Sum of observed layout-shift entries without recent input was 0.00046. These figures describe a single lab run, not measured client-device frame rates or field Core Web Vitals. |
| Client previews | The client sites limit framing to Pixuild origins. Local and file versions link to hosted case previews. Chrome verified automatic frame loads and scroll synchronisation on existing hosted MyHijama and Wang Studio pages, including mobile Wang. V26 retains the original production iframe body. |
| Evidence | Desktop and mobile stills show all statements and completed process drawings with sticky travel collapsed for capture. The comparison uses normal viewport shots. The 53-second silent H.264 film uses frame-stepped Chrome at 1440 × 900 and 30 fps. The Wang cutaway visits the existing hosted preview. |

The file preview embeds the code, film and local assets. It needs a connection for the public CMS, external project media, fonts and live previews. No admin login, live enquiry delivery, data writes, payments, deployment, physical devices, Safari, Firefox or screen reader testing. Production server status codes and deployed V26 remain unverified.
