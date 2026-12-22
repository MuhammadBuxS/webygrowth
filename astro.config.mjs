// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { remarkUnpublishedLinks } from './src/lib/remark-unpublished-links.mjs';
import { lastModified } from './src/lib/last-modified.mjs';

const SERVICE_PAGES = [
  'wordpress-website-design', 'woocommerce-store-design', 'shopify-store-design', 'store-migrations',
  'seo-services', 'ecommerce-website-design', 'website-redesign', 'local-seo-services', 'free-website-audit',
  'seo-for-roofers', 'dental-seo',
];

export default defineConfig({
  site: 'https://webygrowth.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        const { pathname } = new URL(item.url);
        const path = pathname.replaceAll('/', '');
        item.lastmod = lastModified(pathname);
        if (path === '') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (path === 'services' || path === 'contact' || SERVICE_PAGES.includes(path)) {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        } else if (path.startsWith('web-design') || path.endsWith('website-design')) {
          // Location and industry landing pages
          item.priority = 0.85;
          item.changefreq = 'monthly';
        } else if (path.startsWith('blogcategory')) {
          item.priority = 0.5;
          item.changefreq = 'weekly';
        } else {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
  markdown: { remarkPlugins: [remarkUnpublishedLinks] },
  build: { inlineStylesheets: 'auto' },
});
