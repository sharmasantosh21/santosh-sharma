# Santosh Sharma — Portfolio

A modern, minimalistic personal portfolio for **Santosh Sharma, Senior Frontend Developer**, built with Next.js. The visual language follows [`assets/design-system.json`](assets/design-system.json) (the "Dark Aurora" design profile) and ships with both **light** (default) and **dark** themes.

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config with design tokens)
- **Motion** (Framer Motion) for scroll reveals & micro-interactions
- **next-themes** for light/dark mode
- **lucide-react** + custom SVG brand icons

## Design System

Tokens are defined as CSS variables in `app/globals.css` and exposed to Tailwind via `@theme`:

- **Brand:** violet `#6A57E0` (primary) + teal/mint accent (`#0C9E7F` light · `#80FFD2` dark)
- **Typography:** Sora, oversized uppercase display headings
- **Shape:** pill buttons, 24px cards, soft glassy surfaces
- **Depth:** aurora gradient glows + floating orbital tech tiles (no hard shadows)

## Structure

```
app/                      App Router entry
  layout.tsx              Root layout (fonts, theming, nav/footer)
  page.tsx                Home page (assembles sections)
  globals.css             Design tokens + Tailwind theme
  favicon.ico
components/
  layout/                 Navbar, Footer
  sections/               Hero (+ orbit), About, Skills, Experience, Projects, Contact
  ui/                     Primitives, ThemeProvider, ThemeToggle, brand icons
lib/
  data.ts                 All resume content (single source of truth)
public/                   Static assets served at site root (resume PDF)
assets/                   Source design-system.json & original resume (reference only)
Dockerfile / .dockerignore   Container build (Next.js standalone output)
```

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## Deployment

**Vercel (recommended):** push to a Git remote and import the repo — zero config.

**Docker / any container host (AWS, Render, Kubernetes, etc.):**

```bash
docker build -t santosh-portfolio .
docker run -p 3000:3000 santosh-portfolio
```

The app builds with Next.js [`output: "standalone"`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output), producing a self-contained `server.js` for minimal production images.

## Customising Content

All personal/professional data lives in [`lib/data.ts`](lib/data.ts) — edit profile, stats, skills, experience, and projects there.



<!-- Portfolio/
├─ app/                       # App Router
│  ├─ layout.tsx · page.tsx · globals.css · favicon.ico
├─ components/
│  ├─ layout/                 # navbar.tsx, footer.tsx
│  ├─ sections/               # hero, hero-orbit, about, skills,
│  │                          #   experience, projects, contact
│  └─ ui/                     # index.tsx (primitives), theme-provider,
│                             #   theme-toggle, icons (brand SVGs)
├─ lib/data.ts                # all content (single source of truth)
├─ public/                    # resume PDF (served at site root)
├─ assets/                    # design-system.json + source resume (reference)
├─ Dockerfile · .dockerignore # container build
├─ next.config.ts             # standalone output + hardening
└─ README.md -->


