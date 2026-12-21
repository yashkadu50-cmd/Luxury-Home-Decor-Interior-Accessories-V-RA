import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { FINDER_PLANTS } from '../data/veraData';
import { Product } from '../types';
import { getProductHref } from '../utils/navigation';

interface FinderModalProps {
  open: boolean;
  onClose: () => void;
  onAddToBag: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onOpenFullFinder: () => void;
}

export const FinderModal: React.FC<FinderModalProps> = ({
  open,
  onClose,
  onAddToBag,
  onSelectProduct,
  onOpenFullFinder,
}) => {
  const [light, setLight] = useState<'Any' | 'Low' | 'Medium' | 'Bright'>('Any');
  const [care, setCare] = useState<'Any' | 'Easy' | 'Moderate'>('Any');
  const [petSafeOnly, setPetSafeOnly] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const matches = FINDER_PLANTS.filter(
    (p) =>
      (light === 'Any' || p.lightLevel === light) &&
      (care === 'Any' || p.care === care) &&
      (!petSafeOnly || p.petSafe)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-charcoal/55"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="finder-dialog-title"
    >
      <div className="bg-light-surface text-light-on-surface border border-light-outline-variant rounded w-full max-w-2xl max-h-[90dvh] overflow-y-auto p-5 sm:p-6 md:p-8 flex flex-col gap-6 shadow-xl">
        <header className="flex items-start justify-between border-b border-light-outline-variant pb-4 gap-4">
          <div className="min-w-0">
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              Signature Discovery
            </span>
            <h2 id="finder-dialog-title" className="font-headline text-headline-sm sm:text-headline-md text-light-on-surface">
              Find Your Plant
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Find Your Plant"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-light-surface-container shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md uppercase text-light-on-surface">
              Available Sunlight
            </span>
            <select
              value={light}
              onChange={(e) => setLight(e.target.value as typeof light)}
              className="min-h-[44px] px-3 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:outline-none"
            >
              <option value="Any">Any Light</option>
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
              onChange={(e) => setCare(e.target.value as typeof care)}
              className="min-h-[44px] px-3 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:outline-none"
            >
              <option value="Any">Any Preference</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={petSafeOnly}
              onChange={(e) => setPetSafeOnly(e.target.checked)}
              className="rounded border-light-outline text-light-primary focus:ring-light-primary w-4 h-4 accent-forest-green"
            />
            <span className="font-body text-body-md text-light-on-surface">
              Show verified pet-friendly plants only
            </span>
          </label>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullFinder();
            }}
            className="font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
          >
            Open Full Plant Finder
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-72 overflow-y-auto pt-1">
          {matches.length > 0 ? (
            matches.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2 justify-between"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <a
                      href={getProductHref(p.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProduct(p);
                        onClose();
                      }}
                      className="min-w-0 font-headline text-title-md text-light-on-surface hover:text-light-primary transition-colors"
                    >
                      {p.name}
                    </a>
                    <span className="font-body text-body-sm tabular-nums text-light-on-surface shrink-0">
                      {p.price}
                    </span>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {p.lightLevel} light · {p.water} · {p.care}
                  </span>
                  {p.petSafe && (
                    <span className="font-label text-label-sm text-success">Verified Pet-Friendly</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(p);
                    onClose();
                  }}
                  className="self-start font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4 pt-1"
                >
                  Add to Enquiry Bag
                </button>
              </div>
            ))
          ) : (
            <p className="col-span-full font-body text-body-sm text-light-on-surface-variant py-6">
              No exact matches—try broadening light or care filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
