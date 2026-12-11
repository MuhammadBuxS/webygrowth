/**
 * Submits the site's URLs to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * Why this matters: Bing's index feeds Copilot and parts of ChatGPT search, so getting
 * pages into it quickly is the fastest route into AI answers. Google does not use
 * IndexNow — it discovers pages through the sitemap and crawling.
 *
 * Usage:
 *   node scripts/indexnow.mjs              submit every URL in the sitemap
 *   node scripts/indexnow.mjs /blog/x/ /y/ submit specific paths only
 */
import fs from 'node:fs';

const HOST = 'webygrowth.com';
const KEY = (process.env.INDEXNOW_KEY || fs.readFileSync('.indexnow-key', 'utf8')).trim();
const SITE = `https://${HOST}`;

const explicit = process.argv.slice(2);

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap-0.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const urlList = explicit.length
  ? explicit.map((p) => (p.startsWith('http') ? p : `${SITE}${p.startsWith('/') ? p : `/${p}`}`))
  : await sitemapUrls();

console.log(`Submitting ${urlList.length} URLs to IndexNow…`);

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow responded: HTTP ${res.status}`);
if (res.status === 200 || res.status === 202) {
  console.log('Accepted. Bing, Yandex, Seznam and Naver will crawl these shortly.');
} else {
  console.log(await res.text());
  process.exitCode = 1;
}
