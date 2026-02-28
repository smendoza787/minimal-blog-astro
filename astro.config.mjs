// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://smendoza787.github.io',
  base: '/minimal-blog-astro',
  integrations: [mdx(), sitemap()],
});
