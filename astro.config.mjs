import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mieuxvivreenville.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'ja'],
    routing: { prefixDefaultLocale: true },
  },
});
