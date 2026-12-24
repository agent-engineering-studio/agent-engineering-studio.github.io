import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://agentengineering.it',
  markdown: { shikiConfig: { theme: 'github-dark-high-contrast' } },
  // Articoli pubblicati e poi fusi in un altro: il vecchio indirizzo porta al nuovo.
  redirects: {
    '/blog/novita-dpc-radar-dalla-prima-puntata': '/blog/frane-pericolo-idrogeologico-ispra-idrogeo#aggiornamento-del-30-novembre-la-pioggia-prima-della-frana',
    '/en/blog/novita-dpc-radar-dalla-prima-puntata': '/en/blog/frane-pericolo-idrogeologico-ispra-idrogeo#update-30-november-the-rain-before-the-landslide',
    '/blog/pioggia-prima-della-frana-dpc-radar-ispra-idrogeo': '/blog/frane-pericolo-idrogeologico-ispra-idrogeo#aggiornamento-del-30-novembre-la-pioggia-prima-della-frana',
    '/en/blog/pioggia-prima-della-frana-dpc-radar-ispra-idrogeo': '/en/blog/frane-pericolo-idrogeologico-ispra-idrogeo#update-30-november-the-rain-before-the-landslide',
  },
});
