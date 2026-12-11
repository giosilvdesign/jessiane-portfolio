// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Domínio publicado (usado em canonical e Open Graph); troque se usar domínio próprio
  site: 'https://jessianebarros.pages.dev',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  // Pré-carrega as páginas de case ao passar o mouse nos links com data-astro-prefetch
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
