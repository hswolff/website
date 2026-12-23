import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkToc from 'remark-toc';
import remarkCollapse from 'remark-collapse';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import { remarkReadingTime } from './plugins/remark-reading-time';
import { remarkExcerpt } from './plugins/remark-excerpt';

// https://astro.build/config
export default defineConfig({
  site: 'https://hswolff.com',
  integrations: [mdx(), sitemap(), react()],
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        [
          remarkCollapse,
          {
            test: 'Table of contents',
          },
        ],
        remarkReadingTime,
        remarkExcerpt,
      ],
    }),
    shikiConfig: {
      theme: 'one-dark-pro',
      wrap: true,
    },
    // extendDefaultPlugins: true,
  },
  vite: {
    optimizeDeps: {
      exclude: ['@resvg/resvg-js'],
    },
  },
  // Astro 7 defaults to 'jsx', which strips spaces between inline elements
  compressHTML: true,
  scopedStyleStrategy: 'where',
  output: 'static',
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
});
