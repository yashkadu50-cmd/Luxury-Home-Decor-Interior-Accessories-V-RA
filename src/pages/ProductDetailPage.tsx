import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Heart } from 'lucide-react';
import { ALL_PRODUCTS, COLLECTIONS, SPACES } from '../data/veraData';
import { Product, ProductCategory } from '../types';
import { SafeImage } from '../components/SafeImage';
import {
  getCatalogueHref,
  getProductHref,
  getRouteHref,
  StaticRouteId,
} from '../utils/navigation';

interface ProductDetailPageProps {
  product: Product | null;
  lastCollectionId: string | null;
  wishlist: string[];
  onToggleWishlist: (name: string) => void;
  onAddToBag: (product: Product, note?: string, openDrawer?: boolean) => void;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
  onNavigateCatalogue: (category?: ProductCategory, collectionId?: string) => void;
  onSelectProduct: (product: Product) => void;
}

interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  lastCollectionId,
  wishlist,
  onToggleWishlist,
  onAddToBag,
  onNavigate,
  onNavigateCatalogue,
  onSelectProduct,
}) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [note, setNote] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setNote('');
    setAddedFeedback(false);
  }, [product?.id]);

  // Identify matching collection (prefer last collection navigated from, fallback to product's first)
  const activeCollection = useMemo(() => {
    if (!product) return null;
    if (lastCollectionId && product.collections.includes(lastCollectionId)) {
      return COLLECTIONS.find((c) => c.id === lastCollectionId) ?? null;
    }
    const firstColId = product.collections[0];
    return firstColId ? COLLECTIONS.find((c) => c.id === firstColId) ?? null : null;
  }, [product, lastCollectionId]);

  // Deduplicated authentic gallery images: primary product photo + matching collection/space lifestyle scenes
  const gallery = useMemo<GalleryImage[]>(() => {
    if (!product) return [];
    const seen = new Set<string>([product.img]);
    const items: GalleryImage[] = [
      {
        src: product.img,
        alt: product.alt,
        label: product.name,
      },
    ];

    if (activeCollection && !seen.has(activeCollection.img)) {
      seen.add(activeCollection.img);
      items.push({
        src: activeCollection.img,
        alt: activeCollection.alt,
        label: `${activeCollection.title} styling`,
      });
    }

    for (const spaceName of product.spaces) {
      const space = SPACES.find((s) => s.name === spaceName);
      if (space && !seen.has(space.img) && items.length < 3) {
        seen.add(space.img);
        items.push({
          src: space.img,
          alt: space.alt,
          label: `${space.name} inspiration`,
        });
      }
    }

    return items;
  }, [product, activeCollection]);

  // Related products from same category or collection
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = ALL_PRODUCTS.filter(
      (p) => p.id !== product.id && p.cat === product.cat
    );
    const sameCollection = ALL_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.cat !== product.cat &&
        p.collections.some((c) => product.collections.includes(c))
    );
    return [...sameCategory, ...sameCollection].slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <main className="flex-1 max-w-4xl mx-auto w-full px-5 md:px-8 py-20 text-center flex flex-col items-center gap-6">
        <span className="font-label text-label-md uppercase text-light-on-surface-variant">
          Product Not Found
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
          We Could Not Locate That Piece
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          The product URL may have changed or been removed. Browse our full botanical catalogue or explore our curated collections to continue discovering VÉRA.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={getRouteHref('catalogue')}
            onClick={(e) => {
              e.preventDefault();
              onNavigateCatalogue('All');
            }}
            className="px-7 py-3.5 rounded bg-light-primary text-light-on-primary font-label text-label-md uppercase hover:bg-charcoal transition-colors"
          >
            Browse Catalogue
          </a>
          <a
            href={getRouteHref('collections')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('collections');
            }}
            className="px-7 py-3.5 rounded border border-light-outline-variant text-light-on-surface font-label text-label-md uppercase hover:border-light-primary transition-colors"
          >
            Explore Collections
          </a>
        </div>
      </main>
    );
  }

  const saved = wishlist.includes(product.name);
  const currentImage = gallery[selectedImageIdx] ?? gallery[0];
  const showPetBadge =
    product.petSafe &&
    (product.cat === 'Indoor Plants' ||
      product.cat === 'Hanging Plants' ||
      product.cat === 'Succulents & Cacti');

  const handleBackToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (activeCollection) {
      onNavigateCatalogue('All', activeCollection.id);
    } else {
      onNavigateCatalogue(product.cat);
    }
  };

  const handleAddEnquiry = () => {
    onAddToBag(product, note.trim(), true);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2200);
  };

  const handleRequestQuote = () => {
    onAddToBag(product, note.trim(), false);
    onNavigate('enquiry', 'enquiry-form');
  };

  // Extract dimension / material details cleanly from product.spec & product.variant
  const specParts = product.spec.split('·').map((part) => part.trim()).filter(Boolean);

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-5 md:px-8 py-8 md:py-14">
      {/* Breadcrumb & Back to Collection */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-light-outline-variant mb-10">
        <nav aria-label="Breadcrumb" className="min-w-0 flex flex-wrap items-center gap-1.5 text-body-sm">
          <a
            href={getRouteHref('home')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-body text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-light-on-surface-variant/60 shrink-0" aria-hidden="true" />
          <a
            href={getRouteHref('collections')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('collections');
            }}
            className="font-body text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Collections
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-light-on-surface-variant/60 shrink-0" aria-hidden="true" />
          <a
            href={getCatalogueHref(product.cat)}
            onClick={(e) => {
              e.preventDefault();
              onNavigateCatalogue(product.cat);
            }}
            className="font-body text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            {product.cat}
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-light-on-surface-variant/60 shrink-0" aria-hidden="true" />
          <span aria-current="page" className="font-body text-light-on-surface">
            {product.name}
          </span>
        </nav>

        <a
          href={
            activeCollection
              ? getCatalogueHref('All', activeCollection.id)
              : getCatalogueHref(product.cat)
          }
          onClick={handleBackToCollection}
          className="self-start sm:self-auto max-w-full inline-flex items-center gap-2 font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <span>
            {activeCollection ? `Back to ${activeCollection.title}` : `Back to ${product.cat}`}
          </span>
        </a>
      </div>

      {/* Primary Two-Column Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative aspect-[4/5] rounded overflow-hidden bg-light-surface-container border border-light-outline-variant">
            <SafeImage
              src={currentImage.src}
              alt={currentImage.alt}
              fallbackLabel={product.name}
              width={800}
              height={1000}
              priority
              className="w-full h-full object-cover"
            />
            {showPetBadge && (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                Pet-Friendly
              </span>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="grid grid-cols-3 gap-3" role="group" aria-label="Product gallery views">
              {gallery.map((img, idx) => {
                const active = idx === selectedImageIdx;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View ${img.label}`}
                    aria-pressed={active}
                    className={`aspect-[4/3] rounded overflow-hidden bg-light-surface-container border transition-colors ${
                      active
                        ? 'border-light-primary ring-1 ring-light-primary'
                        : 'border-light-outline-variant hover:border-light-primary/60'
                    }`}
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.alt}
                      fallbackLabel={img.label}
                      width={320}
                      height={240}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Details & Enquiry */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <a
                href={getCatalogueHref(product.cat)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCatalogue(product.cat);
                }}
                className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                {product.cat}
              </a>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.name)}
                aria-label={
                  saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
                }
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-light-outline-variant hover:border-light-primary text-light-on-surface transition-colors shrink-0"
              >
                <Heart
                  className={`w-4 h-4 ${saved ? 'fill-light-primary text-light-primary' : ''}`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="font-label text-label-sm uppercase">
                  {saved ? 'Saved' : 'Save'}
                </span>
              </button>
            </div>

            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              {product.name}
            </h1>

            <p
              className={`font-body tabular-nums ${
                product.numericPrice === null
                  ? 'text-title-md text-light-primary'
                  : 'text-headline-sm text-light-primary'
              }`}
            >
              {product.numericPrice !== null ? product.price : 'Price on Request · Bespoke Quote'}
            </p>

            <p className="font-body text-body-lg text-light-on-surface-variant pt-1">
              {product.desc}
            </p>
          </div>

          {/* Finish / Material / Size */}
          <div className="py-5 border-y border-light-outline-variant flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Finish, Material &amp; Edition
              </span>
              <p className="font-body text-body-md text-light-on-surface">
                {product.variant}
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Scale &amp; Specifications
              </span>
              <div className="flex flex-wrap gap-2">
                {specParts.map((part) => (
                  <span
                    key={part}
                    className="px-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface"
                  >
                    {part}
                  </span>
                ))}
                <span className="px-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface">
                  Size: {product.size}
                </span>
              </div>
            </div>
          </div>

          {/* Care & Environment Specs */}
          <dl className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 text-body-sm min-w-0">
            <div className="min-w-0">
              <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Lighting
              </dt>
              <dd className="font-body text-body-md text-light-on-surface mt-0.5 break-words">
                {product.light}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Watering
              </dt>
              <dd className="font-body text-body-md text-light-on-surface mt-0.5 break-words">
                {product.water}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Maintenance
              </dt>
              <dd className="font-body text-body-md text-light-on-surface mt-0.5 break-words">
                {product.care} care
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Pet Safety
              </dt>
              <dd className="font-body text-body-md text-light-on-surface mt-0.5 break-words">
                {product.petSafe ? 'Verified Pet-Friendly' : 'Keep out of reach'}
              </dd>
            </div>
          </dl>

          {product.spaces.length > 0 && (
            <div className="flex flex-col gap-1.5 pt-1">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Ideal Interiors
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {product.spaces.map((space) => (
                  <a
                    key={space}
                    href={getRouteHref('discovery')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('discovery', 'room-inspiration');
                    }}
                    className="font-body text-body-sm text-light-primary hover:underline underline-offset-4"
                  >
                    {space}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Product Enquiry Controls (No Online Checkout) */}
          <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Enquiry Note (Optional)
              </span>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Preferred finish, colour, size, or room lighting..."
                className="w-full min-h-[44px] px-4 py-3 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={handleAddEnquiry}
              className="w-full py-4 px-6 rounded bg-light-primary text-light-on-primary font-label text-label-lg uppercase hover:bg-charcoal transition-colors inline-flex items-center justify-center gap-2"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  <span>Added to Enquiry Bag</span>
                </>
              ) : (
                <span>Add to Enquiry Bag</span>
              )}
            </button>

            <button
              type="button"
              onClick={handleRequestQuote}
              className="w-full py-3.5 px-6 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md uppercase hover:border-light-primary hover:text-light-primary transition-colors"
            >
              Request a Bespoke Quote
            </button>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              Consultation-led enquiry only — no online payment or checkout required.
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section
          id="related-products"
          aria-labelledby="related-products-heading"
          className="scroll-mt-24 mt-20 pt-14 border-t border-light-outline-variant"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                Curated Pairings
              </span>
              <h2
                id="related-products-heading"
                className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
              >
                Related Pieces in {product.cat}
              </h2>
            </div>
            <a
              href={getCatalogueHref(product.cat)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateCatalogue(product.cat);
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>View All {product.cat}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {relatedProducts.map((rel) => (
              <a
                key={rel.id}
                href={getProductHref(rel.id)}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProduct(rel);
                }}
                className="group bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col hover:border-light-primary transition-colors"
              >
                <div className="aspect-[3/4] overflow-hidden bg-light-surface-container">
                  <SafeImage
                    src={rel.img}
                    alt={rel.alt}
                    fallbackLabel={rel.name}
                    width={600}
                    height={800}
                    className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {rel.cat}
                  </span>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <h3 className="min-w-0 font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                      {rel.name}
                    </h3>
                    <span className="font-body text-body-sm text-light-on-surface tabular-nums shrink-0">
                      {rel.price}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {rel.variant}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
