// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // TODO: troque pelo domínio final quando publicar (usado em canonical e Open Graph)
  site: 'https://jessianebarros.com.br',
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
