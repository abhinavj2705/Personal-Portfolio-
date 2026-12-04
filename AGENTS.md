# AGENTS.md

Personal portfolio SPA: React 19 + TypeScript + Vite 8 + Tailwind CSS v3. Single app, no monorepo, no backend. Visual language is a minimal, premium dark-editorial system in amber gold with a full light theme.

## Commands

- `npm run dev` — Vite dev server.
- `npm run build` — `tsc -b && vite build`. This is the only typecheck; there is no `typecheck` or `test` script.
- `npx tsc -b` — typecheck only (fast, use before committing).
- `npm run lint` — Oxlint. Currently 0 warnings, 0 errors; do not add new warnings.
- `npm run preview` — serve the built `dist/`.

No tests, formatter, CI workflows, or deploy config exist in this repo. `dist/` is gitignored and untracked — never commit it.

## Architecture

- Entry chain: `index.html` → `src/main.tsx` → `src/App.tsx`. `App.tsx` wraps everything in `ThemeProvider` + `Layout`, renders `WelcomeIntro`, `Header`, the sections, `Footer`, and `CommandPalette`.
- Sections live in `src/sections/` and are composed in this order with these ids: `home`, `about`, `why-me`, `projects`, `experience`, `skills`, `achievements`, `communities`, `contact`. Header, footer, command palette, and anchor links depend on these ids — change them in `src/data/nav.ts` only.
- `src/data/` is the source of truth: `profile.ts` (identity, links, portrait paths), `nav.ts`, `projects.ts`, `experience.ts`, `communities.ts`, `skills.ts`, `achievements.ts`, `whyMe.ts`, aggregated by `index.ts`.
- Shared UI primitives live in `src/components/ui/` (`SectionHeader`, `ArrowLink`, `Surface`, `Tag`, `Portrait`, `ProjectCard`). Layout lives in `src/layout/` (`Layout`, `GridBackground`, `Header`, `Footer`). Shell components `Logo` and `SocialIcons` remain in `src/components/`.
- `src/theme/ThemeContext.tsx` owns theme state; `src/hooks/useLenisScroll.ts` owns smooth scrolling.
- Portrait assets are `public/Abhi.avif`, `public/Abhi.webp`, and `public/Abhi.png` (fallback, used by `Portrait.tsx`); logos are `public/A.png` and `public/A-white.png`. The dark backdrop is `public/Dark theme background.webp`. `public/robots.txt` and `public/favicon.svg` are also served.
- Contact form POSTs to Web3Forms (`https://api.web3forms.com/submit`) in `src/sections/Contact.tsx`; there is no server in this repo. The access key is a public client-side identifier, and delivery needs no activation.

## Design system

- Semantic Tailwind tokens are defined in `tailwind.config.cjs` and backed by CSS variables in `src/index.css`: `background`, `surface`, `surface-muted`, `raised`, `ink`, `muted`, `faint`, `line`, `line-strong`, `accent`, `accent-hover`, `accent-contrast`, `accent-soft`, `nav`, `backdrop`. Use semantic tokens, not raw palette classes, for themed UI.
- Typography: `font-display` = Space Grotesk (headings), `font-sans` = Inter (body), `font-mono` = monospace (eyebrows/labels). Both families are self-hosted as latin variable WOFF2 files in `public/fonts/`, declared with `@font-face` in `src/index.css`, and preloaded from `index.html`. Do not reintroduce the Google Fonts stylesheet — it was a render-blocking third-party request.
- Utility classes in `src/index.css`: `container-editorial`, `section-block`, `eyebrow`, `grid-overlay`, `portrait-shade`. The fixed square grid background is rendered by `src/layout/GridBackground.tsx`.

## Gotchas

- Tailwind/PostCSS configs are `.cjs` because `package.json` has `"type": "module"`; keep them CommonJS.
- Do NOT use Tailwind slash-opacity modifiers on CSS-variable colors (e.g. `bg-accent/10`); they do not work with the variable-backed theme. Use the `*-soft` tokens or `line`/`raised` instead. Slash opacity on built-in colors (e.g. `red-500/10`) is fine.
- Light mode is the default/primary theme; dark mode is class-based (`darkMode: 'class'`). Toggling adds/removes `dark` on `<html>` and persists the choice as `portfolio_theme_v2` in `localStorage`; the inline script in `index.html` applies it before render to avoid a flash. Keep all three in sync.
- Lenis smooth scroll is global (`window.__lenis`) and driven by `requestAnimationFrame` (GSAP and framer-motion are no longer dependencies). It is disabled for `prefers-reduced-motion` and coarse-pointer/touch devices, where native scrolling is used. In-page navigation uses `window.__lenis.scrollTo(target, { offset: -72 })` with a `scrollIntoView` fallback. Add `data-lenis-prevent` to nested scroll containers.
- The hero entrance is CSS-only via the `.hero-reveal` classes and `hero-fade-up` keyframes in `src/index.css`. Keep it that way; do not reintroduce an animation library.
- `WelcomeIntro` (`src/components/WelcomeIntro.tsx`) is a skippable typing splash shown once per browser session (`portfolio_intro_seen` in `sessionStorage`). It locks scroll and Lenis for ~2s, skips on click/Esc/Enter/Space, and does not render for `prefers-reduced-motion` or when the URL has a hash.
- `tsc -b` enables `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, and `erasableSyntaxOnly`. Unused imports/vars fail the build; type-only imports must use `import type`. Imports are relative (no path aliases).
- Shell is Windows PowerShell 5.1: never chain with `&&` or `||`; run commands separately or use `if ($?)`.
- Keep design changes consistent across both themes; verify contrast in light mode before committing.

## Repo conventions and existing instruction files

- Commits: `type(scope): description`, one task per commit, no empty commits (`PROJECT_RULES.md`).
- `PROJECT_RULES.md` (canonical), `GSD-STYLE.md`, `.gemini/`, `.agents/`, `.agent/`, `adapters/`, and `scripts/validate-*.ps1` are a vendored, model-agnostic GSD methodology framework, not app code. `.gsd/` contains only `templates/` and `examples/` — no `SPEC.md`/`ROADMAP.md`/`STATE.md` — so its SPEC-finalized gating is not active here. Do not run its validators or restructure the app to satisfy it unless explicitly asked.
