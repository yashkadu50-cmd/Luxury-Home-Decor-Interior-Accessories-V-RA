import React, { useEffect } from 'react';
import { Heart, Trash2, X } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/veraData';
import { Product } from '../types';
import { getProductHref } from '../utils/navigation';
import { SafeImage } from './SafeImage';

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  wishlist: string[];
  onToggleWishlist: (name: string) => void;
  onAddToBag: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  onClose,
  wishlist,
  onToggleWishlist,
  onAddToBag,
  onSelectProduct,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedProducts = wishlist
    .map((name) => ALL_PRODUCTS.find((p) => p.name === name))
    .filter((p): p is Product => Boolean(p));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/55"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <div className="bg-light-surface text-light-on-surface border-l border-light-outline-variant w-full max-w-md h-dvh flex flex-col shadow-xl">
        <header className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-light-outline-variant bg-light-surface-container-low shrink-0 gap-3">
          <div className="min-w-0">
            <h2 id="wishlist-drawer-title" className="font-headline text-headline-sm text-light-on-surface">
              Saved Wishlist
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {savedProducts.length} specimen{savedProducts.length === 1 ? '' : 's'} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Wishlist"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="p-4 sm:p-6 flex-1 overflow-y-auto flex flex-col gap-4">
          {savedProducts.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-3">
              <Heart className="w-8 h-8 text-light-on-surface-variant/50" strokeWidth={1.25} />
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your wishlist is empty. Save any plant or vessel while browsing to compare them here.
              </p>
            </div>
          ) : (
            savedProducts.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3 rounded bg-light-surface-container-low border border-light-outline-variant items-center"
              >
                <a
                  href={getProductHref(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProduct(item);
                    onClose();
                  }}
                  className="w-16 h-20 rounded overflow-hidden bg-light-surface-container shrink-0"
                >
                  <SafeImage
                    src={item.img}
                    alt={item.alt}
                    fallbackLabel={item.name}
                    width={64}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </a>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={getProductHref(item.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProduct(item);
                        onClose();
                      }}
                      className="font-headline text-title-md text-light-on-surface hover:text-light-primary truncate transition-colors"
                    >
                      {item.name}
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(item.name)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="p-2 -mr-2 -mt-1 rounded-full text-light-on-surface-variant hover:text-error shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {item.variant} · {item.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(item);
                      onClose();
                    }}
                    className="self-start mt-1 py-1.5 font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
                  >
                    Move to Enquiry Bag
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
