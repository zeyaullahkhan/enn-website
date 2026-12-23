import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ennengineers.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Old WordPress URLs that changed. Every other page keeps its original URL.
  redirects: {
    '/31036-2/': '/auto-packaging/',
    '/home-2/': '/',
    '/portfolio/': '/gallery/',
    // Industry pages removed from the site
    '/cement/': '/industries/',
    '/fertilizer/': '/industries/',
  },
});
