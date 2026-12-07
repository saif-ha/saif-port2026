# Web 3D design application — 7 December 2026

## Five-line brief

1. Introduce Saif's full-stack/cybersecurity profile to PFE internship recruiters.
2. Mood: restrained, precise, immersive.
3. Signature: one luminous globe with connection arcs converging on Tunis.
4. Keep copy, project links and skills in accessible HTML, independent of WebGL.
5. Protect first paint, reduced-motion preferences and low-end/mobile usability.

## Art direction

Deep graphite with one cyan accent. A matte globe, pale key light and cyan rim light provide depth without a bloom pipeline. A subtle Fresnel shell defines the silhouette. Camera framing leaves room for the existing identity copy; slow arcs and eased pointer response stay secondary to it. The skill map uses HTML/SVG because WebGL adds little value there.

## Code changes

- `GlobeScene.tsx`: one self-contained scene, procedural geometry, instanced endpoint/packet markers, no external models/textures and DPR capped at 1.5.
- `SceneGate.tsx`: poster remains visible until the first frame. No WebGL mount outside the viewport or while the document is hidden. Context loss restores the poster; keyboard-accessible skills remain available.
- Removed the old three-scene module. Skills use SVG connections and HTML controls; the divider uses its lightweight fallback.
- Declarative geometry/material ownership follows [R3F resource disposal](https://r3f.docs.pmnd.rs/api/objects). Dynamic client loading follows [Next.js guidance](https://nextjs.org/docs/app/guides/lazy-loading).

## Measurements and limits

- Build and lint passed; seven browser scenarios passed. The revised client-side navigation measurement also passed separately.
- Screenshots: 375, 768, 1440 px plus a 320 px boundary check, normal policy and reduced-motion fallback. Mobile intentionally does not render WebGL.
- Lighthouse local production run: desktop 98/100/100/100; mobile 95/100/100/100 (performance/accessibility/best practices/SEO). Reports are retained.
- Deferred JavaScript: **245,229 gzip bytes**, measured as additional JS requests compared with forced fallback. Below approximately 250 KB, but not a guarantee for future builds.
- CPU throttled 4x: globe loaded and command palette remained usable.
- Five client-side project/back navigations and offscreen unmounts: post-GC JS heap rose from 9,346,000 to 10,122,192 bytes (**776,192 bytes**, about 0.74 MiB). No canvas remained offscreen. This bounded check does not establish that all GPU/browser resources are leak-free.
- No page-level JavaScript errors. Console inspection found an upstream `THREE.Clock` deprecation from R3F 9.8.2 and software-renderer `ReadPixels` stalls. The latest R3F version available during this check still creates `THREE.Clock`; warnings were not suppressed.
- Physical-device FPS and mobile battery use were not measured. Software Chromium results are not claims of 60fps desktop or 30fps on a real phone.

## Next tweaks (maximum three)

1. Adopt an R3F release that replaces its deprecated clock when available.
2. Profile a physical mid-range phone before enabling animated 3D on mobile.
3. Recheck production Lighthouse after deployment and any future visual additions.
