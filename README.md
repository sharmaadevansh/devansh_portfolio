# Devansh Sharma — Developer Portfolio

Interactive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Motion**, **GSAP**, **Lenis**, and **Recharts**, designed with a light architectural glassmorphism system and dedicated case studies for full-stack and systems-programming work.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React Server Components, Turbopack, Cache Components)
- **Language & Styling:** TypeScript, Tailwind CSS v4
- **Animations:** Motion (`motion/react`), GSAP (`ScrollTrigger`), Lenis
- **Visualization & Icons:** Recharts, Lucide React
- **Fonts:** Plus Jakarta Sans, Inter, JetBrains Mono (`next/font/google`)

## Structure

- `src/config/site.ts` — Centralized portfolio content, social links, skills, projects, case studies, achievements, education, certificates, and freelance services
- `src/app/page.tsx` — Main portfolio landing page
- `src/app/projects/devtrack-ai/page.tsx` — DevTrack.AI dedicated case study
- `src/app/projects/windows-ipc-framework/page.tsx` — Windows IPC Framework dedicated case study
- `src/app/api/contact/route.ts` — Server-validated contact endpoint with optional Resend delivery

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Optional Contact Email Delivery

To enable outbound email delivery from `/api/contact`, create `.env.local` and set:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_RECIPIENT_EMAIL=devanshpaulistya@gmail.com
```
