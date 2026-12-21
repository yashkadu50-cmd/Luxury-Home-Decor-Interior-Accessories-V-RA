import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, JOURNAL_ARTICLES } from '../data/veraData';
import { ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import {
  getCatalogueHref,
  getJournalHref,
  getRouteHref,
  handleAnchorClick,
  StaticRouteId,
} from '../utils/navigation';

interface JournalPageProps {
  onNavigateArticle: (slug: string) => void;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
  onNavigateCatalogue: (category?: ProductCategory) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  onNavigateArticle,
  onNavigate,
  onNavigateCatalogue,
}) => {
  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-5 md:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-12 border-b border-light-outline-variant mb-12">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            Botanical Education
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            Plant Care Journal &amp; Interior Lighting Guides
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Eight field-tested guides from our horticulturalists—covering foundational care, watering rhythm, indirect interior lighting, seasonal repotting, and styling indoor plants alongside minimalist furniture and stoneware home accessories.
          </p>
          <nav
            aria-label="Journal Section Links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1"
          >
            <a
              href="#care-guides"
              onClick={(e) => handleAnchorClick(e, 'care-guides')}
              className="font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
            >
              Browse All Eight Guides
            </a>
            <a
              href={getRouteHref('discovery')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('discovery', 'room-inspiration');
              }}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4"
            >
              Get Inspired by Room
            </a>
          </nav>
        </div>
        <div className="lg:col-span-6 aspect-[4/3] rounded overflow-hidden bg-light-surface-container">
          <SafeImage
            src={IMAGES.journalWatering}
            alt="Brushed solid brass watering can nourishing an indoor plant in a warm unglazed terracotta planter under soft daylight"
            width={800}
            height={600}
            priority
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div
        id="care-guides"
        className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
      >
        {JOURNAL_ARTICLES.map((article) => (
          <article
            key={article.id}
            className="bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col h-full"
          >
            <a
              href={getJournalHref(article.slug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateArticle(article.slug);
              }}
              className="aspect-[4/3] bg-light-surface-container overflow-hidden w-full block group"
            >
              <SafeImage
                src={article.img}
                alt={article.alt}
                fallbackLabel={article.title}
                width={800}
                height={600}
                className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
              />
            </a>
            <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {article.time}
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  <a
                    href={getJournalHref(article.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateArticle(article.slug);
                    }}
                    className="hover:text-light-primary transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {article.summary}
                </p>
              </div>
              <a
                href={getJournalHref(article.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateArticle(article.slug);
                }}
                className="self-start inline-flex items-center min-h-[40px] font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4 pt-1"
              >
                Read Guide
              </a>
            </div>
          </article>
        ))}
      </div>

      <section
        aria-label="Related Care and Catalogue Links"
        className="mt-14 pt-10 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4"
      >
        <p className="font-body text-body-md text-light-on-surface-variant">
          Explore the plant care accessories, stoneware planters, and curated collections featured in our guides.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={getCatalogueHref('Accessories')}
            onClick={(e) => {
              e.preventDefault();
              onNavigateCatalogue('Accessories');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
          >
            <span>Care Accessories</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a
            href={getRouteHref('collections')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('collections');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-on-surface hover:text-light-primary hover:underline underline-offset-4"
          >
            <span>Explore Collections</span>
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
            <span>Ask Our Botanical Team</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
};
