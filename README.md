# Owais Khan — Portfolio

A modern, motion-first portfolio built with Next.js (App Router), Tailwind CSS v4, GSAP, and Framer Motion. Showcases 2026 client and collaborative work.

## Stack

- **Next.js 16** (App Router, `app/` at the root — no `src/`)
- **Tailwind CSS v4** (`@theme` design tokens in `app/_styles/globals.css`)
- **GSAP** + `ScrollTrigger` for scroll-driven reveals
- **Framer Motion** for hover/interaction micro-animations (magnetic buttons, tilt cards)

## Project structure

```
app/
  _components/
    layout/   # Navbar, Footer, SiteChrome
    home/     # Hero, About, Skills, Projects, Contact
    motion/   # Reveal, StaggerGroup, MagneticButton, TiltCard
    ui/
  _lib/       # siteConfig.js, projects.js
  _styles/    # globals.css
  projects/[slug]/  # case-study pages
  layout.js
  page.js
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

- **Personal info & nav:** `app/_lib/siteConfig.js`
- **Projects shown on the homepage and their case-study pages:** `app/_lib/projects.js`
