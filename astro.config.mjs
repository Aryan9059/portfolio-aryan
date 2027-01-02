import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel sets this to the main address of the website, custom domain included. It is used for search and share previews.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4330',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Links load their page early, when pointed at or touched, so it opens at once.
  prefetch: { prefetchAll: true },
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
