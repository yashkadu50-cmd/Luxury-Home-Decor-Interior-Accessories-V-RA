import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqSectionProps {
  faqs: FaqItem[];
  sectionId?: string;
  headingId?: string;
  eyebrow?: string;
  intro?: string;
  footerLink?: React.ReactNode;
  className?: string;
}

/**
 * Reusable editorial FAQ section matching VÉRA's minimalist visual language.
 * Uses semantic H2 ("Frequently Asked Questions") and H3 per question, keeping
 * answers visible by default for effortless scanning and search indexing while
 * allowing visitors to collapse individual entries if desired.
 */
export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs,
  sectionId,
  headingId = 'faq-heading',
  eyebrow = 'Guidance & Q&A',
  intro = 'Clear answers on selecting indoor plants, pairing planters with minimalist furniture, reading interior lighting, and submitting a bespoke enquiry.',
  footerLink,
  className = '',
}) => {
  const [closedIds, setClosedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setClosedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className={`scroll-mt-24 border-t border-light-outline-variant bg-light-surface-container-low ${className}`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-label text-label-md uppercase text-light-on-surface-variant">
            {eyebrow}
          </span>
          <h2
            id={headingId}
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
          >
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            {intro}
          </p>
          {footerLink && <div className="pt-2">{footerLink}</div>}
        </div>

        <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
          {faqs.map((faq) => {
            const isOpen = !closedIds.includes(faq.id);
            const panelId = `${faq.id}-answer`;
            return (
              <article key={faq.id} className="py-5 md:py-6">
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full flex items-start justify-between gap-4 text-left group focus:outline-none focus-visible:ring-1 focus-visible:ring-light-primary rounded"
                  >
                    <span className="group-hover:text-light-primary transition-colors">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-light-on-surface-variant group-hover:text-light-primary transition-colors"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.6} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.6} />
                      )}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <p
                    id={panelId}
                    className="mt-3 font-body text-body-md text-light-on-surface-variant max-w-prose pr-8"
                  >
                    {faq.answer}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
