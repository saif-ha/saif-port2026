# Initial audit — 6 December 2026

- Next.js 16.2.10 App Router, React 19, strict TypeScript; Tailwind 4, inline styling, Framer Motion. Section and UI components; four development projects; no project routes.
- `npm ci` and baseline production build passed. `npm run lint` failed because no script/config existed.
- npm reported six vulnerabilities: one critical, four high, one moderate. Upgrade within Next 16 and apply compatible fixes, then audit again.
- Incorrect certification claims appeared in metadata, hero, biography, certification data and the bundled CV. Wrong canonical domain; generic repository links; nonfunctional demo/screenshot blocks.
- Contact UI reported delivery after merely opening an email client. No server validation, rate limiting or security headers.
- No bilingual routing, 3D fallback system, keyboard command palette, project detail routes or measured performance/a11y reports.

## Design and implementation plan

Graphite #0b1015, panel #111a22, raised #17232c, text #eef3f6, muted #a3b2bd, cyan #69d9ed. Space Grotesk display; Manrope body. Left-aligned identity paired with a quiet globe; security projects precede the supporting development work. Cyan communicates interaction and telemetry. Avoid decorative metrics and unsupported career claims.

1. Replace claims with brief-backed EN/FR content and verified supplied certificates.
2. Build responsive hero, project diagrams/details, skills, simulation, timeline, terminal and CTF.
3. Add capability-gated 3D with SVG fallback, offscreen pause and reduced-motion support.
4. Add nonce CSP, contact route, SEO, CV, documentation and asset TODOs.
5. Run lint/build/audit, browser functional/a11y checks, screenshot review and Lighthouse.
