import { useEffect } from 'react';
import { ROUTE_FAQS } from '../data/faqData';
import { ALL_PRODUCTS, COLLECTIONS } from '../data/veraData';
import { FaqItem, JournalArticleFull, Product, RouteId } from '../types';
import { buildCatalogueSeo, buildProductSeo, PAGE_SEO, SITE_NAME } from './seoConfig';
import {
  getCatalogueHref,
  getJournalHref,
  getProductHref,
  getRouteHref,
  normalizeSlug,
  resolveCatalogueSlug,
} from '../utils/navigation';
import {
  getCanonicalOrigin,
  INDEXABLE_ROBOTS_CONTENT,
  NOINDEX_ROBOTS_CONTENT,
} from './siteUrl';

function upsertMetaTag(
  selector: string,
  attributes: Record<string, string>,
  content: string
): void {
  const existing = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));
  let tag = existing[0];
  // Remove any duplicate tags so crawlers see exactly one directive per property/name
  existing.slice(1).forEach((dup) => dup.remove());
  if (!tag) {
    tag = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      tag!.setAttribute(key, value);
    });
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMetaTag(selector: string): void {
  document.head.querySelectorAll(selector).forEach((el) => el.remove());
}

function upsertCanonicalLink(href: string): void {
  const existing = Array.from(
    document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
  );
  let link = existing[0];
  existing.slice(1).forEach((dup) => dup.remove());
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(scriptId: string, schema: Record<string, unknown> | null): void {
  const existing = document.getElementById(scriptId);
  if (!schema) {
    existing?.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

function buildFaqSchema(faqs?: FaqItem[]): Record<string, unknown> | null {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildProductSchema(
  product: Product | null | undefined,
  pageUrl: string,
  origin: string
): Record<string, unknown> | null {
  if (!product) return null;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Collections',
          item: `${origin}/collections`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: product.cat,
          item: `${origin}${getCatalogueHref(product.cat)}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: product.name,
          item: pageUrl,
        },
      ],
    },
  ];

  // Emit Product schema only when a concrete offer price exists so Google Rich
  // Results does not flag missing offers/review/aggregateRating on quote items.
  if (product.numericPrice !== null) {
    graph.unshift({
      '@type': 'Product',
      name: product.name,
      category: product.cat,
      description: product.desc,
      image: `${origin}/og-image.png`,
      url: pageUrl,
      brand: {
        '@type': 'Brand',
        name: SITE_NAME,
      },
      offers: {
        '@type': 'Offer',
        price: product.numericPrice,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: pageUrl,
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function buildItemListSchema(
  route: RouteId,
  catalogueSlug: string | null,
  pageTitle: string,
  pageUrl: string,
  origin: string
): Record<string, unknown> | null {
  if (route !== 'catalogue' && route !== 'collections' && route !== 'discovery') {
    return null;
  }

  let items: { name: string; url: string }[] = [];
  let breadcrumbName = 'Collections';

  if (route === 'collections') {
    breadcrumbName = 'Botanical Collections';
    items = COLLECTIONS.map((col) => ({
      name: col.title,
      url: `${origin}${getCatalogueHref('All', col.id)}`,
    }));
  } else if (route === 'discovery') {
    breadcrumbName = 'Shop by Space';
    items = ALL_PRODUCTS.slice(0, 12).map((p) => ({
      name: p.name,
      url: `${origin}${getProductHref(p.id)}`,
    }));
  } else {
    const resolved = resolveCatalogueSlug(catalogueSlug);
    let products: Product[] = ALL_PRODUCTS;
    if (resolved.curatedView) {
      breadcrumbName = resolved.curatedView.label;
      if (resolved.curatedView.kind === 'space' && resolved.curatedView.spaceName) {
        products = ALL_PRODUCTS.filter((p) => p.spaces.includes(resolved.curatedView!.spaceName!));
      } else {
        products = ALL_PRODUCTS.filter(
          (p) => p.lightLevel === 'Bright' || p.lightLevel === 'Medium' || p.cat === 'Accessories'
        );
      }
    } else if (resolved.category !== 'All') {
      breadcrumbName = resolved.category;
      products = ALL_PRODUCTS.filter((p) => p.cat === resolved.category);
    } else if (resolved.collectionId) {
      const col = COLLECTIONS.find((c) => c.id === resolved.collectionId);
      if (col) breadcrumbName = col.title;
      products = ALL_PRODUCTS.filter((p) => p.collections.includes(resolved.collectionId!));
    }
    if (products.length === 0) products = ALL_PRODUCTS.slice(0, 8);
    items = products.map((p) => ({
      name: p.name,
      url: `${origin}${getProductHref(p.id)}`,
    }));
  }

  const breadcrumbs: Record<string, unknown>[] = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
  ];
  if (route === 'catalogue' && catalogueSlug) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Collections',
      item: `${origin}/collections`,
    });
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 3,
      name: breadcrumbName,
      item: pageUrl,
    });
  } else {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: breadcrumbName,
      item: pageUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: pageTitle,
        url: pageUrl,
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: item.url,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs,
      },
    ],
  };
}

function buildArticleSchema(
  article: JournalArticleFull | null | undefined,
  pageUrl: string,
  origin: string
): Record<string, unknown> | null {
  if (!article) return null;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription,
      articleSection: article.category,
      image: [`${origin}/og-image.png`],
      ...(article.datePublished ? { datePublished: article.datePublished } : {}),
      ...(article.dateModified ? { dateModified: article.dateModified } : {}),
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${origin}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${origin}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/logo.png`,
          width: 512,
          height: 512,
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${origin}/journal` },
        { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl },
      ],
    },
  ];

  if (article.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Synchronizes document.head metadata (title, meta description, OpenGraph,
 * Twitter Card, canonical URL, FAQPage JSON-LD, Product/BreadcrumbList
 * JSON-LD, and Article/BreadcrumbList/FAQPage JSON-LD) whenever the active
 * client route, collection, product, or journal article changes.
 */
export function usePageSeo(
  route: RouteId,
  activeProduct?: Product | null,
  activeArticle?: JournalArticleFull | null,
  catalogueSlug?: string | null,
  enabled = true
): void {
  useEffect(() => {
    if (!enabled) return;
    const origin = getCanonicalOrigin();

    const resolvedCatalogue = route === 'catalogue' ? resolveCatalogueSlug(catalogueSlug ?? null) : null;
    const isValidCatalogueSlug = Boolean(
      resolvedCatalogue &&
        (resolvedCatalogue.category !== 'All' ||
          resolvedCatalogue.collectionId ||
          resolvedCatalogue.curatedView)
    );
    const canonicalCatalogueSlug = isValidCatalogueSlug ? normalizeSlug(catalogueSlug ?? '') : null;

    const isMissingEntity =
      (route === 'product' && !activeProduct) ||
      (route === 'journal-article' && !activeArticle);

    const seo =
      route === 'product' && activeProduct
        ? buildProductSeo(activeProduct)
        : route === 'product'
        ? {
            title: 'Product Not Found | VÉRA Home Décor Catalogue',
            description:
              'Explore VÉRA’s curated catalogue of indoor plants, stoneware planters, terrariums, and luxury home accessories for modern home interiors.',
            ogType: 'website' as const,
          }
        : route === 'journal-article' && activeArticle
        ? {
            title: activeArticle.seoTitle,
            description: activeArticle.seoDescription,
            ogType: 'article' as const,
          }
        : route === 'journal-article'
        ? {
            title: 'Guide Not Found | VÉRA Plant Care Journal',
            description:
              'Read VÉRA’s full library of indoor plant care guides covering watering, low-light placements, seasonal care, repotting, and minimalist plant styling.',
            ogType: 'website' as const,
          }
        : route === 'catalogue'
        ? buildCatalogueSeo(canonicalCatalogueSlug)
        : PAGE_SEO[route] ?? PAGE_SEO.home;

    // Build clean, lowercase, query/hash-free canonical path matching sitemap.xml
    const canonicalPath =
      route === 'product' && activeProduct
        ? getProductHref(activeProduct.id)
        : route === 'journal-article' && activeArticle
        ? getJournalHref(activeArticle.slug)
        : route === 'catalogue'
        ? getCatalogueHref('All', canonicalCatalogueSlug)
        : route === 'product' || route === 'journal-article'
        ? window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/'
        : getRouteHref(route);

    const pageUrl = `${origin}${canonicalPath}`;

    document.title = seo.title;

    upsertMetaTag('meta[name="description"]', { name: 'description' }, seo.description);
    upsertMetaTag(
      'meta[name="robots"]',
      { name: 'robots' },
      isMissingEntity ? NOINDEX_ROBOTS_CONTENT : INDEXABLE_ROBOTS_CONTENT
    );

    const ogImageUrl = `${origin}/og-image.png`;
    const ogImageAlt = `${seo.title} — ${SITE_NAME}`;

    // OpenGraph metadata
    upsertMetaTag('meta[property="og:type"]', { property: 'og:type' }, seo.ogType ?? 'website');
    upsertMetaTag('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_NAME);
    upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, seo.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      { property: 'og:description' },
      seo.description
    );
    upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, pageUrl);
    upsertMetaTag('meta[property="og:image"]', { property: 'og:image' }, ogImageUrl);
    upsertMetaTag('meta[property="og:image:type"]', { property: 'og:image:type' }, 'image/png');
    upsertMetaTag('meta[property="og:image:width"]', { property: 'og:image:width' }, '1200');
    upsertMetaTag('meta[property="og:image:height"]', { property: 'og:image:height' }, '630');
    upsertMetaTag('meta[property="og:image:alt"]', { property: 'og:image:alt' }, ogImageAlt);

    // Twitter Card metadata
    upsertMetaTag('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      { name: 'twitter:description' },
      seo.description
    );
    upsertMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImageUrl);
    upsertMetaTag('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, ogImageAlt);

    if (route === 'journal-article' && activeArticle) {
      if (activeArticle.datePublished) {
        upsertMetaTag(
          'meta[property="article:published_time"]',
          { property: 'article:published_time' },
          activeArticle.datePublished
        );
      }
      if (activeArticle.dateModified) {
        upsertMetaTag(
          'meta[property="article:modified_time"]',
          { property: 'article:modified_time' },
          activeArticle.dateModified
        );
      }
    } else {
      removeMetaTag('meta[property="article:published_time"]');
      removeMetaTag('meta[property="article:modified_time"]');
    }

    upsertCanonicalLink(pageUrl);
    upsertJsonLd(
      'vera-faq-jsonld',
      route === 'journal-article' ? null : buildFaqSchema(ROUTE_FAQS[route])
    );
    upsertJsonLd(
      'vera-itemlist-jsonld',
      buildItemListSchema(route, canonicalCatalogueSlug, seo.title, pageUrl, origin)
    );
    upsertJsonLd(
      'vera-product-jsonld',
      route === 'product' ? buildProductSchema(activeProduct, pageUrl, origin) : null
    );
    upsertJsonLd(
      'vera-article-jsonld',
      route === 'journal-article' ? buildArticleSchema(activeArticle, pageUrl, origin) : null
    );
  }, [route, activeProduct, activeArticle, catalogueSlug, enabled]);
}
