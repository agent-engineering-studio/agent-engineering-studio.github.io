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
  content/blog/                # Articoli (`shortTitle` = titolo breve per la home)
  components/
    HomePage.astro             # Home IT/EN: progetti, libro, ultimi articoli
    Mascot.astro               # Il volto tra parentesi graffe, segue il puntatore
    ProjectPreview.astro       # Un progetto con la sua anteprima (immagini in public/images/progetti)
    GraphArt.astro             # Disegno per Knowledge Graph
    BlogPage.astro             # Elenco del blog IT/EN
    OpenDataPage.astro         # Rubrica Open Data IT/EN
    ArticleList.astro          # Elenco di articoli
    KnowledgeGraphBook.astro   # Pagina del libro
    Navbar.astro, Footer.astro
  styles/global.css            # Colori, caratteri, spazi
  styles/article.css           # Pagina di un articolo
public/
  favicon.svg                  # Favicon SVG
```

## Stack

- **Astro 7.x** — static site generator
- **CSS puro** — nessun framework CSS, tutto via custom properties
- **Google Fonts** — Sora, Public Sans, JetBrains Mono (solo codice)
- **Quasi zero JS** — solo gli occhi del volto; il sito funziona con JS disabilitato
