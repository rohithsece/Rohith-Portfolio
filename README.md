# Rohith S — Cinematic Engineering Portfolio

Personalized from the supplied `cinematic-portofilo-main.zip`. This is a static ES-module website, retaining the original custom WebGL2 renderer and GLSL scene systems. No npm install or framework migration is required.

## Run locally

Install Python 3, open a terminal in this folder, then run:

```sh
python tools/serve.py 5173
```

Open http://127.0.0.1:5173. Do not open index.html with file://: module loading and local JSON fetches require HTTP.

## Production build

```sh
python tools/build.py
```

This creates `dist/` with index.html, src/ and public/. Nothing is transpiled. Production has zero third-party runtime package dependencies and no external font requests.

## Deployment

Upload the contents of dist/ to any static HTTPS host (GitHub Pages, Netlify, Cloudflare Pages, or a conventional web server). Set the publish directory to `dist`. All asset paths are relative and support a repository subdirectory. No API keys, backend, database or environment variables are needed. Use the same Python command above to preview the project; to preview the build, run `python -m http.server 5174 --directory dist`.

After selecting a production URL, change the Open Graph image to its absolute HTTPS URL and add og:url/canonical metadata. External project links are intentionally not fabricated.

## Content and configuration

- `src/content.js`: domains, all four projects, experience dates/descriptions, official publication link, configurable GitHub/documentation URLs. Set each project's null `github` and `documentation` to verified HTTPS links. Until then, the UI shows “link pending” rather than dead buttons.
- `src/personal.js`: project architecture explanations and research records; tab, modal and accessibility behavior.
- `index.html`: about, publication, contact and SEO copy.
- `src/styles/personal.css`: responsive personalization layered over the original styles.
- `public/personal/rohith.png`: the actual supplied photograph, unchanged.
- `public/personal/Rohith_S_Resume.pdf`: the actual supplied resume, unchanged.
- `public/art/`: source SVG engineering illustrations, deliberately described as conceptual.

## Original implementation preserved

The hero retains Stage, its glyph atlas, original reveal clock, packed-alpha figure shader, shadows, grain and parallax. PortraitClip adapts the supplied still photo to the compositor; it does not synthesize a face or moving person. The original Clip implementation and offline video tools remain available. No personal motion video was supplied, so previous-developer footage is excluded from the active experience.

The original procedural Universe is restored from the repository's parked implementation: perspective matrices, depth-sorted cards, camera dolly, energy ribbon, embers, debris and shader lighting. Its labels now respond to four engineering domains.

Chrono retains the original room, clock, rail, beam, floor rings and damped movement, adapted from six generic years to four exact internship milestones. Desktop uses horizontal selectors and mobile a vertical rail with a readable detail panel. The original gallery retains depth-ranked materialization, rotation, float, hover, perspective, parallax, scroll dolly, and environment plate; it now presents four engineering screens and accessible native dialogs. The finale retains shader fog, grain, layer parallax and the scroll-driven second frame, using personalized artwork.

## Content provenance

Internship descriptions, dates, education, RAG/grid/blockchain summaries, publication description and professional profile are grounded in the supplied resume. The exact four-project selection, SEYONE research concept, extended technologies and research areas come from the user's master brief. Other resume projects were not added as a fifth featured project. The explicit contact email from the brief is used on the page; the downloadable resume retains its original academic email and phone number.

No Femtosoft experience, job titles, skill percentages, clinical validation, experimental metrics, transaction counts, energy statistics, awards or invented publication metadata were added. IEEE's official page could not be retrieved for metadata verification, so no DOI/date/author list was inferred.

## Missing assets and remaining placeholders

1. Verified project GitHub and documentation URLs for each of the four projects.
2. Optional personal motion footage, preferably a full-body clip on a clean background, to use the retained packed-alpha video path. No generated face is used.
3. Actual project screenshots, demonstrator videos or CAD/technical diagrams, if desired. Current diagrams are illustrative source SVGs.
4. Verified India district boundary geometry and energy/climate datasets or a documented API. The current overview is an illustrative India-shaped schematic with a layer selector, not a geographic district map, live dashboard or a 700-district data simulation. No measured values are invented.
5. Any experimental reports for the fertility-patch concept. It remains explicitly proposed and not clinically validated.
6. Production domain for absolute social metadata. Core navigation, email, social links, resume download and supplied IEEE URL are configured.

## Accessibility and QA modes

Keyboard-operable tabs (arrow keys/Home/End), project buttons, native modal focus confinement/Escape, research disclosures, skip link, semantic headings, visible focus, responsive layout, reduced-motion detection, and a manual motion control are included. Core content and controls remain available when WebGL fails.

- `?t=end`: skip the opening to the settled composition.
- `?motion=reduce`: reproducible reduced-motion review mode.
- `?webgl=off`: force the non-WebGL content fallback.

See `QA.md` for the checks actually performed and remaining verification limits.

## Original media processing tools

The original optional offline tools remain under tools/. Their source-photo/video inputs are not shipped because they depict the previous portfolio owner. To reuse those tools, provide your own inputs and install their optional Python/media dependencies as listed in each tool; they are not required to run or deploy the website. The uploaded source repository did not include a LICENSE file; retain any upstream licensing obligations when redistributing its implementation.

## Delivery status

Private publication succeeded on 2 December 2026:
https://rohith-s-cinematic-engineering.harinikalidasan2.chatgpt.site

The hosted site retains owner-only access. The source ZIP includes the complete project and production dist/ build for independent static deployment.
