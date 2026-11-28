// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://proyectosconalma.es',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    processor: satteri({
      features: {
        gfm: { footnotes: { label: 'Notas', backLabel: 'Volver a la nota {reference}' } },
      },
    }),
  },
});
