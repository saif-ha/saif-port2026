# Validation — 7 December 2026

Production build tested locally on Windows with Node, Chromium and Lighthouse 13.7.0.

| Check                                   | Result                                                              |
| --------------------------------------- | ------------------------------------------------------------------- |
| Production build / strict TypeScript    | Pass                                                                |
| ESLint                                  | Pass, no warnings                                                   |
| Prettier                                | Pass                                                                |
| npm audit (all dependencies)            | 0 vulnerabilities                                                   |
| Playwright                              | 7 scenarios passed                                                  |
| axe WCAG 2 A/AA and 2.1 A/AA and 2.2 AA | No violations in tested dark/light desktop and French mobile states |
| Unsupported credential search           | No matches in current source or generated CV                        |
| CV visual inspection                    | Both pages checked, no clipping                                     |

## Lighthouse

| Profile | Performance | Accessibility | Best practices | SEO | LCP   | TBT    |
| ------- | ----------- | ------------- | -------------- | --- | ----- | ------ |
| Desktop | 98          | 100           | 100            | 100 | 0.4 s | 120 ms |
| Mobile  | 95          | 100           | 100            | 100 | 0.9 s | 260 ms |

HTML and JSON reports are in `reports/`. Measurements use the local production server, not the public Vercel deployment. Desktop captures confirm one WebGL globe; topology and the divider use lightweight fallbacks (`renderers.json`). Mobile intentionally uses fallback. Lighthouse is a load-time benchmark and does not establish sustained GPU frame rate or long-session battery cost.

## Browser coverage

- 1440, 768, 375 and 320 px layouts, with screenshots; no horizontal overflow.
- Default rendering and reduced-motion fallbacks; WebGL context-loss recovery.
- Theme switching, EN/FR navigation and HTML language, skill filtering, project details.
- Terminal command/escape behavior, safe Base64 puzzle, CV/certificate endpoints.
- Script nonce CSP, security headers, canonical, sitemap, robots, generated OG image.
- Contact bad origin, invalid payload/email, honeypot, missing configuration, and truthful UI failure.

## External checks still required

- Configure Resend/Upstash and perform a controlled real delivery test; distributed rate limiting requires a live Redis connection. No email was sent during validation.
- Enable Vercel Analytics and validate telemetry after deployment.
- Measure the deployed securityheaders.com grade and production Lighthouse; these were not claimed or fabricated.
- Confirm missing project repository URLs and supply optional screenshots. See `TODO_ASSETS.md`.
- The complete automated checks are not a substitute for manual assistive-technology testing.

## Visual refinement follow-up

The complete visual refresh passed all five browser scenarios. After increasing the mobile language target size, the responsive and expanded WCAG 2.2 checks were rerun and passed. Latest Lighthouse results above cover the refreshed production build. Skill-map headings and controls now use accessible HTML instead of tiny canvas text.

## 3D lifecycle follow-up

See `THREE_DESIGN.md` for the five-line brief, art direction, 245,229-byte gzip measurement, CPU throttle check, bounded client-side navigation/memory measurements and observed upstream/software-renderer warnings.
