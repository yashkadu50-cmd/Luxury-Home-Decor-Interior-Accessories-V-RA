/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ALL_PRODUCTS } from './data/veraData';
import { usePageSeo } from './seo/usePageSeo';
import {
  getCatalogueHref,
  getJournalHref,
  getProductHref,
  getRouteHref,
  isRouteHash,
  parseLocation,
  resolveCatalogueSlug,
  scrollToSection,
  StaticRouteId,
} from './utils/navigation';
import {
  BagItem,
  Product,
  ProductCategory,
  RouteId,
  SubmittedEnquiry,
} from './types';

const CataloguePage = lazy(() =>
  import('./pages/CataloguePage').then((m) => ({ default: m.CataloguePage }))
);
const CollectionsPage = lazy(() =>
  import('./pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage }))
);
const DiscoveryPage = lazy(() =>
  import('./pages/DiscoveryPage').then((m) => ({ default: m.DiscoveryPage }))
);
const JournalPage = lazy(() =>
  import('./pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const JournalArticlePage = lazy(() =>
  import('./pages/JournalArticlePage').then((m) => ({ default: m.JournalArticlePage }))
);
const StoryPage = lazy(() =>
  import('./pages/StoryPage').then((m) => ({ default: m.StoryPage }))
);
const EnquiryPage = lazy(() =>
  import('./pages/EnquiryPage').then((m) => ({ default: m.EnquiryPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const EnquiryDrawer = lazy(() =>
  import('./components/EnquiryDrawer').then((m) => ({ default: m.EnquiryDrawer }))
);
const WishlistDrawer = lazy(() =>
  import('./components/WishlistDrawer').then((m) => ({ default: m.WishlistDrawer }))
);
const FinderModal = lazy(() =>
  import('./components/FinderModal').then((m) => ({ default: m.FinderModal }))
);

function RouteLoadingFallback() {
  return (
    <div
      className="flex-1 min-h-[60vh] max-w-7xl mx-auto w-full px-5 md:px-8 py-16 flex items-center justify-center"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
        Loading…
      </span>
    </div>
  );
}

function readInitialLocation() {
  return parseLocation(window.location.pathname, window.location.hash);
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [initialLoc] = useState(() => readInitialLocation());
  const [route, setRoute] = useState<RouteId>(initialLoc.route);
  const [productSlug, setProductSlug] = useState<string | null>(initialLoc.productSlug);
  const [articleSlug, setArticleSlug] = useState<string | null>(initialLoc.articleSlug);
  const [catalogueSlug, setCatalogueSlug] = useState<string | null>(initialLoc.catalogueSlug);

  // Immediately canonicalize legacy URLs, trailing slashes, uppercase paths, or hash URLs
  useEffect(() => {
    if (initialLoc.canonicalPath) {
      const target = `${initialLoc.canonicalPath}${
        window.location.hash && !isRouteHash(window.location.hash) ? window.location.hash : ''
      }`;
      window.history.replaceState(null, '', target);
    }
  }, [initialLoc.canonicalPath]);

  const resolvedCatalogue = resolveCatalogueSlug(catalogueSlug);

  const activeProduct =
    route === 'product' && productSlug
      ? ALL_PRODUCTS.find((p) => p.id.toLowerCase() === productSlug) ?? null
      : null;

  usePageSeo(route, activeProduct, null, catalogueSlug, route !== 'journal-article');

  const [bag, setBag] = useState<BagItem[]>(() => loadJSON<BagItem[]>('vera_bag', []));
  const [wishlist, setWishlist] = useState<string[]>(() => loadJSON<string[]>('vera_wishlist', []));
  const [recentEnquiries, setRecentEnquiries] = useState<SubmittedEnquiry[]>(() =>
    loadJSON<SubmittedEnquiry[]>('vera_enquiries', [])
  );

  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const [defaultEnquiryType, setDefaultEnquiryType] = useState('Personal Home');

  useEffect(() => {
    try {
      localStorage.setItem('vera_bag', JSON.stringify(bag));
    } catch {
      // ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem('vera_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('vera_enquiries', JSON.stringify(recentEnquiries));
    } catch {
      // ignore
    }
  }, [recentEnquiries]);

  useEffect(() => {
    const syncFromUrl = () => {
      const next = parseLocation(window.location.pathname, window.location.hash);
      setRoute(next.route);
      setProductSlug(next.productSlug);
      setArticleSlug(next.articleSlug);
      setCatalogueSlug(next.catalogueSlug);

      if (next.canonicalPath) {
        const preservedHash =
          window.location.hash && !isRouteHash(window.location.hash) ? window.location.hash : '';
        window.history.replaceState(null, '', `${next.canonicalPath}${preservedHash}`);
      }

      if (window.location.hash && !isRouteHash(window.location.hash)) {
        const targetId = window.location.hash.replace(/^#/, '');
        if (targetId) window.setTimeout(() => scrollToSection(targetId), 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    const onHashChange = () => {
      const currentHash = window.location.hash;
      if (currentHash && !isRouteHash(currentHash)) {
        const targetId = currentHash.replace(/^#/, '');
        if (targetId) scrollToSection(targetId);
        return;
      }
      syncFromUrl();
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const navigate = useCallback((target: StaticRouteId, sectionId?: string) => {
    setRoute(target);
    setProductSlug(null);
    setArticleSlug(null);
    if (target === 'catalogue') {
      setCatalogueSlug(null);
    }
    const desiredPath = getRouteHref(target);
    if (window.location.pathname !== desiredPath || window.location.hash) {
      window.history.pushState(null, '', desiredPath);
    }
    if (sectionId) {
      window.setTimeout(() => scrollToSection(sectionId), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const navigateProduct = useCallback((product: Product) => {
    setRoute('product');
    setProductSlug(product.id);
    setArticleSlug(null);
    const desiredPath = getProductHref(product.id);
    if (window.location.pathname !== desiredPath || window.location.hash) {
      window.history.pushState(null, '', desiredPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateArticle = useCallback((slug: string) => {
    setRoute('journal-article');
    setProductSlug(null);
    setArticleSlug(slug.toLowerCase());
    const desiredPath = getJournalHref(slug);
    if (window.location.pathname !== desiredPath || window.location.hash) {
      window.history.pushState(null, '', desiredPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateCatalogue = useCallback(
    (category: ProductCategory = 'All', collectionSlug?: string) => {
      const desiredPath = getCatalogueHref(category, collectionSlug ?? null);
      const nextSlug =
        desiredPath === '/collections' ? null : desiredPath.replace(/^\/collections\//, '');
      setRoute('catalogue');
      setProductSlug(null);
      setArticleSlug(null);
      setCatalogueSlug(nextSlug);
      if (window.location.pathname !== desiredPath || window.location.hash) {
        window.history.pushState(null, '', desiredPath);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleAddToBag = useCallback((product: Product, note = '', openDrawer = true) => {
    const trimmedNote = note.trim();
    const key = `${product.id}::${trimmedNote}`;
    setBag((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          name: product.name,
          price: product.price,
          variant: product.variant || product.spec,
          note: trimmedNote,
          qty: 1,
          img: product.img,
        },
      ];
    });
    if (openDrawer) {
      setDefaultEnquiryType('Personal Home');
      setBagOpen(true);
    }
  }, []);

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const handleUpdateNote = useCallback((key: string, note: string) => {
    setBag((prev) => prev.map((i) => (i.key === key ? { ...i, note } : i)));
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setBag((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const handleToggleWishlist = useCallback((name: string) => {
    setWishlist((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  }, []);

  const handleSubmitEnquiry = useCallback(
    (info: Omit<SubmittedEnquiry, 'ref' | 'date' | 'itemCount'>): SubmittedEnquiry => {
      const ref = `VERA-${Math.floor(100000 + Math.random() * 900000)}`;
      const itemCount = bag.reduce((sum, i) => sum + i.qty, 0);
      const record: SubmittedEnquiry = {
        ...info,
        ref,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        itemCount,
      };
      setRecentEnquiries((prev) => [record, ...prev]);
      setBag([]);
      return record;
    },
    [bag]
  );

  const handleOpenB2BEnquiry = useCallback(() => {
    setDefaultEnquiryType('Interior Design Project');
    setBagOpen(true);
  }, []);

  const handleStartB2BPage = useCallback(() => {
    setDefaultEnquiryType('Interior Design Project');
    navigate('contact', 'enquiry-form');
  }, [navigate]);

  const bagCount = bag.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        route={route}
        onNavigate={navigate}
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        onOpenBag={() => setBagOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onSelectProduct={navigateProduct}
      />

      <div className="flex-1 flex flex-col">
        {route === 'home' && (
          <HomePage
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={(p) => handleAddToBag(p, '', true)}
            onSelectProduct={navigateProduct}
            onOpenFinder={() => setFinderOpen(true)}
            onOpenB2BEnquiry={handleOpenB2BEnquiry}
            onNavigate={navigate}
            onNavigateCatalogue={navigateCatalogue}
            onNavigateArticle={navigateArticle}
          />
        )}

        <Suspense fallback={<RouteLoadingFallback />}>
          {route === 'catalogue' && (
            <CataloguePage
              key={catalogueSlug ?? 'all'}
              initialCategory={resolvedCatalogue.category}
              initialCollectionId={resolvedCatalogue.collectionId}
              curatedView={resolvedCatalogue.curatedView}
              onClearCollection={() => navigateCatalogue('All')}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onAddToBag={(p) => handleAddToBag(p, '', false)}
              onSelectProduct={navigateProduct}
              onNavigate={navigate}
              onNavigateCatalogue={navigateCatalogue}
            />
          )}

          {route === 'collections' && (
            <CollectionsPage
              onExploreCollection={navigateCatalogue}
              onNavigate={navigate}
            />
          )}

          {route === 'discovery' && (
            <DiscoveryPage
              onSelectProduct={navigateProduct}
              onAddToBag={(p) => handleAddToBag(p, '', true)}
              onNavigate={navigate}
              onNavigateCatalogue={navigateCatalogue}
            />
          )}

          {route === 'journal' && (
            <JournalPage
              onNavigateArticle={navigateArticle}
              onNavigate={navigate}
              onNavigateCatalogue={navigateCatalogue}
            />
          )}

          {route === 'journal-article' && (
            <JournalArticlePage
              articleSlug={articleSlug}
              onNavigate={navigate}
              onNavigateArticle={navigateArticle}
              onSelectProduct={navigateProduct}
            />
          )}

          {route === 'story' && (
            <StoryPage
              onStartB2BEnquiry={handleStartB2BPage}
              onNavigate={navigate}
            />
          )}

          {(route === 'enquiry' || route === 'contact') && (
            <EnquiryPage
              mode={route === 'contact' ? 'contact' : 'cart'}
              bag={bag}
              defaultEnquiryType={defaultEnquiryType}
              recentEnquiries={recentEnquiries}
              onUpdateQty={handleUpdateQty}
              onUpdateNote={handleUpdateNote}
              onRemoveItem={handleRemoveItem}
              onSubmitEnquiry={handleSubmitEnquiry}
              onNavigate={navigate}
            />
          )}

          {route === 'product' && (
            <ProductDetailPage
              product={activeProduct}
              lastCollectionId={resolvedCatalogue.collectionId}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onAddToBag={handleAddToBag}
              onNavigate={navigate}
              onNavigateCatalogue={navigateCatalogue}
              onSelectProduct={navigateProduct}
            />
          )}
        </Suspense>
      </div>

      <Footer onNavigate={navigate} onNavigateCatalogue={navigateCatalogue} />

      {bagOpen && (
        <Suspense fallback={null}>
          <EnquiryDrawer
            open={bagOpen}
            onClose={() => setBagOpen(false)}
            bag={bag}
            defaultEnquiryType={defaultEnquiryType}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onSubmitEnquiry={handleSubmitEnquiry}
            onOpenFullPage={() => navigate('enquiry')}
          />
        </Suspense>
      )}

      {wishlistOpen && (
        <Suspense fallback={null}>
          <WishlistDrawer
            open={wishlistOpen}
            onClose={() => setWishlistOpen(false)}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={(p) => handleAddToBag(p, '', true)}
            onSelectProduct={navigateProduct}
          />
        </Suspense>
      )}

      {finderOpen && (
        <Suspense fallback={null}>
          <FinderModal
            open={finderOpen}
            onClose={() => setFinderOpen(false)}
            onAddToBag={(p) => handleAddToBag(p, '', true)}
            onSelectProduct={navigateProduct}
            onOpenFullFinder={() => navigate('discovery')}
          />
        </Suspense>
      )}
    </div>
  );
}
