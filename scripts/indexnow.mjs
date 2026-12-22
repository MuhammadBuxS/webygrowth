/**
 * Submits the site's URLs to IndexNow (Bing, Yandex, Seznam, Naver).
 *
 * Why this matters: Bing's index feeds Copilot and parts of ChatGPT search, so getting
 * pages into it quickly is the fastest route into AI answers. Google does not use
 * IndexNow — it discovers pages through the sitemap and crawling.
 *
 * Usage:
 *   node scripts/indexnow.mjs              submit every URL in the sitemap
 *   node scripts/indexnow.mjs --since 2    submit URLs whose sitemap lastmod is within 2 days
 *   node scripts/indexnow.mjs /blog/x/ /y/ submit specific paths only
 */
import fs from 'node:fs';

const HOST = 'webygrowth.com';
const KEY = (process.env.INDEXNOW_KEY || fs.readFileSync('.indexnow-key', 'utf8')).trim();
const SITE = `https://${HOST}`;

const args = process.argv.slice(2);
const sinceAt = args.indexOf('--since');
const sinceDays = sinceAt >= 0 ? Number(args[sinceAt + 1]) : null;
if (sinceDays !== null && !(sinceDays > 0)) throw new Error('--since needs a number of days');
const explicit = sinceAt >= 0 ? [] : args;

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap-0.xml`);
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  const entries = [...xml.matchAll(/<url>(.*?)<\/url>/gs)].map((m) => ({
    loc: m[1].match(/<loc>([^<]+)/)[1],
    lastmod: m[1].match(/<lastmod>([^<]+)/)?.[1],
  }));
  if (sinceDays === null) return entries.map((e) => e.loc);
  const cutoff = Date.now() - sinceDays * 86_400_000;
  return entries.filter((e) => e.lastmod && Date.parse(e.lastmod) >= cutoff).map((e) => e.loc);
}

const urlList = explicit.length
  ? explicit.map((p) => (p.startsWith('http') ? p : `${SITE}${p.startsWith('/') ? p : `/${p}`}`))
  : await sitemapUrls();

if (!urlList.length) {
  console.log('No recently changed URLs to submit.');
  process.exit(0);
}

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
