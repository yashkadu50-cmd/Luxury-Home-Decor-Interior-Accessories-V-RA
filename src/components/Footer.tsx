import React from 'react';
import { ProductCategory } from '../types';
import { getCatalogueHref, getRouteHref, StaticRouteId } from '../utils/navigation';

interface FooterProps {
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
  onNavigateCatalogue: (category?: ProductCategory, collectionSlug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onNavigateCatalogue }) => {
  const handleRoute = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: StaticRouteId,
    sectionId?: string
  ) => {
    event.preventDefault();
    onNavigate(route, sectionId);
  };

  const handleCategory = (
    event: React.MouseEvent<HTMLAnchorElement>,
    category: ProductCategory,
    collectionSlug?: string
  ) => {
    event.preventDefault();
    onNavigateCatalogue(category, collectionSlug);
  };

  return (
    <footer className="bg-charcoal text-warm-ivory py-14 border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        <div className="flex flex-col gap-3">
          <a
            href={getRouteHref('home')}
            onClick={(e) => handleRoute(e, 'home')}
            className="self-start font-display text-headline-md tracking-widest uppercase text-warm-ivory"
          >
            VÉRA
          </a>
          <p className="font-body text-body-sm text-sand-beige">Bring Nature Home.</p>
        </div>

        <nav aria-label="Catalogue Links" className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-sand-beige mb-1">Collections</span>
          <a
            href={getCatalogueHref('Indoor Plants')}
            onClick={(e) => handleCategory(e, 'Indoor Plants')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Indoor Plants
          </a>
          <a
            href={getCatalogueHref('All', 'living-room')}
            onClick={(e) => handleCategory(e, 'All', 'living-room')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Living Room
          </a>
          <a
            href={getCatalogueHref('All', 'bedroom')}
            onClick={(e) => handleCategory(e, 'All', 'bedroom')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Bedroom
          </a>
          <a
            href={getCatalogueHref('All', 'lighting')}
            onClick={(e) => handleCategory(e, 'All', 'lighting')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Lighting &amp; Daylight
          </a>
          <a
            href={getCatalogueHref('Planters')}
            onClick={(e) => handleCategory(e, 'Planters')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Planters &amp; Vessels
          </a>
          <a
            href={getCatalogueHref('Accessories')}
            onClick={(e) => handleCategory(e, 'Accessories')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Home Accessories
          </a>
        </nav>

        <nav aria-label="Services and Guides" className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-sand-beige mb-1">Services</span>
          <a
            href={getRouteHref('collections')}
            onClick={(e) => handleRoute(e, 'collections')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Explore Collections
          </a>
          <a
            href={getRouteHref('discovery')}
            onClick={(e) => handleRoute(e, 'discovery', 'room-inspiration')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Room Inspiration &amp; Finder
          </a>
          <a
            href={getRouteHref('story')}
            onClick={(e) => handleRoute(e, 'story', 'b2b-services')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            About &amp; B2B Services
          </a>
          <a
            href={getRouteHref('journal')}
            onClick={(e) => handleRoute(e, 'journal')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Plant Care Journal
          </a>
        </nav>

        <nav aria-label="Showroom and Enquiry" className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-sand-beige mb-1">Showroom</span>
          <a
            href={getRouteHref('enquiry')}
            onClick={(e) => handleRoute(e, 'enquiry')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Review Enquiry Cart
          </a>
          <a
            href={getRouteHref('contact')}
            onClick={(e) => handleRoute(e, 'contact', 'enquiry-form')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Contact Our Studio
          </a>
          <a
            href={getRouteHref('home')}
            onClick={(e) => handleRoute(e, 'home', 'home-faq')}
            className="self-start py-1 sm:py-0 font-body text-body-sm text-warm-ivory/80 hover:text-warm-ivory transition-colors"
          >
            Frequently Asked Questions
          </a>
          <p className="font-body text-body-sm text-warm-ivory/60 mt-2">© 2026 VÉRA Botanical</p>
        </nav>
      </div>
    </footer>
  );
};
