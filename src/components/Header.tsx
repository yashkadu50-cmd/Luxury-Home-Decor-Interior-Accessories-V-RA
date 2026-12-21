import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/veraData';
import { getProductHref, getRouteHref, StaticRouteId } from '../utils/navigation';
import { Product, RouteId } from '../types';

interface HeaderProps {
  route: RouteId;
  onNavigate: (route: StaticRouteId) => void;
  bagCount: number;
  wishlistCount: number;
  onOpenBag: () => void;
  onOpenWishlist: () => void;
  onSelectProduct: (product: Product) => void;
}

const NAV_ITEMS: { id: StaticRouteId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'catalogue', label: 'Shop Plants' },
  { id: 'collections', label: 'Collections' },
  { id: 'journal', label: 'Plant Care' },
  { id: 'story', label: 'Our Story' },
];

const ALL_SEARCHABLE: Product[] = ALL_PRODUCTS;

export const Header: React.FC<HeaderProps> = ({
  route,
  onNavigate,
  bagCount,
  wishlistCount,
  onOpenBag,
  onOpenWishlist,
  onSelectProduct,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  const trimmed = query.trim().toLowerCase();
  const hits = useMemo(
    () =>
      trimmed
        ? ALL_SEARCHABLE.filter(
            (p) =>
              p.name.toLowerCase().includes(trimmed) ||
              p.cat.toLowerCase().includes(trimmed) ||
              p.light.toLowerCase().includes(trimmed)
          ).slice(0, 8)
        : [],
    [trimmed]
  );

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-xs border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 h-20 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Brand Mark */}
        <a
          href={getRouteHref('home')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
            setMobileMenuOpen(false);
          }}
          className="font-display text-[22px] sm:text-headline-md tracking-widest text-light-on-surface uppercase whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          VÉRA
        </a>

        {/* Primary Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active =
              route === item.id || (item.id === 'journal' && route === 'journal-article');
            return (
              <a
                key={item.id}
                href={getRouteHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`font-label text-label-md uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  active
                    ? 'text-light-primary underline underline-offset-4'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5 md:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search botanical catalogue"
            aria-expanded={searchOpen}
            className="inline-flex items-center justify-center gap-1.5 min-w-10 min-h-10 px-2 sm:px-2.5 py-2 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden xl:inline font-label text-label-md uppercase">Search</span>
          </button>

          <a
            href={getRouteHref('discovery')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('discovery');
            }}
            aria-label="Open Plant Finder and Room Inspiration"
            className={`hidden sm:inline-flex items-center justify-center gap-1.5 min-w-10 min-h-10 px-2.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
              route === 'discovery'
                ? 'bg-light-surface-container text-light-primary'
                : 'text-light-on-surface hover:bg-light-surface-container'
            }`}
          >
            <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden xl:inline font-label text-label-md uppercase">Finder</span>
          </a>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Saved wishlist (${wishlistCount})`}
            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 min-w-10 min-h-10 px-2 sm:px-2.5 py-2 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
          >
            <Heart
              className={`w-[18px] h-[18px] ${wishlistCount > 0 ? 'fill-light-primary text-light-primary' : ''}`}
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span className="font-label text-label-sm tabular-nums text-light-primary">
              {wishlistCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-10 px-2.5 sm:px-3.5 md:px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden sm:inline font-label text-label-md uppercase">Enquiry Bag</span>
            <span className="font-label text-label-sm tabular-nums">({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-light-surface-container text-light-on-surface shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 py-4 flex items-center gap-3">
            <Search className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plants, planters, terrariums, or light conditions..."
              aria-label="Search botanical catalogue"
              className="w-full min-w-0 bg-transparent border-0 text-base sm:text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary whitespace-nowrap shrink-0 min-h-9 px-1.5"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-light-surface-container text-light-on-surface-variant shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {trimmed && (
            <div className="max-w-7xl mx-auto px-5 md:px-8 pb-4 flex flex-wrap gap-2.5">
              {hits.length > 0 ? (
                hits.map((item) => (
                  <a
                    key={item.id}
                    href={getProductHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProduct(item);
                      setSearchOpen(false);
                    }}
                    className="px-3.5 py-1.5 rounded-full bg-light-surface border border-light-outline-variant hover:border-light-primary font-body text-body-sm text-light-on-surface transition-colors flex items-center gap-1.5"
                  >
                    <span>{item.name}</span>
                    <span className="text-light-on-surface-variant">·</span>
                    <span className="tabular-nums text-light-primary">{item.price}</span>
                  </a>
                ))
              ) : (
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  No matching specimens found.
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 sm:px-5 py-4 flex flex-col gap-1 max-h-[calc(100dvh-5rem)] overflow-y-auto"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              route === item.id || (item.id === 'journal' && route === 'journal-article');
            return (
              <a
                key={item.id}
                href={getRouteHref(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                aria-current={route === item.id ? 'page' : undefined}
                className={`text-left py-3 px-2.5 min-h-[44px] flex items-center font-label text-label-md uppercase transition-colors ${
                  active
                    ? 'text-light-primary font-medium'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={getRouteHref('discovery')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('discovery');
              setMobileMenuOpen(false);
            }}
            className="text-left py-3 px-2.5 min-h-[44px] flex items-center font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-primary"
          >
            Find Your Plant
          </a>
          <a
            href={getRouteHref('enquiry')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('enquiry');
              setMobileMenuOpen(false);
            }}
            className="text-left py-3 px-2.5 min-h-[44px] flex items-center font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-primary"
          >
            Enquiry Bag ({bagCount})
          </a>
          <a
            href={getRouteHref('contact')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
              setMobileMenuOpen(false);
            }}
            className="text-left py-3 px-2.5 min-h-[44px] flex items-center font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-primary"
          >
            Contact Our Studio
          </a>
        </nav>
      )}
    </header>
  );
};
