import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/veraData';
import { getJournalArticleBySlug, JOURNAL_ARTICLES_FULL } from '../data/journalData';
import { JournalArticleFull, Product } from '../types';
import { SafeImage } from '../components/SafeImage';
import { FaqSection } from '../components/FaqSection';
import { usePageSeo } from '../seo/usePageSeo';
import {
  getJournalHref,
  getProductHref,
  getRouteHref,
  handleAnchorClick,
  StaticRouteId,
} from '../utils/navigation';

interface JournalArticlePageProps {
  articleSlug: string | null;
  onNavigate: (route: StaticRouteId, sectionId?: string) => void;
  onNavigateArticle: (slug: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const JournalArticlePage: React.FC<JournalArticlePageProps> = ({
  articleSlug,
  onNavigate,
  onNavigateArticle,
  onSelectProduct,
}) => {
  const article = useMemo(() => getJournalArticleBySlug(articleSlug), [articleSlug]);
  usePageSeo('journal-article', null, article);
  const relatedProducts = useMemo(() => {
    if (!article) return [];
    return article.relatedProductIds
      .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [article]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return article.relatedArticleSlugs
      .map((slug) => JOURNAL_ARTICLES_FULL.find((a) => a.slug === slug))
      .filter((a): a is JournalArticleFull => Boolean(a));
  }, [article]);

  if (!article) {
    return (
      <main className="flex-1 max-w-4xl mx-auto w-full px-5 md:px-8 py-20 text-center flex flex-col items-center gap-6">
        <span className="font-label text-label-md uppercase text-light-on-surface-variant">
          Guide Not Found
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
          We Could Not Locate That Care Guide
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          The article URL may have changed or been moved. Return to our Plant Care Journal to browse all eight guides or explore our botanical catalogue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={getRouteHref('journal')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('journal');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-md uppercase hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            <span>Back to Journal</span>
          </a>
          <a
            href={getRouteHref('catalogue')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catalogue');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded border border-light-outline text-light-on-surface font-label text-label-md uppercase hover:border-light-primary hover:text-light-primary transition-colors"
          >
            <span>Explore Catalogue</span>
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full">
      {/* Breadcrumb & Back link */}
      <div className="max-w-5xl mx-auto w-full px-5 md:px-8 pt-8 md:pt-12 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-label text-label-sm uppercase text-light-on-surface-variant">
              <li>
                <a
                  href={getRouteHref('home')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-light-primary transition-colors"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </li>
              <li>
                <a
                  href={getRouteHref('journal')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('journal');
                  }}
                  className="hover:text-light-primary transition-colors"
                >
                  Journal
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </li>
              <li aria-current="page" className="text-light-on-surface truncate max-w-[180px] sm:max-w-[300px] md:max-w-none">
                {article.title}
              </li>
            </ol>
          </nav>

          <a
            href={getRouteHref('journal')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('journal');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Back to Journal</span>
          </a>
        </div>
      </div>

      {/* Article Header */}
      <article>
        <header className="max-w-3xl mx-auto px-5 md:px-8 pt-8 pb-8 md:pb-10 text-center flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3 font-label text-label-md uppercase text-light-on-surface-variant">
            <span>{article.category}</span>
            <span aria-hidden="true" className="text-light-outline">
              •
            </span>
            <span>{article.time}</span>
            {article.dateModified && (
              <>
                <span aria-hidden="true" className="text-light-outline">
                  •
                </span>
                <span>
                  Updated{' '}
                  <time dateTime={article.dateModified}>
                    {new Date(`${article.dateModified}T00:00:00Z`).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>
                </span>
              </>
            )}
          </div>
          {article.datePublished && (
            <time dateTime={article.datePublished} className="sr-only">
              Published {article.datePublished}
            </time>
          )}
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            {article.title}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
            {article.summary}
          </p>
        </header>

        {/* Featured Editorial Image */}
        <div className="max-w-5xl mx-auto px-5 md:px-8 pb-10 md:pb-14">
          <div className="aspect-[16/9] rounded overflow-hidden bg-light-surface-container border border-light-outline-variant">
            <SafeImage
              src={article.img}
              alt={article.alt}
              fallbackLabel={article.title}
              width={1280}
              height={720}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Reading Column */}
        <div className="max-w-[68ch] mx-auto px-5 md:px-8 pb-16 md:pb-20 flex flex-col gap-8 md:gap-10 break-words">
          {/* Quick Section Navigation */}
          <nav
            aria-label="In This Guide"
            className="border-y border-light-outline-variant py-5 flex flex-col gap-3"
          >
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              In This Guide
            </span>
            <ul className="flex flex-col gap-1.5">
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => handleAnchorClick(e, section.id)}
                    className="font-body text-body-md text-light-on-surface hover:text-light-primary hover:underline underline-offset-4 transition-colors"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#article-faq"
                  onClick={(e) => handleAnchorClick(e, 'article-faq')}
                  className="font-body text-body-md text-light-on-surface hover:text-light-primary hover:underline underline-offset-4 transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </nav>

          {/* Editorial Intro */}
          <div className="flex flex-col gap-5">
            {article.intro.map((para, idx) => (
              <p
                key={idx}
                className="font-body text-body-lg text-light-on-surface leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Body Sections */}
          {article.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 flex flex-col gap-5 pt-2"
            >
              <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">
                {section.heading}
              </h2>

              {section.paragraphs?.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed"
                >
                  {para}
                </p>
              ))}

              {section.subsections?.map((sub, sIdx) => (
                <div key={sIdx} className="flex flex-col gap-2.5 pt-2">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {sub.heading}
                  </h3>
                  {sub.paragraphs.map((para, spIdx) => (
                    <p
                      key={spIdx}
                      className="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              ))}

              {section.steps && (
                <ol className="flex flex-col gap-4 pl-5 list-decimal marker:font-label marker:text-label-md marker:text-light-primary">
                  {section.steps.map((step, stIdx) => (
                    <li
                      key={stIdx}
                      className="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed pl-2"
                    >
                      {step}
                    </li>
                  ))}
                </ol>
              )}

              {section.bullets && (
                <ul className="flex flex-col gap-3 pl-5 list-disc marker:text-light-primary">
                  {section.bullets.map((item, bIdx) => (
                    <li
                      key={bIdx}
                      className="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed pl-1"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Conclusion / Key Takeaways */}
          <section
            id="key-takeaways"
            className="scroll-mt-24 border-t border-light-outline-variant pt-8 flex flex-col gap-3"
          >
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              In Closing
            </span>
            <h2 className="font-headline text-headline-sm md:text-headline-md text-light-on-surface">
              Key Takeaways
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed">
              {article.conclusion}
            </p>
          </section>
        </div>

        {/* Referenced VÉRA Specimens & Care Tools */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="featured-specimens-heading"
            className="border-t border-light-outline-variant bg-light-surface"
          >
            <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-16 flex flex-col gap-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    From the Catalogue
                  </span>
                  <h2
                    id="featured-specimens-heading"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    Referenced Specimens &amp; Care Tools
                  </h2>
                </div>
                <a
                  href={getRouteHref('catalogue')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('catalogue');
                  }}
                  className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
                >
                  <span>Browse Full Catalogue</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
                {relatedProducts.map((product) => (
                  <a
                    key={product.id}
                    href={getProductHref(product.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProduct(product);
                    }}
                    className="group bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col h-full hover:border-light-primary transition-colors"
                  >
                    <div className="aspect-[4/5] bg-light-surface-container overflow-hidden">
                      <SafeImage
                        src={product.img}
                        alt={product.alt}
                        fallbackLabel={product.name}
                        width={640}
                        height={800}
                        className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5 sm:p-4 flex flex-col gap-1 flex-1 justify-between">
                      <div>
                        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                          {product.cat}
                        </span>
                        <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors mt-0.5">
                          {product.name}
                        </h3>
                      </div>
                      <span className="font-label text-label-sm text-light-on-surface-variant pt-1">
                        {product.price}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Article FAQ Section */}
        <FaqSection
          faqs={article.faqs}
          sectionId="article-faq"
          headingId="article-faq-heading"
          eyebrow="Care Questions"
          intro={`Practical answers to the questions our clients ask most about ${article.category.toLowerCase()} and indoor plant care.`}
          footerLink={
            <a
              href={getRouteHref('enquiry')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('enquiry', 'enquiry-form');
              }}
              className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
            >
              <span>Ask Our Botanical Team</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          }
        />
      </article>

      {/* Related Care Guides */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-guides-heading"
          className="border-t border-light-outline-variant bg-light-surface"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20 flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  Continue Reading
                </span>
                <h2
                  id="related-guides-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Related Care Guides
                </h2>
              </div>
              <a
                href={getRouteHref('journal')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('journal');
                }}
                className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4"
              >
                <span>Back to Journal</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.id}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded overflow-hidden flex flex-col h-full"
                >
                  <a
                    href={getJournalHref(rel.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateArticle(rel.slug);
                    }}
                    className="aspect-[4/3] bg-light-surface-container overflow-hidden block group"
                  >
                    <SafeImage
                      src={rel.img}
                      alt={rel.alt}
                      fallbackLabel={rel.title}
                      width={800}
                      height={600}
                      className="w-full h-full object-cover transition-transform duration-300 ease-image-hover group-hover:scale-105"
                    />
                  </a>
                  <div className="p-6 flex flex-col gap-3 flex-1 justify-between">
                    <div className="flex flex-col gap-2">
                      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        {rel.time}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        <a
                          href={getJournalHref(rel.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateArticle(rel.slug);
                          }}
                          className="hover:text-light-primary transition-colors"
                        >
                          {rel.title}
                        </a>
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {rel.summary}
                      </p>
                    </div>
                    <a
                      href={getJournalHref(rel.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateArticle(rel.slug);
                      }}
                      className="self-start font-label text-label-md uppercase text-light-primary hover:underline underline-offset-4 pt-2"
                    >
                      Read Guide
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};
