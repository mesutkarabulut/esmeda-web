// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE_URL = process.env.PUBLIC_SITE_URL || 'https://esmeda.ch';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          tr: 'tr',
          de: 'de',
          en: 'en',
          fr: 'fr',
          it: 'it',
          es: 'es',
          pt: 'pt',
        },
      },
    }),
  ],
  i18n: {
    locales: ['tr', 'de', 'en', 'fr', 'it', 'es', 'pt'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
