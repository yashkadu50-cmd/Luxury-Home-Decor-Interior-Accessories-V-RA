import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { ENQUIRY_TYPES } from '../data/veraData';
import { BagItem, SubmittedEnquiry } from '../types';

interface EnquiryDrawerProps {
  open: boolean;
  onClose: () => void;
  bag: BagItem[];
  defaultEnquiryType?: string;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onSubmitEnquiry: (enquiry: Omit<SubmittedEnquiry, 'ref' | 'date' | 'itemCount'>) => SubmittedEnquiry;
  onOpenFullPage: () => void;
}

export const EnquiryDrawer: React.FC<EnquiryDrawerProps> = ({
  open,
  onClose,
  bag,
  defaultEnquiryType = 'Personal Home',
  onUpdateQty,
  onRemoveItem,
  onSubmitEnquiry,
  onOpenFullPage,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState(defaultEnquiryType);
  const [notes, setNotes] = useState('');
  const [confirmation, setConfirmation] = useState<SubmittedEnquiry | null>(null);

  useEffect(() => {
    setType(defaultEnquiryType);
  }, [defaultEnquiryType]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = onSubmitEnquiry({ name, email, type });
    setConfirmation(result);
    setName('');
    setEmail('');
    setPhone('');
    setCity('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/55"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-drawer-title"
    >
      <div className="bg-light-surface text-light-on-surface border-l border-light-outline-variant w-full max-w-lg h-dvh flex flex-col shadow-xl">
        <header className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-light-outline-variant bg-light-surface-container-low shrink-0 gap-3">
          <div className="min-w-0">
            <h2 id="enquiry-drawer-title" className="font-headline text-headline-sm text-light-on-surface">
              Enquiry Bag
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              No payment required — submit for bespoke consultation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Enquiry Bag"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="p-4 sm:p-6 flex-1 flex flex-col gap-6 overflow-y-auto">
          {bag.length > 0 ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Selected Items ({bag.reduce((s, i) => s + i.qty, 0)})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFullPage();
                  }}
                  className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
                >
                  <span>Full Bag View</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {bag.map((item) => (
                <div
                  key={item.key}
                  className="p-4 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-headline text-title-md text-light-on-surface">{item.name}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.variant} · <span className="tabular-nums">{item.price}</span>
                      </p>
                      {item.note && (
                        <p className="font-body text-body-sm text-earth-brown mt-1 italic">
                          Note: {item.note}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-9 h-9 sm:w-8 sm:h-8 rounded border border-light-outline-variant hover:border-light-primary flex items-center justify-center"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-body text-body-md tabular-nums min-w-[24px] text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-9 h-9 sm:w-8 sm:h-8 rounded border border-light-outline-variant hover:border-light-primary flex items-center justify-center"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="w-9 h-9 sm:w-8 sm:h-8 rounded text-light-on-surface-variant hover:text-error flex items-center justify-center ml-0.5"
                      >
                        <Trash2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-4 border-b border-light-outline-variant">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your Enquiry Bag is currently empty. Add plants or planters to request a bespoke quote, or submit a direct consultation request below.
              </p>
            </div>
          )}

          {confirmation ? (
            <div className="p-6 rounded bg-light-surface-container border border-light-outline-variant flex flex-col gap-3 text-center">
              <CheckCircle2 className="w-10 h-10 text-success mx-auto" strokeWidth={1.5} />
              <h3 className="font-display text-headline-sm text-light-on-surface uppercase">
                Thank You for Growing with VÉRA.
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your enquiry has reached our botanical team. We&apos;ll get in touch shortly.
              </p>
              <p className="font-mono text-label-sm text-light-primary tabular-nums">
                REF: {confirmation.ref}
              </p>
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="self-center mt-2 font-label text-label-sm uppercase text-light-primary underline underline-offset-4"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 pt-4 border-t border-light-outline-variant"
            >
              <h3 className="font-headline text-title-lg text-light-on-surface">Your Details</h3>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                className="w-full min-h-[44px] px-4 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="w-full min-h-[44px] px-4 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City *"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                aria-label="Enquiry Type"
                className="w-full min-h-[44px] px-4 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              >
                {ENQUIRY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Additional requirements or light notes..."
                className="w-full px-4 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
              <button
                type="submit"
                className="w-full min-h-[48px] py-3.5 px-6 rounded bg-light-primary text-light-on-primary font-label text-label-lg uppercase hover:bg-charcoal transition-colors"
              >
                Submit Consolidated Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
