import type { MouseEvent } from 'react';
import { ProductCategory, RouteId } from '../types';

export type StaticRouteId = Exclude<RouteId, 'product' | 'journal-article'>;

export const STATIC_ROUTES: StaticRouteId[] = [
  'home',
  'catalogue',
  'collections',
  'discovery',
  'journal',
  'story',
  'enquiry',
  'contact',
];

/**
 * Canonical, lowercase, hyphenated URL paths for every static page.
 */
export const ROUTE_PATHS: Record<StaticRouteId, string> = {
  home: '/',
  catalogue: '/collections',
  collections: '/botanical-collections',
  discovery: '/shop-by-space',
  journal: '/journal',
  story: '/about',
  enquiry: '/enquiry-cart',
  contact: '/contact',
};

/**
 * Legacy route aliases permanently mapped to their canonical clean paths.
 */
export const LEGACY_ROUTE_REDIRECTS: Record<string, string> = {
  '/home': '/',
  '/catalogue': '/collections',
  '/story': '/about',
  '/enquiry': '/enquiry-cart',
  '/discovery': '/shop-by-space',
  '/collections/all': '/collections',
};

/**
 * Mapping between product categories and clean /collections/<slug> URLs.
 */
export const CATEGORY_TO_SLUG: Record<Exclude<ProductCategory, 'All'>, string> = {
  'Indoor Plants': 'indoor-plants',
  'Succulents & Cacti': 'succulents-cacti',
  Planters: 'planters',
  'Hanging Plants': 'hanging-plants',
  Accessories: 'home-accessories',
  Terrariums: 'terrariums',
};

export const SLUG_TO_CATEGORY: Record<string, Exclude<ProductCategory, 'All'>> = {
  'indoor-plants': 'Indoor Plants',
  'succulents-cacti': 'Succulents & Cacti',
  planters: 'Planters',
  'hanging-plants': 'Hanging Plants',
  'home-accessories': 'Accessories',
  terrariums: 'Terrariums',
};

export interface CuratedCollectionView {
  slug: string;
  kind: 'space' | 'lighting';
  label: string;
  spaceName?: string;
  heading: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CURATED_COLLECTION_VIEWS: Record<string, CuratedCollectionView> = {
  'living-room': {
    slug: 'living-room',
    kind: 'space',
    label: 'Living Room',
    spaceName: 'Living Room',
    heading: 'Living Room Indoor Plants, Planters & Décor',
    description:
      'Architectural indoor plants, sculptural stoneware planters, and refined botanical accents curated for luminous living rooms and minimalist furniture.',
    seoTitle: 'Living Room Plants, Planters & Home Décor | VÉRA',
    seoDescription:
      'Style modern living rooms with architectural indoor plants, sculptural planters, and luxury home décor curated for balanced daylight and serene interiors.',
  },
  bedroom: {
    slug: 'bedroom',
    kind: 'space',
    label: 'Bedroom',
    spaceName: 'Bedroom',
    heading: 'Bedroom Indoor Plants, Planters & Calm Décor',
    description:
      'Restorative, low-maintenance indoor plants and soft matte vessels chosen to bring quiet organic warmth to modern bedrooms and bedside consoles.',
    seoTitle: 'Bedroom Plants, Planters & Calm Interiors | VÉRA',
    seoDescription:
      'Discover calm bedroom indoor plants, matte ceramic planters, and minimalist home accessories selected for restful modern home interiors and soft light.',
  },
  lighting: {
    slug: 'lighting',
    kind: 'lighting',
    label: 'Lighting',
    heading: 'Interior Lighting & Daylight-Matched Greenery',
    description:
      'Specimens and elevated botanical vessels selected to thrive in bright indirect daylight, filtered morning windows, and thoughtfully lit modern interiors.',
    seoTitle: 'Interior Lighting & Daylight Home Décor | VÉRA',
    seoDescription:
      'Explore daylight-matched indoor plants, plant stands, and luxury home accessories designed to harmonize with natural lighting in modern interiors.',
  },
};

export const KNOWN_EDITORIAL_COLLECTION_SLUGS = [
  'minimalist-green',
  'tropical-living',
  'balcony-garden',
  'low-maintenance',
  'statement-plant',
  'little-green-corner',
  'botanical-workspace',
];

export function normalizeSlug(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[_\s]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export interface ParsedLocation {
  route: RouteId;
  productSlug: string | null;
  articleSlug: string | null;
  catalogueSlug: string | null;
  /** Non-null when the browser URL should be normalized via replaceState (legacy alias, hash route, uppercase, or trailing slash). */
  canonicalPath: string | null;
}

export function getRouteHref(route: StaticRouteId): string {
  return ROUTE_PATHS[route];
}

export function getCatalogueHref(
  category: ProductCategory = 'All',
  collectionSlug?: string | null
): string {
  if (collectionSlug) {
    const clean = normalizeSlug(collectionSlug);
    if (clean && clean !== 'all') return `/collections/${clean}`;
  }
  if (category && category !== 'All') {
    return `/collections/${CATEGORY_TO_SLUG[category]}`;
  }
  return '/collections';
}

export function getProductHref(productId: string): string {
  return `/products/${normalizeSlug(productId)}`;
}

export function getJournalHref(slug: string): string {
  return `/journal/${normalizeSlug(slug)}`;
}

const PATH_TO_STATIC_ROUTE: Record<string, StaticRouteId> = Object.entries(ROUTE_PATHS).reduce(
  (acc, [route, path]) => {
    acc[path] = route as StaticRouteId;
    return acc;
  },
  {} as Record<string, StaticRouteId>
);

export function isRouteHash(hash: string): boolean {
  if (!hash || hash === '#' || hash === '#/') return true;
  if (hash.startsWith('#/')) return true;
  const normalized = hash.replace(/^#/, '').toLowerCase();
  if (STATIC_ROUTES.includes(normalized as StaticRouteId)) return true;
  const asPath = `/${normalized}`;
  return Boolean(PATH_TO_STATIC_ROUTE[asPath] || LEGACY_ROUTE_REDIRECTS[asPath]);
}

export function resolveCatalogueSlug(slug: string | null): {
  category: ProductCategory;
  collectionId: string | null;
  curatedView: CuratedCollectionView | null;
} {
  if (!slug) {
    return { category: 'All', collectionId: null, curatedView: null };
  }
  const clean = normalizeSlug(slug);
  if (SLUG_TO_CATEGORY[clean]) {
    return { category: SLUG_TO_CATEGORY[clean], collectionId: null, curatedView: null };
  }
  if (CURATED_COLLECTION_VIEWS[clean]) {
    return { category: 'All', collectionId: null, curatedView: CURATED_COLLECTION_VIEWS[clean] };
  }
  if (KNOWN_EDITORIAL_COLLECTION_SLUGS.includes(clean)) {
    return { category: 'All', collectionId: clean, curatedView: null };
  }
  return { category: 'All', collectionId: null, curatedView: null };
}

export function parseLocation(pathname: string, hash: string): ParsedLocation {
  const collapsed = (pathname || '/').replace(/\/+/g, '/');
  const trimmedPath = collapsed.length > 1 ? collapsed.replace(/\/+$/, '') : '/';
  const lowerPath = trimmedPath.toLowerCase();
  const isHashRoute = Boolean(hash && hash.startsWith('#/'));

  const withCanonical = (
    result: Omit<ParsedLocation, 'canonicalPath'>,
    targetCanonical: string
  ): ParsedLocation => {
    const needsRedirect = isHashRoute || trimmedPath !== targetCanonical || pathname !== targetCanonical;
    return {
      ...result,
      canonicalPath: needsRedirect ? targetCanonical : null,
    };
  };

  // Priority 1: Legacy exact path redirects (/catalogue, /story, /enquiry, /discovery, /home, /collections/all)
  const legacyTarget = LEGACY_ROUTE_REDIRECTS[lowerPath];
  if (legacyTarget) {
    const resolved = parseLocation(legacyTarget, '');
    return {
      ...resolved,
      canonicalPath: legacyTarget,
    };
  }

  // Legacy /catalogue/<subpath> -> /collections
  if (lowerPath.startsWith('/catalogue/')) {
    return {
      route: 'catalogue',
      productSlug: null,
      articleSlug: null,
      catalogueSlug: null,
      canonicalPath: '/collections',
    };
  }

  // Priority 2: Hash fallback routes (#/products/..., #/journal/..., #/collections/..., #/about, etc.)
  if (isHashRoute) {
    const hashPath = hash.slice(1).split('?')[0];
    const resolved = parseLocation(hashPath, '');
    return {
      ...resolved,
      canonicalPath: resolved.canonicalPath ?? (hashPath.replace(/\/+$/, '').toLowerCase() || '/'),
    };
  }

  // Priority 3: Individual product pages /products/<slug>
  const pathProductMatch = lowerPath.match(/^\/products\/([^/]+)$/);
  if (pathProductMatch) {
    const cleanSlug = normalizeSlug(pathProductMatch[1]);
    return withCanonical(
      { route: 'product', productSlug: cleanSlug, articleSlug: null, catalogueSlug: null },
      `/products/${cleanSlug}`
    );
  }

  // Priority 4: Journal article pages /journal/<slug>
  const pathJournalMatch = lowerPath.match(/^\/journal\/([^/]+)$/);
  if (pathJournalMatch) {
    const cleanSlug = normalizeSlug(pathJournalMatch[1]);
    return withCanonical(
      { route: 'journal-article', productSlug: null, articleSlug: cleanSlug, catalogueSlug: null },
      `/journal/${cleanSlug}`
    );
  }

  // Priority 5: Collection / Category / Room / Lighting pages /collections/<slug>
  const pathCollectionMatch = lowerPath.match(/^\/collections\/([^/]+)$/);
  if (pathCollectionMatch) {
    const cleanSlug = normalizeSlug(pathCollectionMatch[1]);
    if (cleanSlug === 'all') {
      return {
        route: 'catalogue',
        productSlug: null,
        articleSlug: null,
        catalogueSlug: null,
        canonicalPath: '/collections',
      };
    }
    return withCanonical(
      { route: 'catalogue', productSlug: null, articleSlug: null, catalogueSlug: cleanSlug },
      `/collections/${cleanSlug}`
    );
  }

  // Priority 6: Exact canonical static routes
  const matchedStatic = PATH_TO_STATIC_ROUTE[lowerPath];
  if (matchedStatic) {
    return withCanonical(
      { route: matchedStatic, productSlug: null, articleSlug: null, catalogueSlug: null },
      ROUTE_PATHS[matchedStatic]
    );
  }

  // Priority 7: Hash static fallback (e.g. #story, #catalogue)
  if (hash && isRouteHash(hash) && hash !== '#') {
    const bare = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
    const asPath = `/${bare}`;
    if (LEGACY_ROUTE_REDIRECTS[asPath]) {
      const target = LEGACY_ROUTE_REDIRECTS[asPath];
      const resolved = parseLocation(target, '');
      return { ...resolved, canonicalPath: target };
    }
    if (PATH_TO_STATIC_ROUTE[asPath]) {
      const resolved = parseLocation(asPath, '');
      return { ...resolved, canonicalPath: asPath };
    }
  }

  return {
    route: 'home',
    productSlug: null,
    articleSlug: null,
    catalogueSlug: null,
    canonicalPath: lowerPath !== '/' ? '/' : null,
  };
}

export function parseRouteFromHash(hash: string): RouteId {
  return parseLocation('/', hash).route;
}

export function scrollToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function handleAnchorClick(
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: string
): void {
  event.preventDefault();
  scrollToSection(sectionId);
  const nextUrl = `${window.location.pathname}#${sectionId}`;
  if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
    window.history.replaceState(null, '', nextUrl);
  }
}

export const RELATED_CATEGORIES: Record<
  Exclude<ProductCategory, 'All'>,
  { id: Exclude<ProductCategory, 'All'>; label: string; reason: string }[]
> = {
  'Indoor Plants': [
    { id: 'Planters', label: 'Sculptural Planters', reason: 'Ceramic, terracotta, and stone vessels' },
    { id: 'Accessories', label: 'Home & Care Accessories', reason: 'Walnut stands, brass cans, and potting mix' },
    { id: 'Hanging Plants', label: 'Hanging Plants', reason: 'Layer vertical greenery on shelves' },
  ],
  'Succulents & Cacti': [
    { id: 'Planters', label: 'Terracotta & Ceramic Planters', reason: 'Breathable clay for sunlit sills' },
    { id: 'Terrariums', label: 'Open Glass Terrariums', reason: 'Tabletop dry-climate arrangements' },
    { id: 'Accessories', label: 'Gardening Tools & Mix', reason: 'Precision shears and aerated soil' },
  ],
  Planters: [
    { id: 'Indoor Plants', label: 'Indoor Plants', reason: 'Tall focal trees and low-light specimens' },
    { id: 'Succulents & Cacti', label: 'Succulents & Cacti', reason: 'Compact architectural desert forms' },
    { id: 'Hanging Plants', label: 'Hanging Plants', reason: 'Trailing foliage in matte hangers' },
  ],
  'Hanging Plants': [
    { id: 'Indoor Plants', label: 'Floor & Table Plants', reason: 'Pair trailing vines with upright silhouettes' },
    { id: 'Planters', label: 'Minimalist Planters', reason: 'Coordinated matte ivory and sand finishes' },
    { id: 'Accessories', label: 'Plant Misters & Food', reason: 'Fine misting for humid foliage' },
  ],
  Terrariums: [
    { id: 'Succulents & Cacti', label: 'Succulents & Cacti', reason: 'Compact companions for sunlit desks' },
    { id: 'Accessories', label: 'Plant Misters & Tools', reason: 'Fine atomizers for delicate moss care' },
    { id: 'Indoor Plants', label: 'Indoor Plants', reason: 'Scale up with full-room greenery' },
  ],
  Accessories: [
    { id: 'Indoor Plants', label: 'Indoor Plants', reason: 'Specimens suited to stands and brass watering' },
    { id: 'Planters', label: 'Planters & Vessels', reason: 'Stoneware, clay, and self-watering pots' },
    { id: 'Terrariums', label: 'Glass Terrariums', reason: 'Self-contained tabletop ecosystems' },
  ],
};
