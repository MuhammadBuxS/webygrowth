import fs from 'node:fs';
import path from 'node:path';

/**
 * Real content dates for the sitemap.
 *
 * Google and Bing only trust lastmod when it matches a real change, so never use the build
 * time here. Update a page's date when its content changes. Pages not listed get no lastmod.
 */
const PAGE_DATES = {
  '/': '2026-12-22',
  '/about/': '2026-12-22',
  '/services/': '2026-12-22',
  '/faq/': '2026-12-22',
  '/roofing-website-design/': '2026-12-22',
  '/dental-website-design/': '2026-12-22',
  '/woocommerce-store-design/': '2026-12-22',
  '/seo-for-roofers/': '2026-12-22',
  '/dental-seo/': '2026-12-22',
};

const BLOG = path.resolve('src/content/blog');
const slugify = (s) => s.toLowerCase().replace(/\s+/g, '-');

const posts = fs.readdirSync(BLOG).filter((f) => f.endsWith('.md')).map((f) => {
  const src = fs.readFileSync(path.join(BLOG, f), 'utf8');
  const field = (k) => src.match(new RegExp(`^${k}:\\s*["']?([^"'\\n#]+)`, 'm'))?.[1].trim();
  return {
    path: `/blog/${f.replace(/\.md$/, '')}/`,
    category: slugify(field('category') ?? ''),
    published: Date.parse(field('pubDate')),
    modified: Date.parse(field('updatedDate') ?? field('pubDate')),
  };
}).filter((p) => p.published <= Date.now());

const newest = (list) => (list.length ? new Date(Math.max(...list.map((p) => p.published))).toISOString() : undefined);

/** @param {string} pathname @returns {string | undefined} */
export function lastModified(pathname) {
  if (PAGE_DATES[pathname]) return new Date(PAGE_DATES[pathname]).toISOString();
  if (pathname === '/blog/') return newest(posts);
  const category = pathname.match(/^\/blog\/category\/([^/]+)\/$/)?.[1];
  if (category) return newest(posts.filter((p) => p.category === category));
  const post = posts.find((p) => p.path === pathname);
  return post && new Date(post.modified).toISOString();
}
