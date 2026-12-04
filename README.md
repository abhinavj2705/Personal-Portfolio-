# Abhinav Jadhav — Portfolio

A minimal, premium light-editorial portfolio for Abhinav Jadhav, a full-stack and IoT developer. Built as a single-page React app with a full dark theme, keyboard command palette, and responsive section navigation.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v3
- Lenis smooth scrolling (desktop only)
- Lucide icons

## Commands

```bash
npm install       # install dependencies
npm run dev       # start the Vite dev server
npm run build     # typecheck (tsc -b) and build to dist/
npm run preview   # preview the production build
npm run lint      # Oxlint
```

## Project structure

- `src/sections/` — page sections in order: home, about, why-me, projects, experience, skills, achievements, communities, contact.
- `src/data/` — content and links (profile, projects, experience, skills, communities, achievements).
- `src/components/` — shared UI, shell components, and the theme switch.
- `src/layout/` — header, footer, bottom navigation, background layers.
- `src/theme/` — theme context and persistence.
- `public/` — portrait (AVIF/WebP/PNG), logos, resume, favicon, and background art.

## Deployment

The app is a static SPA. Run `npm run build` and deploy the generated `dist/` directory to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

There are no client-side routes, so no SPA rewrite rules are required. The contact form posts to Web3Forms from the browser.

## Performance notes

- Inter and Space Grotesk are self-hosted as latin variable WOFF2 files (`public/fonts/`) and preloaded, so no third-party font CSS blocks the first render.
- Portrait and background art are served as AVIF/WebP, with a PNG portrait fallback.
- A short, skippable "Welcome" typing intro plays once per browser session and is skipped for reduced-motion users.
- Lenis is skipped on touch devices and when the user prefers reduced motion.
- The command palette and certifications modal are loaded on demand.
- The hero entrance is CSS-only; there is no animation library in the bundle.
