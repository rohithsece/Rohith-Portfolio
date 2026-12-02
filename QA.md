# Verification — 2 December 2026

## Checks performed

- Node syntax checks passed for every JavaScript source module.
- Static production build completed using `python tools/build.py`.
- Local module imports and index.html asset references resolved to existing files.
- SHA-256 comparison confirmed that both the photograph and downloadable resume are identical to the supplied files.
- Local HTTP requests returned 200 for the homepage, portrait, resume and main module.
- In-app Chromium browser rendered the hero, original WebGL universe, gallery, clock timeline, publication and finale. No errors were reported in the browser console during the normal scene checks.
- Desktop split hero inspected at the browser's approximately 1265 × 720 viewport: full name left, authentic portrait right, no overlap.
- Phone hero and gallery inspected at 390 × 844; tablet hero inspected at 768 × 1024. Phone and tablet DOM checks found no page-wide horizontal overflow.
- Mobile project dialog opened by keyboard; Escape dismissed it. The SEYONE concept warning and distinct project title were present.
- Energy layer selection changed to Wind and updated its explanatory message.
- Expertise tabs changed the displayed technology list. Timeline selection showed the supplied dates and descriptions, including the Apphelix/Seyone overlap.
- Publication button href matched the supplied IEEE document URL. Mobile publication and contact layouts were visually inspected.
- Forced WebGL fallback (`?webgl=off&motion=reduce`) displayed the name, photo, navigation and four fallback project controls.
- Reduced-motion review mode rendered the settled hero at tablet width.

## Scope and limitations

This is responsive browser verification, not testing on physical iOS/Android devices or every browser/GPU. Standalone Playwright launch was blocked by the Windows execution environment; the app's Chromium browser was used for the reported visual and interaction checks. No performance benchmark or frame-rate guarantee is claimed.

No live district telemetry, real ledger, QR verification service, clinical sensing backend or project-specific external repositories were supplied. Their corresponding illustrations, explanatory controls and explicit pending-link states are intentional. The official IEEE destination was configured but its page metadata could not be independently retrieved. The resume PDF was verified by file hash and local HTTP response; platform-specific download prompts were not tested on every device.
