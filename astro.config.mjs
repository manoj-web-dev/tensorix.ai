import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Defaults to the GitHub Pages address: https://manoj-web-dev.github.io/tensorix.ai/
// For a custom domain (e.g. https://tensorix.ai), set SITE_URL=https://tensorix.ai and BASE_PATH=/
// (or edit the defaults below) and add public/CNAME containing the domain.
const site = process.env.SITE_URL ?? 'https://manoj-web-dev.github.io';
const base = process.env.BASE_PATH ?? '/tensorix.ai';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
});
