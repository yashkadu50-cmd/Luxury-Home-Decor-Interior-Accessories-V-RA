import React, { useState } from 'react';
import { ArrowRight, Heart, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORIES,
  COLLECTIONS,
  HOME_BESTSELLERS,
  HOME_NEW_ARRIVALS,
  IMAGES,
  JOURNAL_ARTICLES,
  SPACES,
} from '../data/veraData';
import { HOME_FAQS } from '../data/faqData';
import { Product, ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import { FaqSection } from '../components/FaqSection';
import {
  getCatalogueHref,
  getJournalHref,
  getProductHref,
  getRouteHref,
  handleAnchorClick,
  StaticRouteId,
} from '../utils/navigation';

interface HomePageProps {
  wishlist: string[];
  onToggleWishlist: (name: string) => void;
  onAddToBag: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onOpenFinder: () => void;
  onOpenB2BEnquiry: () => void;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
  onNavigateCatalogue: (category?: ProductCategory, collectionId?: string) => void;
  onNavigateArticle: (slug: string) => void;
}

const SPACE_TABS = ['Living Room', 'Bedroom', 'Balcony', 'Home Office', 'Hospitality Spaces'];

export const HomePage: React.FC<HomePageProps> = ({
  wishlist,
  onToggleWishlist,
  onAddToBag,
  onSelectProduct,
  onOpenFinder,
  onOpenB2BEnquiry,
  onNavigate,
  onNavigateCatalogue,
  onNavigateArticle,
}) => {
  const [activeSpace, setActiveSpace] = useState('Living Room');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const homeSpaces = SPACES.filter((s) => s.showOnHome);
  const homeCollections = COLLECTIONS.filter((c) => c.featuredOnHome);
  const homeArticles = JOURNAL_ARTICLES.filter((a) => a.featuredOnHome);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[75svh] md:min-h-[82vh] flex items-end overflow-hidden bg-charcoal">
        <SafeImage
          src={IMAGES.heroLivingRoom}
          alt="Sunlit luxury minimalist living room interior with modern wood furniture, Monstera, Fiddle Leaf Fig, and matte ceramic planters"
          width={1600}
          height={900}
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/65 to-charcoal/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-5 md:px-8 py-12 sm:py-16 md:py-24">
          <div className="max-w-2xl flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-sand-beige">
              Botanical Lifestyle Showroom
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-warm-ivory uppercase text-balance">
              BRING NATURE HOME.
              <span className="block font-body text-title-md md:text-title-lg font-normal tracking-normal normal-case text-sand-beige mt-2">
                Luxury Home Décor, Indoor Plants &amp; Modern Interiors
              </span>
            </h1>
            <p className="font-body text-body-lg text-warm-ivory/90 max-w-xl text-pretty">
              Discover sculptural indoor plants, stoneware planters, and refined home accessories curated to soften minimalist furniture, catch natural lighting, and elevate modern home interiors.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#bestsellers"
                onClick={(e) => handleAnchorClick(e, 'bestsellers')}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 rounded bg-warm-ivory text-charcoal uppercase transition-colors duration-200 hover:bg-sand-beige whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Explore Plants</span>
              </a>
              <button
                type="button"
                onClick={onOpenFinder}
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 rounded border border-warm-ivory/80 text-warm-ivory bg-charcoal/30 uppercase transition-colors duration-200 hover:bg-warm-ivory hover:text-charcoal whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Find Your Green</span>
              </button>
            </div>
            <nav
              aria-label="Homepage Section Links"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sand-beige"
            >
              <a
                href="#collections"
                onClick={(e) => handleAnchorClick(e, 'collections')}
                className="font-label text-label-sm uppercase underline underline-offset-4 decoration-sand-beige/60 hover:text-warm-ivory hover:decoration-warm-ivory transition-colors"
              >
                Explore Collections
              </a>
              <a
                href="#spaces"
                onClick={(e) => handleAnchorClick(e, 'spaces')}
                className="font-label text-label-sm uppercase underline underline-offset-4 decoration-sand-beige/60 hover:text-warm-ivory hover:decoration-warm-ivory transition-colors"
              >
                Get Inspired
              </a>
              <a
                href="#home-faq"
                onClick={(e) => handleAnchorClick(e, 'home-faq')}
                className="font-label text-label-sm uppercase underline underline-offset-4 decoration-sand-beige/60 hover:text-warm-ivory hover:decoration-warm-ivory transition-colors"
              >
                Read FAQs
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section id="categories" className="scroll-mt-24 max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Catalogue
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Shop by Category: Indoor Plants &amp; Home Accessories
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-2 max-w-md">
            <p className="font-body text-body-md text-light-on-surface-variant md:text-right">
              Six curated categories of luxury home décor essentials—from architectural indoor plants and succulents to matte stoneware planters, terrariums, and brass care accessories.
            </p>
            <a
              href={getRouteHref('catalogue')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateCatalogue('All');
              }}
              className="self-start md:self-end inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>Browse Full Catalogue</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-5 items-stretch">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigateCatalogue(cat.id)}
              className="group text-left flex flex-col bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden hover:border-light-primary transition-colors duration-200"
            >
              <div className="aspect-[3/4] overflow-hidden bg-light-surface-container w-full">
                <SafeImage
                  src={cat.img}
                  alt={cat.alt}
                  fallbackLabel={cat.title}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                />
              </div>
              <div className="p-3 sm:p-4 flex flex-col gap-0.5">
                <h3 className="font-headline text-title-md text-light-on-surface">{cat.title}</h3>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {cat.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. BESTSELLING PLANTS */}
      <section
        id="bestsellers"
        className="scroll-mt-24 border-t border-light-outline-variant bg-light-surface-container-low py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                Signature Specimens
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Bestselling Indoor Plants &amp; Modern Décor
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenFinder}
              className="inline-flex items-center gap-2 text-light-primary hover:text-charcoal transition-colors duration-200 self-start md:self-auto"
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-label text-label-lg uppercase underline underline-offset-4">
                Match a plant to your space
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {HOME_BESTSELLERS.map((plant) => {
              const saved = wishlist.includes(plant.name);
              return (
                <article
                  key={plant.id}
                  className="bg-light-surface border border-light-outline-variant rounded overflow-hidden flex flex-col h-full"
                >
                  <div className="relative aspect-[3/4] bg-light-surface-container overflow-hidden group">
                    <a
                      href={getProductHref(plant.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProduct(plant);
                      }}
                      aria-label={`View ${plant.name} details`}
                      className="block w-full h-full"
                    >
                      <SafeImage
                        src={plant.img}
                        alt={plant.alt}
                        fallbackLabel={plant.name}
                        width={600}
                        height={800}
                        className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                      />
                    </a>
                    {plant.petSafe && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm pointer-events-none">
                        Pet-Friendly
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(plant.name)}
                      aria-label={saved ? `Remove ${plant.name} from wishlist` : `Save ${plant.name} to wishlist`}
                      className="absolute top-3 right-3 w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-light-surface/90 text-light-on-surface flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${saved ? 'fill-current text-light-primary hover:text-light-on-primary' : ''}`}
                        strokeWidth={1.6}
                      />
                    </button>
                  </div>
                  <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                        <h3 className="min-w-0 font-headline text-headline-sm text-light-on-surface">
                          <a
                            href={getProductHref(plant.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectProduct(plant);
                            }}
                            className="text-left hover:text-light-primary transition-colors"
                          >
                            {plant.name}
                          </a>
                        </h3>
                        <span className="font-body text-body-md text-light-on-surface tabular-nums shrink-0">
                          {plant.price}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {plant.light} · {plant.water} · {plant.care} care
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToBag(plant)}
                      className="w-full py-3 px-4 rounded bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-200 font-label text-label-md uppercase"
                    >
                      Add to Enquiry Bag
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. NEW ARRIVALS */}
      <section id="new-arrivals" className="cv-auto scroll-mt-24 max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Seasonal Editions
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              New Arrivals in Plants, Planters &amp; Vessels
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Small-batch specimens, trailing vessels, and hand-sealed ecosystems newly acclimated in our conservatory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {HOME_NEW_ARRIVALS.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col h-full"
            >
              <a
                href={getProductHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProduct(item);
                }}
                aria-label={`View ${item.name} details`}
                className="aspect-[3/4] overflow-hidden bg-light-surface-container group w-full block"
              >
                <SafeImage
                  src={item.img}
                  alt={item.alt}
                  fallbackLabel={item.name}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                />
              </a>
              <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                    <h3 className="min-w-0 font-headline text-headline-sm text-light-on-surface">
                      <a
                        href={getProductHref(item.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectProduct(item);
                        }}
                        className="text-left hover:text-light-primary transition-colors"
                      >
                        {item.name}
                      </a>
                    </h3>
                    <span
                      className={`font-body text-body-md shrink-0 tabular-nums ${
                        item.numericPrice === null ? 'text-light-primary text-body-sm' : 'text-light-on-surface'
                      }`}
                    >
                      {item.price}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                    {item.light} · {item.water} · {item.variant}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToBag(item)}
                  className="w-full py-3 px-4 rounded bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-200 font-label text-label-md uppercase"
                >
                  Add to Enquiry Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. PLANTS FOR EVERY SPACE */}
      <section id="spaces" className="cv-auto scroll-mt-24 bg-light-primary text-light-on-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-sage-green">
                Shop by Space
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
                Room Inspiration &amp; Plants for Every Space
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Room spaces">
              {SPACE_TABS.map((tab) => {
                const active = activeSpace === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveSpace(tab);
                      if (tab === 'Hospitality Spaces') {
                        onNavigate('discovery');
                      }
                    }}
                    className={`min-h-[40px] inline-flex items-center px-4 py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-warm-ivory text-charcoal'
                        : 'border border-warm-ivory/30 text-warm-ivory hover:border-warm-ivory'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {homeSpaces.map((space) => {
              const highlighted = activeSpace === space.name;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => onNavigate('discovery')}
                  className={`group text-left flex flex-col gap-3 transition-opacity ${
                    activeSpace && !highlighted && activeSpace !== 'Hospitality Spaces'
                      ? 'opacity-80 hover:opacity-100'
                      : 'opacity-100'
                  }`}
                >
                  <div
                    className={`aspect-[3/4] rounded overflow-hidden bg-charcoal w-full transition-all ${
                      highlighted ? 'ring-2 ring-warm-ivory/80' : ''
                    }`}
                  >
                    <SafeImage
                      src={space.img}
                      alt={space.alt}
                      fallbackLabel={space.name}
                      width={600}
                      height={800}
                      className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div>
                      <h3 className="font-headline text-headline-sm text-warm-ivory">
                        {space.name}
                      </h3>
                      <p className="font-body text-body-sm text-sand-beige">
                        {space.plantsSummary}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-5 h-5 text-warm-ivory transition-transform group-hover:translate-x-1 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-10 flex justify-start">
            <a
              href={getRouteHref('discovery')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('discovery', 'room-inspiration');
              }}
              className="inline-flex items-center gap-2 font-label text-label-md uppercase text-warm-ivory hover:text-sand-beige underline underline-offset-4 transition-colors"
            >
              <span>Explore All Eight Room Guides</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. CURATED BOTANICAL COLLECTIONS */}
      <section id="collections" className="cv-auto scroll-mt-24 max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Editorial Curations
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Curated Luxury Home Décor &amp; Botanical Collections
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-2 max-w-md">
            <p className="font-body text-body-md text-light-on-surface-variant md:text-right">
              Cohesive groupings of indoor plants, sculptural planters, and home accessories composed for distinct furniture silhouettes, room moods, and lighting conditions.
            </p>
            <a
              href={getRouteHref('collections')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('collections');
              }}
              className="self-start md:self-end inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>View All Seven Collections</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {homeCollections.map((col) => (
            <article
              key={col.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-light-surface-container group">
                <SafeImage
                  src={col.img}
                  alt={col.alt}
                  fallbackLabel={col.title}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {col.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {col.shortDesc}
                  </p>
                </div>
                <a
                  href={getCatalogueHref('All', col.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateCatalogue('All', col.id);
                  }}
                  className="self-start pt-3 inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
                >
                  <span>Explore {col.title}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. PLANT STYLING INSPIRATION & B2B */}
      <section
        id="styling"
        className="cv-auto scroll-mt-24 border-y border-light-outline-variant bg-light-surface-container py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] rounded overflow-hidden bg-light-surface-container-high">
              <SafeImage
                src={IMAGES.stylingInspo}
                alt="Layered matte ivory and sand-beige ceramic planters filled with sculptural indoor greenery against a warm sunlit plaster wall"
                width={600}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Plant Styling Inspiration
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Sculpting Modern Interiors with Foliage, Lighting &amp; Vessels.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Anchor minimalist furniture with odd-numbered trios—pairing a tall focal tree, a mid-height sculptural leaf, and a trailing vine—to soften quiet corners under natural daylight or warm evening lighting. For interior designers, architects, hotels, and commercial spaces, our studio provides bespoke styling and bulk sourcing.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onOpenB2BEnquiry}
                className="px-7 py-3.5 rounded bg-light-primary text-light-on-primary uppercase hover:bg-charcoal transition-colors duration-200 font-label text-label-lg"
              >
                Request B2B Consultation
              </button>
              <a
                href={getRouteHref('story')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('story', 'b2b-services');
                }}
                className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
              >
                <span>Explore Trade &amp; B2B Services</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PLANT CARE TIPS (JOURNAL) */}
      <section id="plant-care" className="cv-auto scroll-mt-24 max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Plant Care Journal
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Plant Care Journal &amp; Lighting Guides
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Practical, field-tested guidance from our botanists on reading soil moisture, understanding indirect light, and seasonal repotting.
            </p>
            <ul className="flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {homeArticles.map((art) => (
                <li key={art.id}>
                  <a
                    href={getJournalHref(art.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateArticle(art.slug);
                    }}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-left group"
                  >
                    <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                      {art.title}
                    </h3>
                    <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                      {art.time}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={getRouteHref('journal')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('journal');
              }}
              className="self-start inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>Explore All Eight Care Guides</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] rounded overflow-hidden bg-light-surface-container">
              <SafeImage
                src={IMAGES.journalWatering}
                alt="Brushed solid brass long-spout watering can hydrating an indoor plant potted in natural terracotta clay"
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. BRAND STORY (ABOUT VÉRA) */}
      <section
        id="our-story"
        className="cv-auto scroll-mt-24 border-t border-light-outline-variant bg-light-surface-container-low py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] rounded overflow-hidden bg-light-surface-container">
              <SafeImage
                src={IMAGES.brandStoryAtelier}
                alt="Warmly lit botanical design studio workbench displaying indoor specimen plants, stoneware vessels, and minimalist home décor"
                width={600}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Our Story
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase text-balance">
              Our Story: A Little More Green. A Lot More Life.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              VÉRA was founded on a quiet conviction: living greenery transforms how a room feels, breathes, and welcomes the people inside it. Every specimen is selected for architectural form and paired with natural-clay or stoneware vessels crafted to age gracefully alongside your home.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Rather than automated checkouts, every VÉRA order begins with a conversation—ensuring the plants you bring home are matched to your light, your rhythm, and your space.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href={getRouteHref('story')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('story');
                }}
                className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={getRouteHref('enquiry')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('enquiry', 'enquiry-form');
                }}
                className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline underline-offset-4"
              >
                <span>Start a Personal Enquiry</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection
        faqs={HOME_FAQS}
        sectionId="home-faq"
        headingId="home-faq-heading"
        intro="Guidance on choosing indoor plants, pairing ceramic planters with minimalist furniture, matching greenery to room lighting, and beginning a VÉRA enquiry."
        footerLink={
          <a
            href={getRouteHref('enquiry')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('enquiry', 'enquiry-form');
            }}
            className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
          >
            <span>Ask Our Botanical Team</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        }
      />

      {/* 11. NEWSLETTER SUBSCRIPTION */}
      <section id="newsletter" className="cv-auto scroll-mt-24 border-t border-light-outline-variant py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center flex flex-col items-center gap-6">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            Botanical Dispatch
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Seasonal Home Décor Arrivals &amp; Botanical Care Notes
          </h2>
          <form onSubmit={handleNewsletter} className="w-full max-w-md flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email address for newsletter"
              className="flex-1 min-h-[44px] px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[44px] px-7 py-3 rounded bg-light-primary text-light-on-primary uppercase hover:bg-charcoal transition-colors duration-200 font-label text-label-lg whitespace-nowrap shrink-0"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="font-body text-body-sm text-success">
              Thank you. You are subscribed to VÉRA seasonal botanical dispatches.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
