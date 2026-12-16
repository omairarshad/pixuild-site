# Components and animation register

## What ships

| Material | Origin and use |
|---|---|
| Tyne Bridge, stills, retimed seeking, tree plate | Existing Pixuild files. Original media untouched. New stepped framing and heading use the same scroll callback. |
| NCM construction and drawing desk | Two original SVG illustrations derived from Pixuild's NCM identity work. The drawing is an interpretation of the geometry. The desk is an illustration, not a photograph of Omair's workplace. No third-party photo, generated face or stock credit. |
| Founder portrait | Existing 1086 × 1448 WebP, byte-for-byte unchanged. |
| Case studies | Original Pixuild public projects and their Supabase gallery images. The process uses a new sketch and construction views of Pixuild's existing P. |
| Runtime | Existing bundled React, Router, Motion and Supabase. Space Grotesk, Inter and JetBrains Mono retain their existing Google Fonts delivery. New selectors use native buttons and a select. CSS masks, IntersectionObserver and the existing film element handle the new motion. No additional packages or vendor components. |
| Method | [Unslop by Damir Sokolovsky and contributors](https://github.com/heydamir/unslop/tree/620163eedb3529d9cd23a3994ed8d287d06f760d), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via Creative Engine. Adapted the audit sequence to an existing CMS and a three-study review. |

## Kinetic type

Scrolled the live [Kawai gallery](https://kawai-text-animation.pages.dev/) through pattern 100, then replayed these twelve cards individually in Chrome. Times are sampled animation durations where available, before stagger. No source copied. The gallery supplied a motion vocabulary. It did not supply the bridge mask, a literal pixel font or a scroll driver.

| Pattern | Visual and technical judgement |
|---|---|
| 03 Shuffle Text | Random glyphs make a familiar effect but delay comprehension and require text updates. Reject. |
| 04 Slide Up · 500 ms | Inexpensive transforms. A useful timing control, visually too common by itself. |
| 31 Focus In · 800 ms | Soft but raster-heavy at display scale. Reject blur on small screens. |
| 32 Random Reveal | Isolated letters recall fragments but leave holes in the sentence. Keep order deterministic. |
| 37 Slit In Vertical · 500 ms | Tight aperture hides narrow letters. Use a stepped clip on the accent instead. |
| 40 Roll In Bottom · 600 ms | Legible at rest, but rotation makes the baseline feel playful. Tested the related roll in C. |
| **51 Block Reveal · 500 ms** | A precise wipe reads as assembly. Use one lilac plane timed to each statement, leaving the first clause readable. |
| 53 Tracking Contract · 1200 ms | Effective restoration, but changing tracking reflows narrow lines. Removed after review. |
| 56 Skew In Up · 600 ms | Fast transform, weak relationship to the square mark. Reject. |
| **60 Unfold Vertical · 600 ms** | Strong edge and short reveal. Borrow the timing for cut lettering without distorting glyphs. |
| **62 Outline To Solid · 800 ms** | A drawing becoming a resolved shape suits the process example. Use stable side-by-side construction drawings. |
| **74 Staircase · 500 ms** | Distinct rhythm, too uneven as text. Turn the steps into an image aperture and a square final stop. |

## 21st.dev

Opened the [library](https://21st.dev/), [scroll animation](https://21st.dev/community/components/explore/scroll-animation-component), [on-scroll](https://21st.dev/community/components/explore/on-scroll-animation) and [landing page](https://21st.dev/community/components/explore/landing-page-components) listings. Opened the interactive preview bundles for ten candidates. Reviewed the public usage examples and dependency information exposed on the pages. Some full component sources require an account. Missing licence information is not permission to reuse. All eleven are reference-only.

| Creator and component | Evidence and decision |
|---|---|
| [Mazyar Kawa · Text Roll](https://21st.dev/@Mazyar%20kawa/components/text-roll) | Listing visible. Direct page returned 404 after retry. Demo, implementation and rights unverified. |
| [Dillion Verma · Text Reveal](https://21st.dev/@dillionverma/components/text-reveal) | Framer Motion, MIT indicated. Progressive word contrast is useful but the faint unrevealed line is hard to read. |
| [Daiwiik Harihar · Text Block Animation](https://21st.dev/@daiwiikharihar/components/text-block-animation) | GSAP and line masks. The plane is the useful idea. No GSAP dependency needed. |
| [Julien Thibeaut · Text Scramble](https://21st.dev/@ibelick/components/text-scramble) | Framer Motion, MIT indicated. Random replacements conflict with fast reading. |
| [Daiwiik Harihar · Hero Shutter Text](https://21st.dev/@daiwiikharihar/components/hero-shutter-text) | Framer Motion. Shutter cadence informed the short accent assembly. No looping headline. |
| [Muhammad Asif · Image Expansion](https://21st.dev/@pulseawan/components/image-expansion) | Slider changes spatial emphasis. Retain scale contrast without hiding work behind interaction. |
| [Le Thanh · Flip Gallery](https://21st.dev/@minhxthanh/components/flip-gallery) | Strong single-image focus. Reject a second browsing mechanism. |
| [Le Thanh · Interactive Scrolling Story](https://21st.dev/@minhxthanh/components/interactive-scrolling-story-component) | Text and visual progress together. Use direct selection for services to avoid another pin. |
| [Nick · Gallery Animation](https://21st.dev/@n38693842/components/gallery-animation) | Framer Motion. The expanding crop informed small detail zooms. No compressed strips. |
| [Hossain Jahed · Motion Footer](https://21st.dev/@jahed/components/motion-footer) | GSAP ScrollTrigger. Keep the scale of the final type, discard the magnetic controls, aurora and curtain. |
| [Isaiah · Portfolio Gallery](https://21st.dev/@isaiahbjork/components/portfolio-gallery) | Framer Motion. Layered stack offers depth but hides project names. Keep a single tilted Wang cover. |

## Creative Engine shortlist

The local catalogue identified SP-WORDS-STAGGER (MIT listed), RB-C-PIXEL-TRANSITION (MIT with Commons Clause listed), HV-IMAGE-PIXEL-REVEAL (MPL 2.0 listed) and PX-003 (interactive editorial portfolio). The Animmaster text catalogue, including AM-TXT-001 and AM-TXT-002, provided category matches only. These are metadata leads, not individually validated commercial licences. No purchased code, preview media or upstream library was shipped.
