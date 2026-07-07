# Saif Eddine Harbaoui — Developer Portfolio

A modern, production-ready portfolio website built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
saifha-port/
├── public/
│   ├── cv.pdf                    ← Your CV (replace with updated version)
│   └── projects/                 ← Screenshot folder (add your images here)
│       ├── super-control.png
│       ├── khedmago.png
│       ├── edu-platform.png
│       └── ecommerce.png
├── app/
│   ├── layout.tsx                ← Root layout, metadata, fonts
│   ├── page.tsx                  ← Home page (assembles all sections)
│   ├── globals.css               ← Design tokens + Tailwind v4 theme
│   ├── sitemap.ts                ← SEO sitemap
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Certifications.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── AnimatedSection.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── SkillBadge.tsx
│   │       ├── TimelineItem.tsx
│   │       └── CertBadge.tsx
│   ├── data/
│   │   ├── projects.ts           ← Edit project content here
│   │   ├── skills.ts             ← Edit skills here
│   │   ├── experience.ts         ← Edit work history here
│   │   └── certifications.ts     ← Edit certifications here
│   └── lib/
│       └── utils.ts
└── README.md
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI (recommended)
```bash
npm i -g vercel
vercel --prod
```

### Option B — GitHub Import
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Done! 🎉

### Environment Variables
No environment variables are required for the default mailto form setup.

If you switch to Formspree, add:
```
NEXT_PUBLIC_FORMSPREE_ID=your_form_id
```

---

## ✅ Personalization Checklist

Before going live, complete the following:

### Content
- [ ] Replace `public/cv.pdf` with your latest CV
- [ ] Update the `metadataBase` URL in `app/layout.tsx` → your actual domain
- [ ] Update `sitemap.ts` URL → your actual domain

### Project Screenshots
- [ ] Add `public/projects/super-control.png` (1280×720 recommended)
- [ ] Add `public/projects/khedmago.png`
- [ ] Add `public/projects/edu-platform.png`
- [ ] Add `public/projects/ecommerce.png`
- [ ] Update `image` field in `app/data/projects.ts` for each project

### Project Links
- [ ] Update `github` links in `app/data/projects.ts` to actual repo URLs
- [ ] Add `demo` URLs in `app/data/projects.ts` when available

### Contact Form (Optional Upgrade)
The form currently uses a `mailto:` fallback. To receive submissions without opening an email client:
1. Sign up at [Formspree.io](https://formspree.io) (free tier available)
2. Create a form and copy your endpoint URL (e.g., `https://formspree.io/f/xabcdefg`)
3. In `app/components/sections/Contact.tsx`, replace the `handleSubmit` function with a `fetch()` POST to your Formspree endpoint

### SEO & Social
- [ ] Add `public/og-image.png` (1200×630px) for Open Graph social cards
- [ ] Add `public/favicon.ico` (or replace existing)
- [ ] Verify your domain in Google Search Console after deploy

---

## 🛠 Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| Next.js | 16 | Framework (App Router) |
| React | 19 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 4 | Styling |
| Framer Motion | latest | Animations |
| Lucide React | latest | Icons |
| React Icons | latest | Brand icons |

---

## 🎨 Design System

Colors, fonts, and spacing are defined as CSS custom properties in `app/globals.css` under `@theme inline { ... }`. Edit them to change the global palette instantly.

Key tokens:
- `--color-accent` → Electric blue `#3b82f6`
- `--color-navy-900` → Background `#0a0f1e`
- `--font-mono` → JetBrains Mono (via Geist Mono)

---

Built with ❤️ for Saif Eddine Harbaoui
