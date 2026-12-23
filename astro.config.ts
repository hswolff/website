import { defineConfig, envField, fontProviders } from 'astro/config';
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
  integrations: [
    mdx(),
    sitemap({ filter: page => !page.endsWith('/blog/1/') }),
    react(),
  ],
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-atkinson',
      weights: ['200 800'],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['100 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  env: {
    // Optional so the site still builds without them; the contact form reports
    // an error to the visitor until all three are set.
    schema: {
      RESEND_API_KEY: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      CONTACT_TO_EMAIL: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      CONTACT_FROM_EMAIL: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      // Both are needed for the daily rebuild in src/pages/api/refresh.ts
      CRON_SECRET: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      DEPLOY_HOOK_URL: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
    },
  },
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
