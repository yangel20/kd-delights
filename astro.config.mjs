// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

import sitemap from '@astrojs/sitemap';

// astro.config runs before .env is loaded, so read it explicitly.
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  // Used for canonical and Open Graph URLs. Set PUBLIC_SITE_URL to the custom
  // domain later; the default is the Cloudflare Pages address.
  site: env.PUBLIC_SITE_URL || 'https://kd-delights.pages.dev',
  // Matches how Cloudflare Pages serves /menu/index.html, so links don't redirect.
  trailingSlash: 'always',
  integrations: [react(), sitemap()],

  vite: {
    plugins: [tailwindcss()]
  }
});
