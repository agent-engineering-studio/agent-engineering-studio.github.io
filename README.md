# Agent Engineering Studio

Sito bilingue, blog e catalogo dei progetti per [Agent Engineering Studio](https://github.com/agent-engineering-studio), costruita con [Astro](https://astro.build).

## Setup

```bash
npm ci
```

Usa Node.js 24 come nel workflow di pubblicazione. La home usa solo `src/featured.json`. Inserisci un progetto dopo la presentazione pubblica, collegando il relativo post in italiano e inglese o il libro. Il catalogo in `src/catalog.json` non determina la selezione. Mantieni lo stesso ordine nei README e nei pin dello Studio.

## Sviluppo locale

```bash
npm run dev          # http://localhost:4321
```

## Build di produzione

```bash
npm run build        # output in dist/
npm run preview      # preview della build
```

## Deploy

Il deploy su GitHub Pages avviene automaticamente via GitHub Actions al push su `main`.
Vedi `.github/workflows/deploy.yml`.

## Struttura

```text
src/
  featured.json                # Progetti presentati IT/EN
  layouts/BaseLayout.astro     # Layout base con <head>, meta, fonts
  pages/index.astro            # Landing page principale
  components/
    Hero.astro                 # Presentazione e collegamenti principali
    Pillars.astro              # 4 card aree dello studio
    ProjectsSection.astro      # Progetti e catalogo bilingue
    BookSection.astro          # Pubblicazioni
    SocialLinks.astro          # Link GitHub + social
    Footer.astro               # Footer minimal
  styles/global.css            # CSS custom properties, reset, utilities
public/
  favicon.svg                  # Favicon SVG
```

## Stack

- **Astro 7.x** — static site generator
- **CSS puro** — nessun framework CSS, tutto via custom properties
- **Google Fonts** — JetBrains Mono + Outfit
- **Zero JS runtime** — funziona con JS disabilitato
