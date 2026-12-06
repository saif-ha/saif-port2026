# Owner-supplied assets and configuration

- Provide authoritative repository URLs for Mini-SIEM, Blue Team Lab, LastVault, SeaRescue, KhedmaGo, Educational Management Platform and E-commerce. No source-code button is shown without a verified matching URL.
- Confirm whether `saif-ha/Super-Control-site` is the intended full project source. Public listing alone does not prove this.
- Provide project screenshots and permission to publish dataset/model evaluation artifacts. Architecture visuals currently use the technologies in the brief.
- ICCA verification URL was decoded directly from the supplied certificate QR code; certificate PDF and original ICIP image are included.
- The CV is rebuilt from the supplied brief with the owner's permission. Replace with the owner's final CV_Saif_Harbaoui_PFE2027 when available.
- Set RESEND_API_KEY, CONTACT_FROM_EMAIL (verified sender), UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel. Without these, delivery fails safely and the email fallback remains visible.
- Enable Vercel Analytics for the project. The analytics component is restricted to Vercel deployments.
- Optional lab notes are omitted until factual entries are supplied. No invented dates for the ongoing engineering cycle.

## Deliberate implementation decisions

- No gyro permissions or cursor trail: pointer tilt and restrained SVG telemetry supply motion without intrusive tracking or device sensor access.
- Procedural low-poly geometry needs no Draco/meshopt downloads. Emissive-looking unlit nodes replace a costly bloom postprocessing pass.
- Mobile, reduced motion, low-memory and unavailable WebGL use static SVG/CSS. Every skill remains a keyboard-operable button.
- CSP is generated per response in Next.js Proxy, with other headers in next.config.ts. Nonces require dynamic rendering; inline styles remain allowed for motion and WebGL layout. Production script policy does not use unsafe-eval.
- Contact rate limits use Redis, never per-process state. Resend receives plain text, not interpolated HTML. End-to-end delivery requires owner credentials and a controlled test after deployment.
