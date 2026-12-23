// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  site: 'https://asimali.is-a.dev',
  output: 'static',
  // Legacy project slugs contained raw "&" "(" ")" which break sharing and
  // look unprofessional in SERPs. Pages now live at clean slugs; these keys
  // keep the old URLs working. In a static build Astro emits meta-refresh
  // redirect pages (a true 301 needs a redirecting host — e.g. a _redirects
  // file on Netlify or a redirect block on Vercel).
  redirects: {
    '/projects/sales-&-contact-management-(ccms)': '/projects/ccms/',
    '/projects/shipment-tracker-&-ims': '/projects/shipment-tracker/',
    // Near-identical keyword landing pages acted as doorway pages: they split
    // ranking authority across five URLs for the same intent. The homepage
    // now carries every target term in its own markup, so these fold into it
    // rather than disappearing — the old URLs keep resolving.
    '/laravel-developer': '/',
    '/php-developer': '/',
    '/backend-engineer': '/',
    '/enterprise-saas': '/',
    // The bio duplicated the homepage (Hero, Experience, Tech Stack, portrait
    // card) and drifted out of sync with the current positioning.
    '/about': '/',
    // A 128-word page with no form, whose only real job was putting "hire a
    // laravel developer" in an <h1>. The homepage already carries the full
    // contact form, so this folds into it.
    '/contact': '/',
  },
  image: {
    domains: ['asimali.is-a.dev'],
  },
  // Self-hosted Latin subsets. Loading them from Google Fonts blocked first
  // paint on a second domain; Astro also generates size-matched fallbacks here,
  // so text does not jump when the real font arrives.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Poppins',
      cssVariable: '--ff-poppins',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/poppins-400.woff2'], weight: 400, style: 'normal' },
          { src: ['./src/assets/fonts/poppins-500.woff2'], weight: 500, style: 'normal' },
          { src: ['./src/assets/fonts/poppins-600.woff2'], weight: 600, style: 'normal' },
          { src: ['./src/assets/fonts/poppins-700.woff2'], weight: 700, style: 'normal' },
          { src: ['./src/assets/fonts/poppins-800.woff2'], weight: 800, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--ff-inter',
      fallbacks: ['sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/inter-400-700.woff2'], weight: '400 700', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--ff-mono',
      fallbacks: ['monospace'],
      options: {
        variants: [{ src: ['./src/assets/fonts/jetbrains-mono-400-600.woff2'], weight: '400 600', style: 'normal' }],
      },
    },
  ],
  integrations: [
    sitemap({
      // lastmod lets Google prioritise recrawls of recently changed pages.
      // Without it every URL is treated as equally stale.
      serialize(item) {
        item.lastmod = item.lastmod ?? new Date().toISOString();
        return item;
      }
    }),
    react()
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  },
});
