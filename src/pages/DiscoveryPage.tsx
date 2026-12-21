import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FINDER_PLANTS, SPACES } from '../data/veraData';
import { DISCOVERY_FAQS } from '../data/faqData';
import { Product, ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import { FaqSection } from '../components/FaqSection';
import {
  getCatalogueHref,
  getProductHref,
  getRouteHref,
  handleAnchorClick,
  StaticRouteId,
} from '../utils/navigation';

interface DiscoveryPageProps {
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
  onNavigateCatalogue: (category?: ProductCategory, collectionId?: string) => void;
}

export const DiscoveryPage: React.FC<DiscoveryPageProps> = ({
  onSelectProduct,
  onAddToBag,
  onNavigate,
  onNavigateCatalogue,
}) => {
  const [light, setLight] = useState('Any');
  const [care, setCare] = useState('Any');
  const [size, setSize] = useState('Any');
  const [plantType, setPlantType] = useState('Any');
  const [petSafeOnly, setPetSafeOnly] = useState(false);

  const matches = useMemo(
    () =>
      FINDER_PLANTS.filter(
        (x) =>
          (light === 'Any' || x.lightLevel === light) &&
          (care === 'Any' || x.care === care) &&
          (size === 'Any' || x.size === size) &&
          (plantType === 'Any' || x.plantType === plantType) &&
          (!petSafeOnly || x.petSafe)
      ),
    [light, care, size, plantType, petSafeOnly]
  );

  return (
    <main className="flex-1">
      {/* Signature Feature: FIND YOUR PLANT */}
      <section
        id="plant-finder"
        className="scroll-mt-24 max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16 border-b border-light-outline-variant"
      >
        <div className="flex flex-col gap-3 max-w-2xl mb-10">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            Signature Discovery Tool
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            Indoor Plant Finder for Modern Interiors
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Match architectural indoor plants to your room&apos;s natural lighting, minimalist furniture scale, care rhythm, foliage texture, and verified pet safety.
          </p>
          <nav
            aria-label="Discovery Section Links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2"
          >
            <a
              href="#room-inspiration"
              onClick={(e) => handleAnchorClick(e, 'room-inspiration')}
              className="font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
            >
              Get Inspired
            </a>
            <a
              href="#discovery-faq"
              onClick={(e) => handleAnchorClick(e, 'discovery-faq')}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4"
            >
              Lighting &amp; Styling FAQs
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

        <h2 className="font-headline text-headline-sm text-light-on-surface mb-4">
          Filter by Lighting, Room Size &amp; Care
        </h2>

        <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-4 sm:p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 mb-10">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md uppercase text-light-on-surface">Sunlight</span>
            <select
              value={light}
              onChange={(e) => setLight(e.target.value)}
              className="min-h-[44px] px-3 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:outline-none"
            >
              <option value="Any">Any Sunlight</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="Bright">Bright</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md uppercase text-light-on-surface">
              Maintenance
            </span>
            <select
              value={care}
              onChange={(e) => setCare(e.target.value)}
              className="min-h-[44px] px-3 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:outline-none"
            >
              <option value="Any">Any Preference</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md uppercase text-light-on-surface">
              Space Size
            </span>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="min-h-[44px] px-3 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:outline-none"
            >
              <option value="Any">Any Space</option>
              <option value="Small">Small</option>
              <option value="Medium">Medium</option>
              <option value="Large">Large</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md uppercase text-light-on-surface">
              Plant Type
            </span>
            <select
              value={plantType}
              onChange={(e) => setPlantType(e.target.value)}
              className="min-h-[44px] px-3 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:outline-none"
            >
              <option value="Any">Any Type</option>
              <option value="Decorative">Decorative</option>
              <option value="Airy foliage">Airy foliage</option>
              <option value="Flowering">Flowering</option>
            </select>
          </label>
          <div className="flex flex-col justify-end">
            <label className="min-h-[44px] inline-flex items-center gap-2.5 px-3 py-2.5 rounded bg-light-surface border border-light-outline-variant cursor-pointer">
              <input
                type="checkbox"
                checked={petSafeOnly}
                onChange={(e) => setPetSafeOnly(e.target.checked)}
                className="rounded border-light-outline text-light-primary focus:ring-light-primary w-4 h-4 accent-forest-green"
              />
              <span className="font-body text-body-sm text-light-on-surface">
                Verified Pet-Friendly
              </span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {matches.length > 0 ? (
            matches.map((m) => (
              <article
                key={m.id}
                className="bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col h-full"
              >
                <a
                  href={getProductHref(m.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProduct(m);
                  }}
                  aria-label={`View ${m.name} details`}
                  className="relative aspect-[3/4] bg-light-surface-container overflow-hidden group w-full block"
                >
                  <SafeImage
                    src={m.img}
                    alt={m.alt}
                    fallbackLabel={m.name}
                    width={600}
                    height={800}
                    className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                  />
                  {m.petSafe && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                      Verified Pet-Friendly
                    </span>
                  )}
                </a>
                <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                      <h3 className="min-w-0 font-headline text-headline-sm text-light-on-surface">
                        <a
                          href={getProductHref(m.id)}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectProduct(m);
                          }}
                          className="text-left hover:text-light-primary transition-colors"
                        >
                          {m.name}
                        </a>
                      </h3>
                      <span className="font-body text-body-md tabular-nums shrink-0">{m.price}</span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {m.lightLevel} light · {m.water} · {m.care}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToBag(m)}
                    className="w-full min-h-[42px] py-2.5 px-3 rounded bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary font-label text-label-sm uppercase transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full py-10 flex flex-col items-center gap-3 text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                No plants match that exact combination. Try adjusting one filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLight('Any');
                  setCare('Any');
                  setSize('Any');
                  setPlantType('Any');
                  setPetSafeOnly(false);
                }}
                className="font-label text-label-sm uppercase text-light-primary underline underline-offset-4"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SHOP BY SPACE (8 ROOM CATEGORIES) */}
      <section
        id="room-inspiration"
        className="scroll-mt-24 max-w-7xl mx-auto px-5 md:px-8 py-16"
      >
        <div className="flex flex-col gap-2 mb-10">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            Room Curation
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Room Inspiration: Shop by Space
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
            Explore eight curated interior settings—from sunlit living rooms anchored by minimalist furniture to calm bedrooms, humid bathrooms, modern workspaces, and boutique hospitality lobbies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SPACES.map((space) => (
            <article
              key={space.id}
              className="bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden bg-light-surface-container">
                <SafeImage
                  src={space.img}
                  alt={space.alt}
                  fallbackLabel={space.name}
                  width={600}
                  height={800}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex flex-col gap-1.5 flex-1">
                <h3 className="font-headline text-headline-sm text-light-on-surface">{space.name}</h3>
                <p className="font-label text-label-sm text-light-primary">
                  {space.plantsSummary}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant pt-0.5">
                  {space.roomNote}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-light-outline-variant flex flex-wrap gap-x-8 gap-y-3">
          <a
            href={getCatalogueHref('Indoor Plants')}
            onClick={(e) => {
              e.preventDefault();
              onNavigateCatalogue('Indoor Plants');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
          >
            <span>Browse Indoor Plants</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a
            href={getCatalogueHref('Planters')}
            onClick={(e) => {
              e.preventDefault();
              onNavigateCatalogue('Planters');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline underline-offset-4"
          >
            <span>Pair With Planters</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a
            href={getRouteHref('journal')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('journal');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline underline-offset-4"
          >
            <span>Read Plant Care Guides</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </section>

      <FaqSection
        faqs={DISCOVERY_FAQS}
        sectionId="discovery-faq"
        headingId="discovery-faq-heading"
        intro="Answers to common questions on evaluating room lighting, choosing pet-friendly indoor plants, and styling greenery across modern interiors."
        footerLink={
          <a
            href={getRouteHref('enquiry')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('enquiry', 'enquiry-form');
            }}
            className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
          >
            <span>Request Styling Guidance</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        }
      />
    </main>
  );
};
