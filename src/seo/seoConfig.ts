import { COLLECTIONS } from '../data/veraData';
import { Product } from '../types';
import {
  resolveCatalogueSlug,
  StaticRouteId,
} from '../utils/navigation';

export interface PageSeoMetadata {
  title: string;
  description: string;
  ogType?: 'website' | 'article' | 'product';
}

export const SITE_NAME = 'VÉRA';

/**
 * Unique, keyword-optimized SEO metadata per static route.
 * Every title is strictly 50–60 characters; every description is 140–155 characters.
 */
export const PAGE_SEO: Record<StaticRouteId, PageSeoMetadata> = {
  home: {
    title: 'VÉRA | Luxury Home Décor, Indoor Plants & Interiors',
    description:
      'Elevate modern home interiors with VÉRA. Discover luxury home décor, curated indoor plants, architectural planters, lighting accents, and home accessories.',
    ogType: 'website',
  },
  catalogue: {
    title: 'Shop Indoor Plants, Planters & Home Accessories | VÉRA',
    description:
      'Browse our curated catalogue of indoor plants, stoneware planters, terrariums, and luxury home accessories designed to refine modern home interiors.',
    ogType: 'website',
  },
  collections: {
    title: 'Curated Home Décor & Botanical Collections | VÉRA Studio',
    description:
      'Explore seven signature collections blending luxury home décor, sculptural indoor plants, furniture accents, and planters for refined modern interiors.',
    ogType: 'website',
  },
  discovery: {
    title: 'Shop by Space & Indoor Plant Finder for Interiors | VÉRA',
    description:
      'Match indoor plants, vessels, and home accessories to your lighting, room size, and style. Curate calm modern home interiors with the VÉRA Plant Finder.',
    ogType: 'website',
  },
  journal: {
    title: 'Plant Care Journal & Interior Styling Guides | VÉRA',
    description:
      'Read expert guides on indoor plant watering, natural lighting, repotting, and styling luxury home décor and home accessories across modern interiors.',
    ogType: 'website',
  },
  story: {
    title: 'About VÉRA | Modern Home Interiors & B2B Botanical Studio',
    description:
      'Discover VÉRA’s philosophy for modern home interiors and bespoke B2B botanical styling for architects, hospitality spaces, furniture studios, and offices.',
    ogType: 'website',
  },
  enquiry: {
    title: 'Enquiry Cart & Bespoke Home Décor Styling Request | VÉRA',
    description:
      'Review your selected indoor plants, planters, and luxury home accessories. Request a personalized quote and styling plan for your modern home interiors.',
    ogType: 'website',
  },
  contact: {
    title: 'Contact VÉRA | Bespoke Home Décor & Plant Enquiries',
    description:
      'Get in touch with VÉRA for residential plant styling, interior lighting advice, hospitality quotes, and bespoke home accessories enquiries with our studio.',
    ogType: 'website',
  },
};

const CATEGORY_SEO: Record<string, PageSeoMetadata> = {
  'Indoor Plants': {
    title: 'Indoor Plants for Modern Home Interiors | VÉRA Studio',
    description:
      'Shop architectural indoor plants curated for modern home interiors—from low-light Snake Plants to sculptural Fiddle Leaf Figs and Mediterranean Olive Trees.',
    ogType: 'website',
  },
  'Succulents & Cacti': {
    title: 'Succulents & Cacti for Sunlit Interiors | VÉRA Studio',
    description:
      'Discover sculptural Aloe Vera, Echeveria, Jade Plants, and cacti paired effortlessly with breathable terracotta planters and sunlit modern décor.',
    ogType: 'website',
  },
  Planters: {
    title: 'Stoneware, Ceramic & Terracotta Planters | VÉRA Studio',
    description:
      'Explore matte ceramic pots, unglazed terracotta vessels, concrete planters, and self-watering silhouettes crafted for luxury minimalist interiors.',
    ogType: 'website',
  },
  'Hanging Plants': {
    title: 'Trailing & Hanging Indoor Plants for Shelves | VÉRA',
    description:
      'Layer vertical greenery with Trailing Pothos, English Ivy, Boston Fern, and String of Pearls designed for shelving, alcoves, and bright modern rooms.',
    ogType: 'website',
  },
  Accessories: {
    title: 'Home Accessories & Plant Care Essentials | VÉRA Studio',
    description:
      'Elevate plant care with walnut plant stands, brushed brass watering cans, glass misters, aerated potting mix, and luxury botanical home accessories.',
    ogType: 'website',
  },
  Terrariums: {
    title: 'Glass Terrariums & Miniature Indoor Gardens | VÉRA',
    description:
      'Bring calm tabletop greenery to desks and consoles with closed moss terrariums, open succulent glass vessels, and miniature botanical arrangements.',
    ogType: 'website',
  },
};

export function buildCatalogueSeo(catalogueSlug: string | null): PageSeoMetadata {
  if (!catalogueSlug) return PAGE_SEO.catalogue;
  const resolved = resolveCatalogueSlug(catalogueSlug);

  if (resolved.curatedView) {
    return {
      title: resolved.curatedView.seoTitle,
      description: resolved.curatedView.seoDescription,
      ogType: 'website',
    };
  }

  if (resolved.category !== 'All' && CATEGORY_SEO[resolved.category]) {
    return CATEGORY_SEO[resolved.category];
  }

  if (resolved.collectionId) {
    const col = COLLECTIONS.find((c) => c.id === resolved.collectionId);
    if (col) {
      const titleCandidate = `${col.title} | Home Décor | VÉRA`;
      const title =
        titleCandidate.length <= 60 ? titleCandidate : `${col.title} | VÉRA`;
      const rawDesc = `${col.fullDesc} Explore curated luxury home décor and indoor plants at VÉRA.`;
      const description =
        rawDesc.length > 158 ? `${rawDesc.slice(0, 155).trimEnd()}...` : rawDesc;
      return { title, description, ogType: 'website' };
    }
  }

  return PAGE_SEO.catalogue;
}

export function buildProductSeo(product: Product): PageSeoMetadata {
  const titleCandidate = `${product.name} | ${product.cat} | VÉRA`;
  const title =
    titleCandidate.length <= 62 ? titleCandidate : `${product.name} | VÉRA`;

  const pricePhrase =
    product.numericPrice !== null ? `Listed at ${product.price}.` : 'Available on request.';
  const rawDesc = `${product.name} (${product.variant}). ${product.desc} ${pricePhrase} Explore luxury home décor and indoor plants at VÉRA.`;
  const description =
    rawDesc.length > 160 ? `${rawDesc.slice(0, 157).trimEnd()}...` : rawDesc;

  return {
    title,
    description,
    ogType: 'product',
  };
}
