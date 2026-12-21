import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, Trash2 } from 'lucide-react';
import { ENQUIRY_TYPES } from '../data/veraData';
import { ENQUIRY_FAQS } from '../data/faqData';
import { BagItem, SubmittedEnquiry } from '../types';
import { FaqSection } from '../components/FaqSection';
import { getRouteHref, handleAnchorClick, StaticRouteId } from '../utils/navigation';

interface EnquiryPageProps {
  mode?: 'cart' | 'contact';
  bag: BagItem[];
  defaultEnquiryType?: string;
  recentEnquiries: SubmittedEnquiry[];
  onUpdateQty: (key: string, delta: number) => void;
  onUpdateNote: (key: string, note: string) => void;
  onRemoveItem: (key: string) => void;
  onSubmitEnquiry: (enquiry: Omit<SubmittedEnquiry, 'ref' | 'date' | 'itemCount'>) => SubmittedEnquiry;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
}

export const EnquiryPage: React.FC<EnquiryPageProps> = ({
  mode = 'cart',
  bag,
  defaultEnquiryType = 'Personal Home',
  recentEnquiries,
  onUpdateQty,
  onUpdateNote,
  onRemoveItem,
  onSubmitEnquiry,
  onNavigate,
}) => {
  const isContact = mode === 'contact';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState(defaultEnquiryType);
  const [req, setReq] = useState('');
  const [confirmation, setConfirmation] = useState<SubmittedEnquiry | null>(null);

  useEffect(() => {
    setType(defaultEnquiryType);
  }, [defaultEnquiryType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onSubmitEnquiry({ name, email, type });
    setConfirmation(res);
    setName('');
    setEmail('');
    setPhone('');
    setCity('');
    setReq('');
  };

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-5 md:px-8 py-12 md:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-light-outline-variant mb-10">
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            {isContact
              ? 'Studio Consultation · Direct Enquiry'
              : 'Bespoke Consultation · No Online Payment'}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            {isContact
              ? 'Contact VÉRA Botanical Studio'
              : 'Enquiry Cart & Bespoke Home Décor Consultation'}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
            {isContact
              ? 'Connect with our botanical specialists for residential styling, interior lighting advice, hospitality projects, or custom planter pairings—with your saved Enquiry Cart ready alongside the form.'
              : "Share your selected indoor plants, planters, and home accessories alongside your room's lighting conditions and interior style for a tailored studio response."}
          </p>
          <nav
            aria-label="Enquiry Section Links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1"
          >
            <a
              href="#enquiry-form"
              onClick={(e) => handleAnchorClick(e, 'enquiry-form')}
              className="font-label text-label-sm uppercase text-light-primary hover:underline underline-offset-4"
            >
              Jump to Enquiry Form
            </a>
            <a
              href="#enquiry-faq"
              onClick={(e) => handleAnchorClick(e, 'enquiry-faq')}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4"
            >
              Enquiry FAQs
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
        <a
          href={getRouteHref('catalogue')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('catalogue');
          }}
          className="self-start sm:self-auto font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
        >
          Browse Full Catalogue
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Selected Products */}
        <div id="enquiry-items" className="scroll-mt-24 lg:col-span-7 flex flex-col gap-4">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Selected Indoor Plants, Planters &amp; Accessories
          </h2>

          {bag.length === 0 ? (
            <div className="p-8 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3 items-start">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your Enquiry Bag is empty. Browse our catalogue to add specimens, or submit a general consultation request on the right.
              </p>
              <a
                href={getRouteHref('catalogue')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('catalogue');
                }}
                className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-primary hover:text-light-on-primary font-label text-label-sm uppercase transition-colors"
              >
                Explore Catalogue
              </a>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {bag.map((item) => (
                <div
                  key={item.key}
                  className="p-5 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {item.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {item.variant || 'Standard'} · <span className="tabular-nums">{item.price}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-10 h-10 sm:w-9 sm:h-9 rounded border border-light-outline-variant hover:border-light-primary flex items-center justify-center"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-body text-body-md tabular-nums px-1 min-w-[24px] text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-10 h-10 sm:w-9 sm:h-9 rounded border border-light-outline-variant hover:border-light-primary flex items-center justify-center"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="w-10 h-10 sm:w-9 sm:h-9 rounded text-light-on-surface-variant hover:text-error flex items-center justify-center ml-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={item.note}
                    onChange={(e) => onUpdateNote(item.key, e.target.value)}
                    placeholder="Add note for this item..."
                    aria-label={`Note for ${item.name}`}
                    className="w-full min-h-[44px] px-3 py-2 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-sm focus:border-light-primary focus:outline-none"
                  />
                </div>
              ))}
            </div>
          )}

          {recentEnquiries.length > 0 && (
            <div className="pt-8 mt-4 border-t border-light-outline-variant flex flex-col gap-3">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Recent Submitted Enquiries
              </h2>
              <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {recentEnquiries.slice(0, 5).map((enq) => (
                  <li key={enq.ref} className="py-3 flex flex-wrap items-center justify-between gap-2 text-body-sm">
                    <div>
                      <span className="font-mono text-light-primary tabular-nums">{enq.ref}</span>
                      <span className="mx-2 text-light-on-surface-variant">·</span>
                      <span className="text-light-on-surface">{enq.type}</span>
                    </div>
                    <span className="text-light-on-surface-variant tabular-nums">
                      {enq.itemCount} item{enq.itemCount === 1 ? '' : 's'} · {enq.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Consolidated Enquiry Form */}
        <div
          id="enquiry-form"
          className="scroll-mt-24 lg:col-span-5 min-w-0 bg-light-surface-container-low border border-light-outline-variant rounded p-5 sm:p-6 md:p-8"
        >
          {confirmation ? (
            <div className="flex flex-col gap-3 text-center py-6">
              <CheckCircle2 className="w-10 h-10 text-success mx-auto" strokeWidth={1.5} />
              <h2 className="font-display text-headline-sm uppercase text-light-on-surface">
                Thank You for Growing with VÉRA.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your enquiry has reached our botanical team. We&apos;ll get in touch shortly.
              </p>
              <p className="font-mono text-label-sm text-light-primary tabular-nums">
                REFERENCE: {confirmation.ref}
              </p>
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="self-center mt-2 font-label text-label-sm uppercase text-light-primary underline underline-offset-4"
              >
                Start another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Request a Quote for Modern Home Interiors
              </h2>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  Full Name *
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="min-h-[44px] px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  Email *
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-h-[44px] px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    Phone / WhatsApp *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 0140"
                    className="min-h-[44px] px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-light-on-surface">
                    City *
                  </span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="min-h-[44px] px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  Enquiry Type
                </span>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="min-h-[44px] px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-light-on-surface">
                  Additional Requirements
                </span>
                <textarea
                  rows={3}
                  value={req}
                  onChange={(e) => setReq(e.target.value)}
                  placeholder="Light exposure, preferred planter finishes, delivery timeline..."
                  className="px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-base sm:text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="w-full min-h-[48px] py-3.5 px-6 rounded bg-light-primary text-light-on-primary font-label text-label-lg uppercase hover:bg-charcoal transition-colors"
              >
                Send Enquiry to Botanical Team
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="mt-16 border-x border-b border-light-outline-variant rounded overflow-hidden">
        <FaqSection
          faqs={ENQUIRY_FAQS}
          sectionId="enquiry-faq"
          headingId="enquiry-faq-heading"
          intro="Everything you need to know about submitting your Enquiry Bag, sharing interior lighting details, and requesting bespoke pairings."
          footerLink={
            <a
              href={getRouteHref('discovery')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('discovery', 'room-inspiration');
              }}
              className="inline-flex items-center gap-2 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>Get Inspired by Room</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          }
          className="rounded-none"
        />
      </div>
    </main>
  );
};
