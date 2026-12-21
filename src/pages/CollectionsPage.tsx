import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/veraData';
import { ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import {
  getCatalogueHref,
  getRouteHref,
  handleAnchorClick,
  StaticRouteId,
} from '../utils/navigation';

interface CollectionsPageProps {
  onExploreCollection: (category: ProductCategory, collectionId: string) => void;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  onExploreCollection,
  onNavigate,
}) => {
  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-5 md:px-8 py-12 md:py-16">
      <div className="flex flex-col gap-3 max-w-3xl pb-10 border-b border-light-outline-variant mb-12">
        <span className="font-label text-label-md uppercase text-light-on-surface-variant">
          Editorial Curations
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
          Luxury Home Décor &amp; Botanical Collections
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Seven signature botanical worlds pairing architectural indoor plants with matte stoneware, terracotta, and mineral planters curated to complement minimalist furniture, natural lighting, and modern home interiors.
        </p>
        <nav
          aria-label="Jump to Collection"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3"
        >
          {COLLECTIONS.map((col) => (
            <a
              key={col.id}
              href={`#collection-${col.id}`}
              onClick={(e) => handleAnchorClick(e, `collection-${col.id}`)}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 transition-colors"
            >
              {col.title.replace(/^The\s+/i, '').replace(/\s+Collection$/i, '')}
            </a>
          ))}
        </nav>
      </div>

      <div id="collections-list" className="scroll-mt-24 flex flex-col gap-16">
        {COLLECTIONS.map((col, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={col.id}
              id={`collection-${col.id}`}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div
                className={`lg:col-span-6 aspect-[4/3] rounded overflow-hidden bg-light-surface-container ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <SafeImage
                  src={col.img}
                  alt={col.alt}
                  fallbackLabel={col.title}
                  width={800}
                  height={600}
                  priority={idx === 0}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className={`lg:col-span-6 flex flex-col gap-4 ${
                  reversed ? 'lg:order-1' : ''
                }`}
              >
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  {col.number}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  {col.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {col.fullDesc}
                </p>
                <a
                  href={getCatalogueHref('All', col.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onExploreCollection('All', col.id);
                  }}
                  className="self-start max-w-full min-h-[44px] px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-md uppercase hover:bg-charcoal transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore {col.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <section
        aria-label="Related Destinations"
        className="mt-16 pt-10 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4"
      >
        <p className="font-body text-body-md text-light-on-surface-variant">
          Looking to match a botanical collection to your room lighting or request a curated quote?
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={getRouteHref('discovery')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('discovery', 'room-inspiration');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
          >
            <span>Get Inspired by Room</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a
            href={getRouteHref('catalogue')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catalogue');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline underline-offset-4"
          >
            <span>Browse Full Catalogue</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a
            href={getRouteHref('enquiry')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('enquiry', 'enquiry-form');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline underline-offset-4"
          >
            <span>Request a Bespoke Quote</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
};
