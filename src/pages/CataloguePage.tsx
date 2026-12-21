import React, { useMemo, useState } from 'react';
import { ArrowRight, Heart, Search, X } from 'lucide-react';
import { CATEGORIES, COLLECTIONS, PRODUCTS } from '../data/veraData';
import { CATALOGUE_FAQS } from '../data/faqData';
import { Product, ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import { FaqSection } from '../components/FaqSection';
import {
  CURATED_COLLECTION_VIEWS,
  CuratedCollectionView,
  getCatalogueHref,
  getProductHref,
  getRouteHref,
  handleAnchorClick,
  RELATED_CATEGORIES,
  StaticRouteId,
} from '../utils/navigation';

interface CataloguePageProps {
  initialCategory: ProductCategory;
  initialCollectionId: string | null;
  curatedView: CuratedCollectionView | null;
  onClearCollection: () => void;
  wishlist: string[];
  onToggleWishlist: (name: string) => void;
  onAddToBag: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
  onNavigateCatalogue: (category?: ProductCategory, collectionSlug?: string) => void;
}

const CAT_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'Indoor Plants', label: 'Indoor Plants' },
  { id: 'Succulents & Cacti', label: 'Succulents & Cacti' },
  { id: 'Planters', label: 'Planters' },
  { id: 'Hanging Plants', label: 'Hanging Plants' },
  { id: 'Accessories', label: 'Accessories' },
  { id: 'Terrariums', label: 'Terrariums' },
];

const CURATED_CHIPS: { slug: string; label: string }[] = [
  { slug: 'living-room', label: CURATED_COLLECTION_VIEWS['living-room'].label },
  { slug: 'bedroom', label: CURATED_COLLECTION_VIEWS.bedroom.label },
  { slug: 'lighting', label: CURATED_COLLECTION_VIEWS.lighting.label },
];

function matchesCuratedView(p: Product, view: CuratedCollectionView | null): boolean {
  if (!view) return true;
  if (view.kind === 'space' && view.spaceName) {
    return p.spaces.includes(view.spaceName);
  }
  if (view.kind === 'lighting') {
    return (
      p.lightLevel === 'Bright' ||
      p.lightLevel === 'Medium' ||
      p.id === 'plant-stands' ||
      p.id === 'closed-terrariums' ||
      p.id === 'open-terrariums'
    );
  }
  return true;
}

export const CataloguePage: React.FC<CataloguePageProps> = ({
  initialCategory,
  initialCollectionId,
  curatedView,
  onClearCollection,
  wishlist,
  onToggleWishlist,
  onAddToBag,
  onSelectProduct,
  onNavigate,
  onNavigateCatalogue,
}) => {
  const [activeCat, setActiveCat] = useState<ProductCategory>(initialCategory);
  const [query, setQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activeCollection = useMemo(
    () => (initialCollectionId ? COLLECTIONS.find((c) => c.id === initialCollectionId) ?? null : null),
    [initialCollectionId]
  );

  const activeCategoryObj = useMemo(
    () => (activeCat !== 'All' ? CATEGORIES.find((c) => c.id === activeCat) ?? null : null),
    [activeCat]
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      map[p.cat] = (map[p.cat] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = activeCat === 'All' || p.cat === activeCat;
      const colMatch = !activeCollection || p.collections.includes(activeCollection.id);
      const curatedMatch = matchesCuratedView(p, curatedView);
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q) ||
        p.light.toLowerCase().includes(q);
      return catMatch && colMatch && curatedMatch && qMatch;
    });
  }, [activeCat, activeCollection, curatedView, query]);

  const handleQuickAdd = (product: Product) => {
    onAddToBag(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-5 md:px-8 py-12 md:py-16">
      {/* Page Intro */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-light-outline-variant">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            {curatedView ? `Curated by ${curatedView.label}` : 'Botanical Catalogue'}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            {curatedView
              ? curatedView.heading
              : activeCollection
              ? activeCollection.title
              : activeCategoryObj
              ? `${activeCategoryObj.title} for Modern Interiors`
              : 'Indoor Plants, Planters & Luxury Home Accessories'}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {curatedView
              ? curatedView.description
              : activeCollection
              ? activeCollection.fullDesc
              : activeCategoryObj
              ? activeCategoryObj.description
              : 'Curated indoor plants, sculptural planters, terrariums, and botanical home accessories selected for modern home interiors and minimalist furniture. Select any piece to inspect lighting and care details or add it to your Enquiry Bag.'}
          </p>
          <nav
            aria-label="Catalogue Section Links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2"
          >
            <a
              href="#catalogue-products"
              onClick={(e) => handleAnchorClick(e, 'catalogue-products')}
              className="font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
            >
              Browse Catalogue
            </a>
            <a
              href="#related-categories"
              onClick={(e) => handleAnchorClick(e, 'related-categories')}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4"
            >
              Related Categories
            </a>
            <a
              href="#catalogue-faq"
              onClick={(e) => handleAnchorClick(e, 'catalogue-faq')}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4"
            >
              Catalogue FAQs
            </a>
            <a
              href={getRouteHref('collections')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('collections');
              }}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4"
            >
              Explore Collections
            </a>
          </nav>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-80 relative flex items-center">
          <Search
            className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name or care..."
            aria-label="Search products"
            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Active Collection / Room / Lighting Notice */}
      {(activeCollection || curatedView) && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded bg-light-surface-container border border-light-outline-variant">
          <p className="font-body text-body-sm text-light-on-surface">
            Showing curated items in{' '}
            <strong className="font-medium">
              {activeCollection ? activeCollection.title : curatedView?.label}
            </strong>
          </p>
          <a
            href={getCatalogueHref('All')}
            onClick={(e) => {
              e.preventDefault();
              onClearCollection();
            }}
            className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Show all items</span>
          </a>
        </div>
      )}

      {/* Category & Curated Space Filter Chips (SEO-friendly URLs) */}
      <nav className="flex flex-wrap items-center gap-2.5 py-6" aria-label="Product categories">
        {CAT_FILTERS.map((f) => {
          const active = !activeCollection && !curatedView && activeCat === f.id;
          return (
            <a
              key={f.id}
              href={getCatalogueHref(f.id)}
              onClick={(e) => {
                e.preventDefault();
                setActiveCat(f.id);
                onNavigateCatalogue(f.id);
              }}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[40px] inline-flex items-center px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                active
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
              }`}
            >
              {f.label} ({counts[f.id] || 0})
            </a>
          );
        })}
        {CURATED_CHIPS.map((chip) => {
          const active = curatedView?.slug === chip.slug;
          return (
            <a
              key={chip.slug}
              href={getCatalogueHref('All', chip.slug)}
              onClick={(e) => {
                e.preventDefault();
                setActiveCat('All');
                onNavigateCatalogue('All', chip.slug);
              }}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[40px] inline-flex items-center px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-light-primary text-light-on-primary'
                  : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
              }`}
            >
              {chip.label}
            </a>
          );
        })}
      </nav>

      {/* Semantic Category Section Heading & Description */}
      <div id="catalogue-products" className="scroll-mt-24 flex flex-col gap-2 mb-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            {activeCollection
              ? activeCollection.title
              : curatedView
              ? `${curatedView.label} Curated Selection`
              : activeCat === 'All'
              ? 'All Indoor Plants, Planters & Home Décor'
              : `${activeCat} Collection`}
          </h2>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums shrink-0">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </span>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-3xl">
          {activeCollection
            ? activeCollection.fullDesc
            : curatedView
            ? curatedView.description
            : activeCategoryObj
            ? activeCategoryObj.description
            : 'Explore our full range across six botanical categories—architectural indoor plants, succulents and cacti, matte stoneware and terracotta planters, trailing hanging varieties, glass terrariums, and timeless plant care accessories tailored to modern interiors.'}
        </p>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <p className="font-body text-body-md text-light-on-surface-variant py-16 text-center">
          No botanical items match your filter.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
          {filtered.map((p) => {
            const saved = wishlist.includes(p.name);
            const showPetBadge =
              p.petSafe &&
              (p.cat === 'Indoor Plants' ||
                p.cat === 'Hanging Plants' ||
                p.cat === 'Succulents & Cacti');
            return (
              <article
                key={p.id}
                className="bg-light-surface border border-light-outline-variant rounded overflow-hidden flex flex-col h-full"
              >
                <div className="relative aspect-[3/4] bg-light-surface-container overflow-hidden group">
                  <a
                    href={getProductHref(p.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProduct(p);
                    }}
                    aria-label={`View ${p.name} details`}
                    className="block w-full h-full"
                  >
                    <SafeImage
                      src={p.img}
                      alt={p.alt}
                      fallbackLabel={p.name}
                      width={600}
                      height={800}
                      className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                    />
                  </a>
                  {showPetBadge && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm pointer-events-none">
                      Pet-Friendly
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(p.name)}
                    aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
                    className="absolute top-3 right-3 w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${saved ? 'fill-current text-light-primary' : ''}`}
                      strokeWidth={1.6}
                    />
                  </button>
                </div>

                <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      {p.cat}
                    </span>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                      <h3 className="min-w-0 font-headline text-headline-sm text-light-on-surface">
                        <a
                          href={getProductHref(p.id)}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectProduct(p);
                          }}
                          className="text-left hover:text-light-primary transition-colors"
                        >
                          {p.name}
                        </a>
                      </h3>
                      <span
                        className={`font-body text-body-md tabular-nums shrink-0 ${
                          p.numericPrice === null ? 'text-light-primary text-body-sm' : 'text-light-on-surface'
                        }`}
                      >
                        {p.price}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {p.light} · {p.water} · {p.care}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <a
                      href={getProductHref(p.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProduct(p);
                      }}
                      className="min-h-[42px] px-3.5 py-2.5 rounded border border-light-outline-variant text-light-on-surface hover:border-light-primary font-label text-label-sm uppercase transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center"
                    >
                      Details
                    </a>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(p)}
                      className={`flex-1 min-h-[42px] py-2.5 px-3 rounded border font-label text-label-sm uppercase transition-colors whitespace-nowrap ${
                        justAddedId === p.id
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary'
                      }`}
                    >
                      {justAddedId === p.id ? 'Added' : 'Add to Bag'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Related Categories & Internal Links */}
      <section
        id="related-categories"
        aria-labelledby="related-categories-heading"
        className="scroll-mt-24 mt-14 pt-10 border-t border-light-outline-variant"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Continue Exploring
            </span>
            <h2
              id="related-categories-heading"
              className="font-headline text-headline-sm text-light-on-surface"
            >
              {activeCat === 'All'
                ? 'Explore Related Spaces & Curated Collections'
                : `Pair With Your ${activeCat}`}
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={getRouteHref('discovery')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('discovery', 'room-inspiration');
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>Get Inspired by Room</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href={getRouteHref('enquiry')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('enquiry', 'enquiry-form');
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary hover:underline underline-offset-4"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeCat !== 'All'
            ? RELATED_CATEGORIES[activeCat].map((rel) => (
                <a
                  key={rel.id}
                  href={getCatalogueHref(rel.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveCat(rel.id);
                    onNavigateCatalogue(rel.id);
                  }}
                  className="p-5 rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col gap-1 group"
                >
                  <span className="inline-flex items-center justify-between gap-2 font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                    {rel.label}
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {rel.reason}
                  </span>
                </a>
              ))
            : (
                <>
                  <a
                    href={getRouteHref('collections')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('collections');
                    }}
                    className="p-5 rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col gap-1 group"
                  >
                    <span className="inline-flex items-center justify-between gap-2 font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                      Explore Botanical Collections
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Seven curated worlds pairing foliage and stoneware
                    </span>
                  </a>
                  <a
                    href={getRouteHref('discovery')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('discovery', 'room-inspiration');
                    }}
                    className="p-5 rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col gap-1 group"
                  >
                    <span className="inline-flex items-center justify-between gap-2 font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                      Room Inspiration &amp; Plant Finder
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Filter specimens by lighting, room size, and pet safety
                    </span>
                  </a>
                  <a
                    href={getRouteHref('journal')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('journal');
                    }}
                    className="p-5 rounded bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col gap-1 group"
                  >
                    <span className="inline-flex items-center justify-between gap-2 font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                      Plant Care &amp; Lighting Guides
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Practical guidance on watering, repotting, and daylight
                    </span>
                  </a>
                </>
              )}
        </div>
      </section>

      <div className="mt-16 border-x border-b border-light-outline-variant rounded overflow-hidden">
        <FaqSection
          faqs={CATALOGUE_FAQS}
          sectionId="catalogue-faq"
          headingId="catalogue-faq-heading"
          intro="Practical answers on pairing indoor plants, planter materials, and botanical home accessories with your lighting and interior style."
          footerLink={
            <a
              href={getRouteHref('enquiry')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('enquiry', 'enquiry-form');
              }}
              className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>Start a Product Enquiry</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          }
          className="rounded-none"
        />
      </div>
    </main>
  );
};
