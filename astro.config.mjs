// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL: domain akhir (mis. https://aimanhidayat.com atau https://<username>.github.io).
// BASE_PATH: isi "/<nama-repo>" hanya jika memakai project page GitHub (username.github.io/<repo>).
const site = process.env.SITE_URL || 'https://aimanhidayat.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Kecualikan 404 dan halaman akar (hanya pengalih bahasa, noindex).
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '');
        return !path.endsWith('/404') && path !== base.replace(/\/$/, '');
      },
    }),
  ],
});
