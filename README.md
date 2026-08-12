# Karthik — Portfolio

A minimal, dark-themed developer portfolio built with Next.js (App Router), TypeScript, Tailwind
CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables are required.
4. Click **Deploy**. Vercel will build and give you a live URL.

Every push to your main branch will auto-deploy.

## Before you publish — things to fill in

This site intentionally avoids inventing facts. A couple of optional upgrades remain:

- **Project screenshots** — drop images into `public/projects/` using the exact filenames listed in
  `public/projects/README.md` (also referenced in `lib/data.ts` → `PROJECTS[].images`). Until a file
  exists, that slot automatically renders a clean placeholder box with its label — no broken images.
- **Arduino RC Car / Placement Data Analysis repos** — these currently link to your GitHub profile
  since no dedicated repository was confirmed. Update `technologies`/`github` in
  `lib/data.ts` → `PROJECTS` if you publish dedicated repos for them.
- **Hackathons** — the section currently shows your intro line and focus areas only, with no
  invented names or placeholder cards. Add a list of real hackathon entries to `lib/data.ts` when
  you have specifics to share.
- **OG image** — `app/layout.tsx` references your site URL for metadata; add a `public/og-image.png`
  and an `openGraph.images` entry if you want a custom social preview card.
- **favicon.svg** — a simple placeholder node-graph icon is in `public/favicon.svg`. Swap it for
  your own mark if you'd like.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Composes all sections
  globals.css         Base styles, focus states, reduced-motion handling
components/
  Navbar.tsx          Sticky nav, active-section indicator, mobile menu
  ScrollProgress.tsx   Top scroll progress bar
  BackToTop.tsx        Floating back-to-top button
  Hero.tsx             Hero section + headline + CTAs
  NetworkCanvas.tsx    Signature animated node/network hero visual
  About.tsx            Bio, "Currently Learning" badges, stat cards
  Skills.tsx           Skill category cards
  Projects.tsx         Projects grid
  ProjectCard.tsx       Reusable project card (featured variant included)
  Hackathons.tsx        Hackathons & activity section
  Certifications.tsx    Certification cards
  Education.tsx         Education entry
  LearningJourney.tsx    Progressive learning-path flow
  ResumeCTA.tsx          Resume download callout
  Contact.tsx            Contact links
  Footer.tsx              Footer
lib/
  data.ts               All site content in one place — edit this file to update copy
```

## Notes

- All content follows an "honesty first" rule: no fabricated experience, metrics, hackathon
  results, or certificate details. Placeholders are clearly marked in `lib/data.ts`.
- Respects `prefers-reduced-motion` throughout (animations and the hero canvas).
- Fully responsive from mobile through desktop; no horizontal scrolling.
