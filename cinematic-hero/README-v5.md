# Pixuild cinematic hero v5

The updated hero.js selects the new responsive 4K-derived H.264 video and uses a monotonic, measured visual-progress timing curve. The layout, gradient, copy and controls remain unchanged.

**Required before preview/deployment:** extract the four files in the media/ directory from the supplied Pixuild-Cinematic-Hero-V5.zip into cinematic-hero/media/. The binary assets are supplied separately, not committed here. The old restore-media.mjs restores only the previous hero. Keep the existing live deployment intact until the v5 assets are installed and tested.

SHA-256 checksums:
- tyne-build-v5.mp4: de7262f9a66336b1187bc6a07fd2246ffa04ce7c0556a73187d762472aad44cc
- tyne-build-v5-mobile.mp4: 98a7f2bd49c7d4312d9b76d55fbdef3266913f7f85d2ad34e70354f647e41325
- tyne-start-v5.webp: 5bc7be46d016c70886fbb67f8fb78ea680aa4eb963a0d81cce230816ce87c5ec
- tyne-end-v5.webp: b33881141dd00a328ddad7aa675f6402a24c1a9128a981962a20f392bca8745b

All 145 frames were reversed and composited against the initial frame of the Firefly 4K video; 65.5% of pixels were protected and verified identical prior to lossy encoding. Desktop 1916x1080, mobile 958x540, 24fps. Timing is approximate, derived from deck pixel loss. Chromium inline fixture tests passed 18 scroll positions, reverse seeking, responsive source selection and reduced-motion fallback. Real hosted HTTP and Safari were not tested.
