import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_PRODUCTS,
  CATEGORIES,
  COLLECTIONS,
  JOURNAL_ARTICLES,
  SPACES,
} from '../src/data/veraData';
import { JOURNAL_ARTICLES_FULL } from '../src/data/journalData';
import {
  CATALOGUE_FAQS,
  DISCOVERY_FAQS,
  ENQUIRY_FAQS,
  HOME_FAQS,
  ROUTE_FAQS,
  STORY_FAQS,
} from '../src/data/faqData';
import {
  buildCatalogueSeo,
  buildProductSeo,
  PAGE_SEO,
  SITE_NAME,
} from '../src/seo/seoConfig';
import { INDEXABLE_ROBOTS_CONTENT, resolveSiteOrigin } from '../src/seo/siteUrl';
import {
  CATEGORY_TO_SLUG,
  CURATED_COLLECTION_VIEWS,
  getCatalogueHref,
  getJournalHref,
  getProductHref,
  getRouteHref,
  RELATED_CATEGORIES,
  resolveCatalogueSlug,
  ROUTE_PATHS,
  StaticRouteId,
} from '../src/utils/navigation';
import { FaqItem, JournalArticleFull, Product } from '../src/types';

interface PrerenderRoute {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'article' | 'product';
  bodyHtml: string;
  extraMeta?: { property: string; content: string }[];
  extraSchemas: { id: string; data: Record<string, unknown> }[];
}

function buildItemListGraph(
  name: string,
  pageUrl: string,
  items: { name: string; url: string }[],
  breadcrumbs: { name: string; item: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name,
        url: pageUrl,
        numberOfItems: items.length,
        itemListElement: items.map((entry, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: entry.name,
          url: entry.url,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.item,
        })),
      },
    ],
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderFaqSection(heading: string, faqs: FaqItem[]): string {
  if (!faqs.length) return '';
  return `<section id="faq">
    <h2>${escapeHtml(heading)}</h2>
    ${faqs
      .map(
        (faq) => `<article>
      <h3>${escapeHtml(faq.question)}</h3>
      <p>${escapeHtml(faq.answer)}</p>
    </article>`
      )
      .join('\n    ')}
  </section>`;
}

function renderProductList(products: Product[], heading?: string): string {
  if (!products.length) return '';
  const cards = products
    .map(
      (p) => `<li>
      <h3><a href="${getProductHref(p.id)}">${escapeHtml(p.name)}</a></h3>
      <p>${escapeHtml(p.cat)} · ${escapeHtml(p.price)} · ${escapeHtml(p.light)} · ${escapeHtml(p.care)} care</p>
      <p>${escapeHtml(p.desc)}</p>
    </li>`
    )
    .join('\n    ');
  return `<section>
    ${heading ? `<h2>${escapeHtml(heading)}</h2>` : ''}
    <ul>
    ${cards}
    </ul>
  </section>`;
}

function buildFaqSchema(faqs: FaqItem[]): Record<string, unknown> | null {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildSiteHeader(): string {
  return `<header>
    <nav aria-label="Primary Navigation">
      <a href="/">VÉRA</a>
      <a href="/collections">Collections</a>
      <a href="/botanical-collections">Botanical Collections</a>
      <a href="/shop-by-space">Shop by Space</a>
      <a href="/journal">Journal</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a href="/enquiry-cart">Enquiry Cart</a>
    </nav>
  </header>`;
}

function buildSiteFooter(): string {
  const categoryLinks = Object.entries(CATEGORY_TO_SLUG)
    .map(([label, slug]) => `<a href="/collections/${slug}">${escapeHtml(label)}</a>`)
    .join('\n      ');
  const roomLinks = Object.values(CURATED_COLLECTION_VIEWS)
    .map((view) => `<a href="/collections/${view.slug}">${escapeHtml(view.label)}</a>`)
    .join('\n      ');
  const editorialLinks = COLLECTIONS.map(
    (col) => `<a href="/collections/${col.id}">${escapeHtml(col.title)}</a>`
  ).join('\n      ');

  return `<footer>
    <nav aria-label="Footer Navigation">
      <div>
        <h2>Shop by Category</h2>
        ${categoryLinks}
      </div>
      <div>
        <h2>Rooms &amp; Lighting</h2>
        ${roomLinks}
      </div>
      <div>
        <h2>Curated Collections</h2>
        ${editorialLinks}
      </div>
      <div>
        <h2>Studio &amp; Guides</h2>
        <a href="/">Home</a>
        <a href="/collections">All Collections</a>
        <a href="/botanical-collections">Botanical Collections</a>
        <a href="/shop-by-space">Shop by Space</a>
        <a href="/journal">Plant Care Journal</a>
        <a href="/about">About VÉRA</a>
        <a href="/contact">Contact Studio</a>
        <a href="/enquiry-cart">Enquiry Cart</a>
      </div>
    </nav>
    <p>© VÉRA Botanical Home Décor. Bring Nature Home.</p>
  </footer>`;
}

function wrapDocument(bodyMain: string): string {
  return `${buildSiteHeader()}
  <main>
    ${bodyMain}
  </main>
  ${buildSiteFooter()}`;
}

function buildStaticRoutes(origin: string): PrerenderRoute[] {
  const routes: PrerenderRoute[] = [];

  // 1. Homepage (/)
  const homeCategoryList = CATEGORIES.map(
    (cat) => `<li>
      <h3><a href="${getCatalogueHref(cat.id)}">${escapeHtml(cat.title)}</a></h3>
      <p>${escapeHtml(cat.description)}</p>
    </li>`
  ).join('\n    ');

  const homeSpaceList = SPACES.map(
    (sp) => `<li>
      <h3>${escapeHtml(sp.name)}</h3>
      <p>${escapeHtml(sp.roomNote)}</p>
      <p>Featured specimens: ${escapeHtml(sp.plantsSummary)}.</p>
    </li>`
  ).join('\n    ');

  const homeCollectionList = COLLECTIONS.map(
    (col) => `<li>
      <h3><a href="${getCatalogueHref('All', col.id)}">${escapeHtml(col.title)}</a></h3>
      <p>${escapeHtml(col.fullDesc)}</p>
    </li>`
  ).join('\n    ');

  const homeJournalList = JOURNAL_ARTICLES_FULL.map(
    (article) => `<li>
      <h3><a href="${getJournalHref(article.slug)}">${escapeHtml(article.title)}</a></h3>
      <p>${escapeHtml(article.summary)}</p>
    </li>`
  ).join('\n    ');

  const homeFeaturedProducts = ALL_PRODUCTS.filter((p) => p.featured).slice(0, 12);
  const homeFaqSchema = buildFaqSchema(HOME_FAQS);

  routes.push({
    path: '/',
    title: PAGE_SEO.home.title,
    description: PAGE_SEO.home.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <section>
        <h1>Luxury Home Décor, Indoor Plants &amp; Modern Interiors</h1>
        <p>Elevate modern home interiors with VÉRA. Discover architectural indoor plants, sculptural stoneware planters, calm lighting accents, glass terrariums, and thoughtful home accessories curated to bring nature home.</p>
        <p><a href="/collections">Explore Collections</a> · <a href="/shop-by-space">Get Inspired by Space</a> · <a href="/journal">Read Plant Care Journal</a> · <a href="/contact">Request Studio Styling</a></p>
      </section>
      <section id="collections">
        <h2>Explore Botanical &amp; Home Décor Categories</h2>
        <ul>
          ${homeCategoryList}
        </ul>
      </section>
      ${renderProductList(homeFeaturedProducts, 'Featured Indoor Plants & Sculptural Planters')}
      <section id="curated-collections">
        <h2>Curated Interior Collections</h2>
        <ul>
          ${homeCollectionList}
        </ul>
      </section>
      <section id="rooms">
        <h2>Style Every Room With Natural Light</h2>
        <p>Explore tailored guidance for <a href="/collections/living-room">Living Room décor</a>, <a href="/collections/bedroom">calm Bedroom interiors</a>, and <a href="/collections/lighting">daylight-matched Lighting</a>.</p>
        <ul>
          ${homeSpaceList}
        </ul>
      </section>
      <section id="journal">
        <h2>Plant Care Journal &amp; Interior Styling Guides</h2>
        <ul>
          ${homeJournalList}
        </ul>
      </section>
      ${renderFaqSection('Frequently Asked Questions About VÉRA', HOME_FAQS)}
    `),
    extraSchemas: homeFaqSchema ? [{ id: 'vera-faq-jsonld', data: homeFaqSchema }] : [],
  });

  // 2. Main Catalogue (/collections) — links to every product & category
  const catFaqSchema = buildFaqSchema(CATALOGUE_FAQS);
  routes.push({
    path: '/collections',
    title: PAGE_SEO.catalogue.title,
    description: PAGE_SEO.catalogue.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Collections</span></nav>
      <h1>Indoor Plants, Planters &amp; Luxury Home Accessories</h1>
      <p>${escapeHtml(PAGE_SEO.catalogue.description)} Browse by room, daylight level, or material finish below, and add preferred pieces to your <a href="/enquiry-cart">Enquiry Cart</a> for personal styling guidance.</p>
      <section>
        <h2>Browse by Category &amp; Room</h2>
        <ul>
          ${Object.entries(CATEGORY_TO_SLUG)
            .map(([label, slug]) => `<li><a href="/collections/${slug}">${escapeHtml(label)}</a></li>`)
            .join('\n          ')}
          ${Object.values(CURATED_COLLECTION_VIEWS)
            .map((v) => `<li><a href="/collections/${v.slug}">${escapeHtml(v.label)}</a></li>`)
            .join('\n          ')}
        </ul>
      </section>
      ${renderProductList(ALL_PRODUCTS, 'Complete VÉRA Catalogue')}
      ${renderFaqSection('Catalogue & Pairing Questions', CATALOGUE_FAQS)}
    `),
    extraSchemas: [
      ...(catFaqSchema ? [{ id: 'vera-faq-jsonld', data: catFaqSchema }] : []),
      {
        id: 'vera-itemlist-jsonld',
        data: buildItemListGraph(
          PAGE_SEO.catalogue.title,
          `${origin}/collections`,
          ALL_PRODUCTS.map((p) => ({ name: p.name, url: `${origin}${getProductHref(p.id)}` })),
          [
            { name: 'Home', item: `${origin}/` },
            { name: 'Collections', item: `${origin}/collections` },
          ]
        ),
      },
    ],
  });

  // 3. Botanical Collections (/botanical-collections)
  routes.push({
    path: '/botanical-collections',
    title: PAGE_SEO.collections.title,
    description: PAGE_SEO.collections.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Botanical Collections</span></nav>
      <h1>Curated Botanical &amp; Home Décor Collections</h1>
      <p>${escapeHtml(PAGE_SEO.collections.description)}</p>
      ${COLLECTIONS.map((col) => {
        const items = ALL_PRODUCTS.filter((p) => p.collections.includes(col.id));
        return `<section>
        <h2><a href="/collections/${col.id}">${escapeHtml(col.number)} — ${escapeHtml(col.title)}</a></h2>
        <p>${escapeHtml(col.fullDesc)}</p>
        ${renderProductList(items)}
      </section>`;
      }).join('\n      ')}
      <section>
        <h2>Continue Exploring</h2>
        <p>Browse our <a href="/collections">full home décor catalogue</a>, discover plant pairings on <a href="/shop-by-space">Shop by Space</a>, or read styling advice in the <a href="/journal">Plant Care Journal</a>.</p>
      </section>
    `),
    extraSchemas: [
      {
        id: 'vera-itemlist-jsonld',
        data: buildItemListGraph(
          PAGE_SEO.collections.title,
          `${origin}/botanical-collections`,
          COLLECTIONS.map((col) => ({
            name: col.title,
            url: `${origin}${getCatalogueHref('All', col.id)}`,
          })),
          [
            { name: 'Home', item: `${origin}/` },
            { name: 'Botanical Collections', item: `${origin}/botanical-collections` },
          ]
        ),
      },
    ],
  });

  // 4. Shop by Space (/shop-by-space)
  const discFaqSchema = buildFaqSchema(DISCOVERY_FAQS);
  routes.push({
    path: '/shop-by-space',
    title: PAGE_SEO.discovery.title,
    description: PAGE_SEO.discovery.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Shop by Space</span></nav>
      <h1>Shop by Space &amp; Indoor Plant Finder</h1>
      <p>${escapeHtml(PAGE_SEO.discovery.description)}</p>
      <section>
        <h2>Room-by-Room Recommendations</h2>
        <ul>
          ${SPACES.map(
            (sp) => `<li>
            <h3>${escapeHtml(sp.name)}</h3>
            <p>${escapeHtml(sp.roomNote)}</p>
            <p>Recommended specimens: ${escapeHtml(sp.plantsSummary)}.</p>
          </li>`
          ).join('\n          ')}
        </ul>
        <p>Explore curated views for <a href="/collections/living-room">Living Room</a>, <a href="/collections/bedroom">Bedroom</a>, <a href="/collections/lighting">Lighting</a>, and <a href="/collections/balcony-garden">Balcony Garden</a>.</p>
      </section>
      ${renderProductList(ALL_PRODUCTS.slice(0, 12), 'Popular Room-Matched Selections')}
      ${renderFaqSection('Lighting & Space Selection FAQs', DISCOVERY_FAQS)}
    `),
    extraSchemas: [
      ...(discFaqSchema ? [{ id: 'vera-faq-jsonld', data: discFaqSchema }] : []),
      {
        id: 'vera-itemlist-jsonld',
        data: buildItemListGraph(
          PAGE_SEO.discovery.title,
          `${origin}/shop-by-space`,
          ALL_PRODUCTS.slice(0, 12).map((p) => ({
            name: p.name,
            url: `${origin}${getProductHref(p.id)}`,
          })),
          [
            { name: 'Home', item: `${origin}/` },
            { name: 'Shop by Space', item: `${origin}/shop-by-space` },
          ]
        ),
      },
    ],
  });

  // 5. Journal Index (/journal)
  routes.push({
    path: '/journal',
    title: PAGE_SEO.journal.title,
    description: PAGE_SEO.journal.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Journal</span></nav>
      <h1>Plant Care Journal &amp; Interior Styling Guides</h1>
      <p>${escapeHtml(PAGE_SEO.journal.description)}</p>
      <section>
        <h2>Complete Editorial Guides</h2>
        <ul>
          ${JOURNAL_ARTICLES_FULL.map(
            (art) => `<li>
            <h3><a href="${getJournalHref(art.slug)}">${escapeHtml(art.title)}</a></h3>
            <p>${escapeHtml(art.category)} · ${escapeHtml(art.time)}</p>
            <p>${escapeHtml(art.summary)}</p>
          </li>`
          ).join('\n          ')}
        </ul>
      </section>
      <section>
        <h2>Shop Featured Care Essentials</h2>
        <p>Pair these guides with <a href="/collections/indoor-plants">indoor plants</a>, <a href="/collections/planters">architectural planters</a>, and <a href="/collections/home-accessories">plant care accessories</a>.</p>
      </section>
    `),
    extraSchemas: [],
  });

  // 6. About (/about)
  const storyFaqSchema = buildFaqSchema(STORY_FAQS);
  routes.push({
    path: '/about',
    title: PAGE_SEO.story.title,
    description: PAGE_SEO.story.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>About</span></nav>
      <h1>About VÉRA — Botanical Home Décor &amp; Interior Studio</h1>
      <p>VÉRA was founded to bridge architectural minimalism and living botanical warmth. We curate indoor plants, matte stoneware and terracotta vessels, glass terrariums, and enduring plant care objects designed for modern home interiors, hospitality lobbies, creative studios, and private residences.</p>
      <p>Every piece in our catalogue is chosen for sculptural proportion, tonal calm, and practical longevity across real daylight conditions. Rather than automated checkout, VÉRA operates as a consultation-led showroom connecting homeowners, architects, and interior designers directly with our botanical team.</p>
      <section>
        <h2>Our Studio Principles</h2>
        <ul>
          <li>Architectural silhouettes selected to complement linen, oak, travertine, and minimalist furniture.</li>
          <li>Honest material pairings spanning matte ceramic, breathable terracotta, cast mineral concrete, and solid walnut.</li>
          <li>Guidance-first enquiries tailored to window direction, humidity, and interior lighting.</li>
        </ul>
        <p><a href="/collections">Explore the Catalogue</a> · <a href="/botanical-collections">View Curated Collections</a> · <a href="/contact">Contact Our Studio</a></p>
      </section>
      ${renderFaqSection('About VÉRA & Trade Collaboration FAQs', STORY_FAQS)}
    `),
    extraSchemas: storyFaqSchema ? [{ id: 'vera-faq-jsonld', data: storyFaqSchema }] : [],
  });

  // 7. Contact (/contact)
  const enquiryFaqSchema = buildFaqSchema(ENQUIRY_FAQS);
  routes.push({
    path: '/contact',
    title: PAGE_SEO.contact.title,
    description: PAGE_SEO.contact.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Contact</span></nav>
      <h1>Contact VÉRA for Home Décor &amp; Botanical Enquiries</h1>
      <p>Reach out to our studio for residential plant styling, vessel pairing guidance, interior lighting consultations, hospitality quotes, and bespoke B2B botanical orders. No online payment is required on this website—every enquiry receives personal follow-up.</p>
      <section>
        <h2>How We Can Help</h2>
        <ul>
          <li>Living room, bedroom, balcony, and home office plant curation tailored to natural light.</li>
          <li>Custom planter finishes pairing matte ceramic, terracotta, concrete, and self-watering silhouettes.</li>
          <li>Interior designer, architect, restaurant, hotel, and office studio projects.</li>
        </ul>
        <p>Already selected favorite pieces? Review them in your <a href="/enquiry-cart">Enquiry Cart</a>, browse our <a href="/collections">full collections</a>, or read the <a href="/journal/indoor-plant-care-guide">Complete Indoor Plant Care Guide</a>.</p>
      </section>
      ${renderFaqSection('Enquiry & Consultation FAQs', ENQUIRY_FAQS)}
    `),
    extraSchemas: enquiryFaqSchema ? [{ id: 'vera-faq-jsonld', data: enquiryFaqSchema }] : [],
  });

  // 8. Enquiry Cart (/enquiry-cart)
  routes.push({
    path: '/enquiry-cart',
    title: PAGE_SEO.enquiry.title,
    description: PAGE_SEO.enquiry.description,
    ogType: 'website',
    bodyHtml: wrapDocument(`
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <span>Enquiry Cart</span></nav>
      <h1>Your VÉRA Enquiry Cart &amp; Styling Request</h1>
      <p>Review selected indoor plants, sculptural planters, glass terrariums, and home accessories before submitting a consultation request. VÉRA never charges cards online—our botanical team confirms availability, vessel pairing, and tailored styling recommendations directly with you.</p>
      <section>
        <h2>Start Building Your Edit</h2>
        <p>Add pieces from our <a href="/collections/indoor-plants">Indoor Plants</a>, <a href="/collections/planters">Planters</a>, <a href="/collections/terrariums">Terrariums</a>, <a href="/collections/hanging-plants">Hanging Plants</a>, <a href="/collections/succulents-cacti">Succulents &amp; Cacti</a>, or <a href="/collections/home-accessories">Home Accessories</a> collections. Need assistance first? Visit <a href="/contact">Contact Studio</a>.</p>
      </section>
      ${renderFaqSection('Enquiry Cart Questions', ENQUIRY_FAQS)}
    `),
    extraSchemas: enquiryFaqSchema ? [{ id: 'vera-faq-jsonld', data: enquiryFaqSchema }] : [],
  });

  // 9. Collection, Category, Room, and Lighting views (/collections/<slug>)
  const collectionSlugs = Array.from(
    new Set([
      ...Object.keys(CURATED_COLLECTION_VIEWS),
      ...Object.values(CATEGORY_TO_SLUG),
      ...COLLECTIONS.map((c) => c.id),
    ])
  );

  for (const slug of collectionSlugs) {
    const seo = buildCatalogueSeo(slug);
    const resolved = resolveCatalogueSlug(slug);
    let heading = seo.title.replace(/\s*\|\s*VÉRA.*$/, '');
    let intro = seo.description;
    let items: Product[] = ALL_PRODUCTS;
    let relatedLinksHtml = '';

    if (resolved.curatedView) {
      heading = resolved.curatedView.heading;
      intro = resolved.curatedView.description;
      if (resolved.curatedView.kind === 'space' && resolved.curatedView.spaceName) {
        items = ALL_PRODUCTS.filter((p) => p.spaces.includes(resolved.curatedView!.spaceName!));
      } else {
        items = ALL_PRODUCTS.filter(
          (p) => p.lightLevel === 'Bright' || p.lightLevel === 'Medium' || p.cat === 'Accessories'
        );
      }
      relatedLinksHtml = `<p>Explore related views: <a href="/collections/living-room">Living Room</a> · <a href="/collections/bedroom">Bedroom</a> · <a href="/collections/lighting">Lighting</a> · <a href="/collections">All Collections</a></p>`;
    } else if (resolved.category !== 'All') {
      const catInfo = CATEGORIES.find((c) => c.id === resolved.category);
      heading = `${resolved.category} — Modern Home Décor`;
      intro = catInfo?.description ?? seo.description;
      items = ALL_PRODUCTS.filter((p) => p.cat === resolved.category);
      const related = RELATED_CATEGORIES[resolved.category] ?? [];
      relatedLinksHtml = `<ul>${related
        .map(
          (r) =>
            `<li><a href="${getCatalogueHref(r.id)}">${escapeHtml(r.label)}</a> — ${escapeHtml(r.reason)}</li>`
        )
        .join('\n        ')}</ul>`;
    } else if (resolved.collectionId) {
      const col = COLLECTIONS.find((c) => c.id === resolved.collectionId);
      if (col) {
        heading = `${col.title} Collection`;
        intro = col.fullDesc;
        items = ALL_PRODUCTS.filter((p) => p.collections.includes(col.id));
        relatedLinksHtml = `<p>Discover all <a href="/botanical-collections">curated botanical collections</a> or return to <a href="/collections">the full catalogue</a>.</p>`;
      }
    }

    if (items.length === 0) items = ALL_PRODUCTS.slice(0, 8);

    routes.push({
      path: `/collections/${slug}`,
      title: seo.title,
      description: seo.description,
      ogType: 'website',
      bodyHtml: wrapDocument(`
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/collections">Collections</a> &gt; <span>${escapeHtml(heading)}</span></nav>
        <h1>${escapeHtml(heading)}</h1>
        <p>${escapeHtml(intro)}</p>
        ${renderProductList(items, `Items in ${heading}`)}
        <section>
          <h2>Related Categories &amp; Collections</h2>
          ${relatedLinksHtml}
        </section>
        ${renderFaqSection('Collection & Styling Questions', CATALOGUE_FAQS)}
      `),
      extraSchemas: [
        ...(catFaqSchema ? [{ id: 'vera-faq-jsonld', data: catFaqSchema }] : []),
        {
          id: 'vera-itemlist-jsonld',
          data: buildItemListGraph(
            heading,
            `${origin}/collections/${slug}`,
            items.map((p) => ({ name: p.name, url: `${origin}${getProductHref(p.id)}` })),
            [
              { name: 'Home', item: `${origin}/` },
              { name: 'Collections', item: `${origin}/collections` },
              { name: heading, item: `${origin}/collections/${slug}` },
            ]
          ),
        },
      ],
    });
  }

  // 10. Journal Articles (/journal/<slug>)
  for (const article of JOURNAL_ARTICLES_FULL) {
    const pageUrl = `${origin}${getJournalHref(article.slug)}`;
    const relatedArticles = JOURNAL_ARTICLES_FULL.filter((a) =>
      article.relatedArticleSlugs.includes(a.slug)
    );
    const relatedProducts = ALL_PRODUCTS.filter((p) =>
      article.relatedProductIds.includes(p.id)
    );

    const sectionsHtml = article.sections
      .map((sec) => {
        const paras = (sec.paragraphs ?? []).map((p) => `<p>${escapeHtml(p)}</p>`).join('\n        ');
        const subs = (sec.subsections ?? [])
          .map(
            (sub) => `<h3>${escapeHtml(sub.heading)}</h3>
        ${sub.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n        ')}`
          )
          .join('\n        ');
        const steps = sec.steps?.length
          ? `<ol>${sec.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`
          : '';
        const bullets = sec.bullets?.length
          ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
          : '';
        return `<section id="${escapeHtml(sec.id)}">
        <h2>${escapeHtml(sec.heading)}</h2>
        ${paras}
        ${subs}
        ${steps}
        ${bullets}
      </section>`;
      })
      .join('\n      ');

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        articleSection: article.category,
        image: [`${origin}/og-image.png`],
        ...(article.datePublished ? { datePublished: article.datePublished } : {}),
        ...(article.dateModified ? { dateModified: article.dateModified } : {}),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': pageUrl,
        },
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${origin}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${origin}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${origin}/logo.png`,
            width: 512,
            height: 512,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Journal', item: `${origin}/journal` },
          { '@type': 'ListItem', position: 3, name: article.title, item: pageUrl },
        ],
      },
    ];

    if (article.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const articleExtraMeta: { property: string; content: string }[] = [];
    if (article.datePublished) {
      articleExtraMeta.push({ property: 'article:published_time', content: article.datePublished });
    }
    if (article.dateModified) {
      articleExtraMeta.push({ property: 'article:modified_time', content: article.dateModified });
    }

    routes.push({
      path: getJournalHref(article.slug),
      title: article.seoTitle,
      description: article.seoDescription,
      ogType: 'article',
      extraMeta: articleExtraMeta,
      bodyHtml: wrapDocument(`
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/journal">Journal</a> &gt; <span>${escapeHtml(article.title)}</span></nav>
        <article>
          <h1>${escapeHtml(article.title)}</h1>
          <p>${escapeHtml(article.category)} · ${escapeHtml(article.time)}${
            article.datePublished
              ? ` · Published <time datetime="${escapeHtml(article.datePublished)}">${escapeHtml(article.datePublished)}</time>`
              : ''
          }${
            article.dateModified
              ? ` · Updated <time datetime="${escapeHtml(article.dateModified)}">${escapeHtml(article.dateModified)}</time>`
              : ''
          }</p>
          ${article.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n          ')}
          ${sectionsHtml}
          <section>
            <h2>Key Takeaways</h2>
            <p>${escapeHtml(article.conclusion)}</p>
          </section>
          ${renderFaqSection('Frequently Asked Questions', article.faqs)}
        </article>
        ${renderProductList(relatedProducts, 'Featured Plants & Vessels Mentioned')}
        <section>
          <h2>Related Plant Care Guides</h2>
          <ul>
            ${relatedArticles
              .map(
                (ra) =>
                  `<li><a href="${getJournalHref(ra.slug)}">${escapeHtml(ra.title)}</a> — ${escapeHtml(ra.summary)}</li>`
              )
              .join('\n            ')}
          </ul>
          <p><a href="/journal">Back to All Journal Guides</a></p>
        </section>
      `),
      extraSchemas: [
        {
          id: 'vera-article-jsonld',
          data: { '@context': 'https://schema.org', '@graph': graph },
        },
      ],
    });
  }

  // 11. Individual Product Pages (/products/<slug>)
  for (const product of ALL_PRODUCTS) {
    const seo = buildProductSeo(product);
    const pageUrl = `${origin}${getProductHref(product.id)}`;
    const catHref = getCatalogueHref(product.cat);
    const relatedProducts = ALL_PRODUCTS.filter(
      (p) => p.id !== product.id && (p.cat === product.cat || p.collections.some((c) => product.collections.includes(c)))
    ).slice(0, 6);

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Collections', item: `${origin}/collections` },
          { '@type': 'ListItem', position: 3, name: product.cat, item: `${origin}${catHref}` },
          { '@type': 'ListItem', position: 4, name: product.name, item: pageUrl },
        ],
      },
    ];

    if (product.numericPrice !== null) {
      graph.unshift({
        '@type': 'Product',
        name: product.name,
        category: product.cat,
        description: product.desc,
        image: `${origin}/og-image.png`,
        url: pageUrl,
        brand: { '@type': 'Brand', name: SITE_NAME },
        offers: {
          '@type': 'Offer',
          price: product.numericPrice,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: pageUrl,
        },
      });
    }

    const matchingJournal = JOURNAL_ARTICLES.slice(0, 3);

    routes.push({
      path: getProductHref(product.id),
      title: seo.title,
      description: seo.description,
      ogType: 'product',
      bodyHtml: wrapDocument(`
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/collections">Collections</a> &gt; <a href="${catHref}">${escapeHtml(product.cat)}</a> &gt; <span>${escapeHtml(product.name)}</span></nav>
        <article>
          <h1>${escapeHtml(product.name)}</h1>
          <p>${escapeHtml(product.cat)} · ${escapeHtml(product.variant)} · ${escapeHtml(product.price)}</p>
          <p>${escapeHtml(product.desc)}</p>
          <section>
            <h2>Specifications &amp; Care Profile</h2>
            <ul>
              <li><strong>Category:</strong> <a href="${catHref}">${escapeHtml(product.cat)}</a></li>
              <li><strong>Finish / Variant:</strong> ${escapeHtml(product.variant)}</li>
              <li><strong>Dimensions / Details:</strong> ${escapeHtml(product.spec)}</li>
              <li><strong>Light Exposure:</strong> ${escapeHtml(product.light)}</li>
              <li><strong>Watering Guidance:</strong> ${escapeHtml(product.water)}</li>
              <li><strong>Care Difficulty:</strong> ${escapeHtml(product.care)}</li>
              <li><strong>Scale:</strong> ${escapeHtml(product.size)}</li>
              <li><strong>Pet Safety:</strong> ${product.petSafe ? 'Pet-friendly variety' : 'Keep out of reach of pets'}</li>
              ${product.spaces.length ? `<li><strong>Recommended Spaces:</strong> ${escapeHtml(product.spaces.join(', '))}</li>` : ''}
            </ul>
          </section>
          <section>
            <h2>Enquire About ${escapeHtml(product.name)}</h2>
            <p>VÉRA operates as a consultation-led botanical studio with no online checkout. Add ${escapeHtml(product.name)} to your <a href="/enquiry-cart">Enquiry Cart</a> or reach our team via <a href="/contact">Contact Studio</a> for availability, vessel pairings, and interior lighting advice.</p>
            <p><a href="${catHref}">Back to ${escapeHtml(product.cat)}</a> · <a href="/collections">Explore All Collections</a></p>
          </section>
        </article>
        ${renderProductList(relatedProducts, `Related ${product.cat} & Companion Pieces`)}
        <section>
          <h2>Styling &amp; Care Reading</h2>
          <ul>
            ${matchingJournal
              .map(
                (j) =>
                  `<li><a href="${getJournalHref(j.slug)}">${escapeHtml(j.title)}</a> — ${escapeHtml(j.summary)}</li>`
              )
              .join('\n            ')}
          </ul>
        </section>
      `),
      extraSchemas: [
        {
          id: 'vera-product-jsonld',
          data: { '@context': 'https://schema.org', '@graph': graph },
        },
      ],
    });
  }

  // Silence unused import lint warnings if ROUTE_PATHS/ROUTE_FAQS referenced only for completeness
  void ROUTE_PATHS;
  void ROUTE_FAQS;
  void (undefined as StaticRouteId | undefined);
  void (undefined as JournalArticleFull | undefined);

  return routes;
}

function replaceMeta(
  html: string,
  pattern: RegExp,
  replacement: string
): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function injectPageIntoTemplate(
  templateHtml: string,
  route: PrerenderRoute,
  origin: string
): string {
  const canonicalUrl = `${origin}${route.path}`;
  const ogImageUrl = `${origin}/og-image.png`;
  const escapedTitle = escapeHtml(route.title);
  const escapedDesc = escapeHtml(route.description);
  const escapedAlt = escapeHtml(`${route.title} — ${SITE_NAME}`);

  let html = templateHtml;

  html = replaceMeta(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
  html = replaceMeta(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapedDesc}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${INDEXABLE_ROBOTS_CONTENT}" />`
  );
  html = replaceMeta(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${route.ogType}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:site_name" content="${SITE_NAME}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapedTitle}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapedDesc}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapedAlt}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapedTitle}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapedDesc}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image:alt" content="${escapedAlt}" />`
  );

  // Inject article:published_time / article:modified_time meta tags when present
  if (route.extraMeta && route.extraMeta.length > 0) {
    const metaTags = route.extraMeta
      .map(
        (m) =>
          `    <meta property="${escapeHtml(m.property)}" content="${escapeHtml(m.content)}" />`
      )
      .join('\n');
    html = html.replace('</head>', `${metaTags}\n  </head>`);
  }

  // Inject route-specific valid JSON-LD schemas (FAQPage / ItemList / Product / Article / BreadcrumbList)
  const schemaTags = route.extraSchemas
    .map(
      (s) =>
        `    <script id="${escapeHtml(s.id)}" type="application/ld+json">${JSON.stringify(s.data)}</script>`
    )
    .join('\n');
  if (schemaTags) {
    html = html.replace('</head>', `${schemaTags}\n  </head>`);
  }

  // Inject real semantic HTML into #root for non-JS crawlers (React replaces cleanly on hydrate/mount)
  html = html.replace('<div id="root"></div>', `<div id="root">\n${route.bodyHtml}\n    </div>`);

  return html;
}

function getOutputFilePath(distDir: string, routePath: string): string {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  // Use cleanUrls-compatible .html files so Vercel serves /path with 200 OK and zero 308 redirect
  return path.join(distDir, `${clean}.html`);
}

function runPrerender(): void {
  const origin = resolveSiteOrigin({
    SITE_URL: process.env.SITE_URL,
    VITE_SITE_URL: process.env.VITE_SITE_URL,
    VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build before prerender.');
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  const routes = buildStaticRoutes(origin);

  const incoming = new Map<string, number>();
  const outgoing = new Map<string, number>();
  const routeSet = new Set(routes.map((r) => r.path));
  routes.forEach((r) => {
    incoming.set(r.path, 0);
    outgoing.set(r.path, 0);
  });

  for (const route of routes) {
    const html = injectPageIntoTemplate(templateHtml, route, origin);
    const outPath = getOutputFilePath(distDir, route.path);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');

    // Audit internal links emitted inside this prerendered page
    const hrefs = Array.from(html.matchAll(/<a\s+[^>]*href="(\/[^"#?]*)"/gi)).map((m) =>
      m[1] === '/' ? '/' : m[1].replace(/\/+$/, '').toLowerCase()
    );
    const uniqueHrefs = new Set(hrefs);
    outgoing.set(route.path, uniqueHrefs.size);
    for (const target of uniqueHrefs) {
      if (target !== route.path && routeSet.has(target)) {
        incoming.set(target, (incoming.get(target) ?? 0) + 1);
      }
    }
  }

  const orphans = routes.filter((r) => (incoming.get(r.path) ?? 0) === 0).map((r) => r.path);
  const deadEnds = routes.filter((r) => (outgoing.get(r.path) ?? 0) === 0).map((r) => r.path);

  console.log(
    `Prerendered ${routes.length} canonical HTML pages for ${origin} (orphans: ${orphans.length}, deadEnds: ${deadEnds.length})`
  );
  if (orphans.length > 0 || deadEnds.length > 0) {
    throw new Error(
      `Internal link check failed! orphans=${JSON.stringify(orphans)} deadEnds=${JSON.stringify(deadEnds)}`
    );
  }
}

runPrerender();
