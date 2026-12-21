import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/veraData';
import { STORY_FAQS } from '../data/faqData';
import { SafeImage } from '../components/SafeImage';
import { FaqSection } from '../components/FaqSection';
import { getRouteHref, handleAnchorClick, StaticRouteId } from '../utils/navigation';

interface StoryPageProps {
  onStartB2BEnquiry: () => void;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
}

const B2B_PARTNERS = [
  'Interior Designers',
  'Architects',
  'Offices & Studios',
  'Hotels & Hospitality',
  'Restaurants',
  'Commercial Properties',
];

export const StoryPage: React.FC<StoryPageProps> = ({ onStartB2BEnquiry, onNavigate }) => {
  return (
    <main className="flex-1">
      {/* ABOUT VÉRA */}
      <section
        id="about-vera"
        className="scroll-mt-24 max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-light-outline-variant"
      >
        <div className="lg:col-span-5 aspect-[3/4] rounded overflow-hidden bg-light-surface-container">
          <SafeImage
            src={IMAGES.brandStoryAtelier}
            alt="Interior view of the VÉRA botanical design atelier workbench displaying potted indoor plants and hand-thrown stoneware vessels"
            width={600}
            height={800}
            priority
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 flex flex-col gap-6">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            About VÉRA
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase text-balance">
            A LITTLE MORE GREEN. A LOT MORE LIFE.
            <span className="block font-body text-title-md md:text-title-lg font-normal tracking-normal normal-case text-earth-brown mt-2">
              Our Story in Luxury Home Décor &amp; Modern Interiors
            </span>
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            VÉRA is a botanical lifestyle showroom founded on the belief that greenery makes every interior more welcoming, grounded, and connected to the natural world.
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            We curate architectural indoor plants, hand-finished stoneware, aged terracotta planters, living terrariums, and brass home accessories—guiding each client through natural lighting assessment, pairing with minimalist furniture, and seasonal plant care.
          </p>
          <nav
            aria-label="Story Section Links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1"
          >
            <a
              href="#b2b-services"
              onClick={(e) => handleAnchorClick(e, 'b2b-services')}
              className="font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
            >
              B2B &amp; Trade Services
            </a>
            <a
              href="#story-faq"
              onClick={(e) => handleAnchorClick(e, 'story-faq')}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4"
            >
              Studio FAQs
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
      </section>

      {/* B2B & PROFESSIONAL SERVICES */}
      <section
        id="b2b-services"
        className="scroll-mt-24 bg-light-primary text-light-on-primary py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-sage-green">
              B2B &amp; Professional Services
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-warm-ivory text-balance">
              B2B Home Décor, Furniture &amp; Botanical Installations
            </h2>
            <p className="font-body text-body-lg text-warm-ivory/90">
              Our botanical studio partners with interior designers, architects, corporate offices, hotels, restaurants, and commercial properties to curate indoor plants, mineral planters, and home accessories aligned with each project&apos;s furniture layout and architectural lighting.
            </p>
            <div className="pt-2 flex flex-col gap-3">
              <h3 className="font-label text-label-sm uppercase text-sage-green">
                Interior Studios &amp; Commercial Spaces We Serve
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-body-sm text-sand-beige">
                {B2B_PARTNERS.map((partner) => (
                  <span key={partner}>· {partner}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={getRouteHref('enquiry')}
                onClick={(e) => {
                  e.preventDefault();
                  onStartB2BEnquiry();
                }}
                className="w-full sm:w-auto text-center min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 rounded bg-warm-ivory text-charcoal font-label text-label-lg uppercase hover:bg-sand-beige transition-colors"
              >
                Start a B2B / Bulk Enquiry
              </a>
              <a
                href={getRouteHref('discovery')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('discovery', 'room-inspiration');
                }}
                className="inline-flex items-center gap-2 font-label text-label-md uppercase text-warm-ivory hover:text-sand-beige underline underline-offset-4 transition-colors"
              >
                <span>Get Inspired by Space</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 aspect-[3/4] rounded overflow-hidden bg-charcoal">
            <SafeImage
              src={IMAGES.spaceHospitality}
              alt="Luxury boutique hospitality lobby featuring modern lounge furniture, warm ambient lighting, and tall indoor trees in stone planters"
              width={600}
              height={800}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <FaqSection
        faqs={STORY_FAQS}
        sectionId="story-faq"
        headingId="story-faq-heading"
        intro="Learn how VÉRA collaborates with homeowners, interior designers, architects, and hospitality spaces on consultation-led botanical styling."
        footerLink={
          <a
            href={getRouteHref('enquiry')}
            onClick={(e) => {
              e.preventDefault();
              onStartB2BEnquiry();
            }}
            className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
          >
            <span>Start a Studio Consultation</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        }
      />
    </main>
  );
};
