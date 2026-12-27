import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import rehypeSlots from './src/lib/rehype-slots.mjs';

const priority = (url) => {
  const p = new URL(url).pathname;
  if (p === '/') return 1.0;
  if (/^\/(privacy|terms)\//.test(p)) return 0.1;
  if (/^\/services\/.+/.test(p) || p.startsWith('/tools/')) return 0.8;
  if (/^\/articles\//.test(p) || p === '/resources/') return 0.6;
  if (/^\/(about|contact|leave-a-review)\//.test(p)) return 0.5;
  return 0.7;
};

export default defineConfig({
  site: 'https://quailstonelandscaping.com',
  trailingSlash: 'always',
  // Keep the build cache inside the project folder, never in node_modules, so that parallel
  // working copies that share node_modules do not share (and corrupt) one content cache.
  cacheDir: './.astro-cache',
  build: { format: 'directory', inlineStylesheets: 'never' },
  compressHTML: true,
  markdown: { rehypePlugins: [rehypeSlots], smartypants: false },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    mdx(),
    preact(),
    sitemap({
      serialize(item) {
        item.priority = priority(item.url);
        item.changefreq = item.priority >= 0.8 ? 'weekly' : 'monthly';
        return item;
      },
    }),
  ],
});
