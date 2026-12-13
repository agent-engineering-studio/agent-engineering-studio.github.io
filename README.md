# Agent Engineering Studio

Sito bilingue, blog e catalogo dei progetti per [Agent Engineering Studio](https://github.com/agent-engineering-studio), costruita con [Astro](https://astro.build).

## Setup

```bash
npm ci
```

Usa Node.js 24 come nel workflow di pubblicazione. Il catalogo in `src/catalog.json` contiene solo repository pubblici. Aggiorna entrambe le lingue e i due README in `.github/profile` quando cambia la selezione.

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
  catalog.json                 # Progetti pubblici IT/EN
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
