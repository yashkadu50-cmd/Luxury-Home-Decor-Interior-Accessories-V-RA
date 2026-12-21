import fs from 'node:fs';
import path from 'node:path';
import { ALL_PRODUCTS, COLLECTIONS } from '../src/data/veraData';
import { JOURNAL_ARTICLES_FULL } from '../src/data/journalData';
import {
  CATEGORY_TO_SLUG,
  CURATED_COLLECTION_VIEWS,
  getCatalogueHref,
  getJournalHref,
  getProductHref,
  getRouteHref,
  LEGACY_ROUTE_REDIRECTS,
  ROUTE_PATHS,
  StaticRouteId,
} from '../src/utils/navigation';

import { resolveSiteOrigin } from '../src/seo/siteUrl';

interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

function getBuildOrigin(): string {
  return resolveSiteOrigin({
    SITE_URL: process.env.SITE_URL,
    VITE_SITE_URL: process.env.VITE_SITE_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  });
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildEntries(): SitemapEntry[] {
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];
  const legacyPaths = new Set(Object.keys(LEGACY_ROUTE_REDIRECTS));

  const addEntry = (
    rawPath: string,
    changefreq: SitemapEntry['changefreq'],
    priority: string
  ) => {
    const cleanPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '').toLowerCase();
    if (seen.has(cleanPath) || legacyPaths.has(cleanPath)) return;
    if (cleanPath.includes('?') || cleanPath.includes('#')) return;
    seen.add(cleanPath);
    entries.push({ path: cleanPath, changefreq, priority });
  };

  // 1. Canonical static pages
  const staticPriorities: Record<StaticRouteId, { changefreq: SitemapEntry['changefreq']; priority: string }> = {
    home: { changefreq: 'weekly', priority: '1.0' },
    catalogue: { changefreq: 'weekly', priority: '0.9' },
    collections: { changefreq: 'weekly', priority: '0.8' },
    discovery: { changefreq: 'weekly', priority: '0.8' },
    journal: { changefreq: 'weekly', priority: '0.8' },
    story: { changefreq: 'monthly', priority: '0.7' },
    contact: { changefreq: 'monthly', priority: '0.7' },
    enquiry: { changefreq: 'monthly', priority: '0.5' },
  };

  (Object.keys(ROUTE_PATHS) as StaticRouteId[]).forEach((routeId) => {
    const meta = staticPriorities[routeId];
    addEntry(getRouteHref(routeId), meta.changefreq, meta.priority);
  });

  // 2. Room & lighting curated collection pages (/collections/living-room, bedroom, lighting)
  Object.keys(CURATED_COLLECTION_VIEWS).forEach((slug) => {
    addEntry(getCatalogueHref('All', slug), 'weekly', '0.8');
  });

  // 3. Product category pages (/collections/indoor-plants, home-accessories, etc.)
  Object.values(CATEGORY_TO_SLUG).forEach((slug) => {
    addEntry(getCatalogueHref('All', slug), 'weekly', '0.8');
  });

  // 4. Editorial collection views (/collections/minimalist-green, etc.)
  COLLECTIONS.forEach((col) => {
    addEntry(getCatalogueHref('All', col.id), 'weekly', '0.7');
  });

  // 5. Published journal articles (/journal/<slug>)
  JOURNAL_ARTICLES_FULL.forEach((article) => {
    addEntry(getJournalHref(article.slug), 'monthly', '0.8');
  });

  // 6. Individual product detail pages (/products/<slug>)
  ALL_PRODUCTS.forEach((product) => {
    addEntry(getProductHref(product.id), 'weekly', '0.8');
  });

  return entries;
}

function generateSitemap(): void {
  const origin = getBuildOrigin();
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = buildEntries();

  const urlNodes = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${origin}${entry.path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

  const publicDir = path.resolve(process.cwd(), 'public');
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots, 'utf8');

  console.log(
    `Generated public/sitemap.xml (${entries.length} canonical URLs) and public/robots.txt for ${origin}`
  );
}

generateSitemap();
