// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://cloudsoft.com.uy',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  i18n: {
    // Estructura preparada; v1 solo en español.
    defaultLocale: 'es',
    locales: ['es'],
  },
  image: { responsiveStyles: false },
});
