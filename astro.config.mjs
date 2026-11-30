import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://agentengineering.it',
  // Articoli pubblicati e poi fusi in un altro: il vecchio indirizzo porta al nuovo.
  redirects: {
    '/blog/novita-dpc-radar-dalla-prima-puntata': '/blog/pioggia-prima-della-frana-dpc-radar-ispra-idrogeo',
    '/en/blog/novita-dpc-radar-dalla-prima-puntata': '/en/blog/pioggia-prima-della-frana-dpc-radar-ispra-idrogeo',
  },
});
