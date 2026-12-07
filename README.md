# Saif Eddine Harbaoui — portfolio

Next.js App Router portfolio for a full-stack developer and cybersecurity engineering student seeking a six-month PFE internship in 2027. English at `/`, French at `/fr`.

## Run and validate

Node.js 22+ recommended. Run `npm ci`, then `npm run dev`. Production validation: `npm run lint`, `npm run format:check`, `npm run build`, `npm test`, `npm audit`.

Playwright starts a production server on port 3000 (build first). Install Chromium with `npx playwright install chromium`. Reports and desktop/tablet/mobile screenshots live in `reports/`.

## Content

- `content/site.ts`: localized text, skills and timeline.
- `content/projects.ts`: typed, brief-backed project stories and diagrams. Set `github` only for a confirmed repository.
- `public/cv.pdf`: owner-authorized corrected CV; regenerate with `python scripts/create_cv.py` (PyMuPDF required).
- `public/certificates/`: original supplied documents. ICCA verification URL comes from its QR code.
- `TODO_ASSETS.md`: missing source links, screenshots and configuration.

Training is distinct from certification; lab metrics are distinct from production results. Optional lab notes are omitted until factual copy is supplied.

## Contact

Copy `.env.example` to `.env.local` and set the same variables in Vercel: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (verified sender), `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.

Recipient: existing portfolio email in `content/site.ts`. No credentials included. Unconfigured delivery/limiter returns 503; the UI reports failure and retains its email fallback. Success means provider acceptance, not guaranteed inbox arrival. Tests do not send external email.

The route accepts the production origin (plus its own origin in development). Explicitly allow a trusted preview origin before testing preview delivery. Rate limit: three submissions per ten minutes per Vercel-controlled IP; conservative shared bucket outside Vercel. Configure trusted ingress for other hosts. No form bodies are logged; plain-text emails avoid HTML interpolation.

## Rendering and security

Server-rendered content; one deferred React Three Fiber globe. The skill map and divider use HTML/SVG instead of additional WebGL contexts. Reduced motion, mobile, low memory, data-saving or WebGL failure preserves static visuals. `?fallback=1` reproduces the fallback. The poster remains visible until the first rendered frame; the canvas unmounts offscreen and on hidden-tab signals. Procedural geometry, instanced markers, capped DPR and no external 3D assets. Skill buttons remain keyboard accessible.

Proxy creates per-request script nonces, requiring dynamic rendering. Inline styles support motion/WebGL layout; production scripts never use unsafe-eval. Other headers are in `next.config.ts`. Vercel Analytics loads only in Vercel environments and must be enabled in the project.

## Lighthouse

Start production server, then run:

```sh
npx lighthouse http://localhost:3000 --output=html --output=json --output-path=reports/lighthouse-mobile --chrome-flags="--headless --enable-unsafe-swiftshader" --quiet
npx lighthouse http://localhost:3000 --preset=desktop --output=html --output=json --output-path=reports/lighthouse-desktop --chrome-flags="--headless --enable-unsafe-swiftshader" --quiet
```

`VALIDATION.md` records actual results. Local scores are diagnostic, not promises for all devices. Public securityheaders.com rating and delivery must be checked after deployment.
