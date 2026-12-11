import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const publicDir = resolve(process.cwd(), 'public');
const base = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const paths = ['/', '/about', '/services', '/gallery', '/reviews', '/contact'];
await mkdir(publicDir, { recursive: true });

let sitemap;
let robots;
if (base) {
  const entries = paths.map((path) => `  <url><loc>${base}${path}</loc></url>`).join('\n');
  sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  robots = `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
  console.log(`Generated sitemap and robots.txt for ${base}`);
} else {
  sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Set VITE_SITE_URL to the verified public domain before publishing. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`;
  robots = 'User-agent: *\nAllow: /\n# Configure VITE_SITE_URL to add a sitemap before publishing.\n';
  console.log('VITE_SITE_URL is not set; sitemap has no indexable pages until the domain is configured.');
}
await Promise.all([
  writeFile(resolve(publicDir, 'sitemap.xml'), sitemap, 'utf8'),
  writeFile(resolve(publicDir, 'robots.txt'), robots, 'utf8'),
]);
