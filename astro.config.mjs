// @ts-check
import { defineConfig } from 'astro/config';
import alpinejs from '@astrojs/alpinejs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://alauddinlaw.com',
  integrations: [
    alpinejs({ entrypoint: '/src/entrypoint.js' }),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
