import React, { useState, useEffect, useMemo } from 'react';
import { Header, FlavorPageId, HydrationPageId, StorePageId } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductsRow } from './components/ProductsRow';
import { CellularHealthSection } from './components/CellularHealthSection';
import { NutritionPillarsSection } from './components/NutritionPillarsSection';
import { WellnessPromiseSection } from './components/WellnessPromiseSection';
import { WhoWeAreSection } from './components/WhoWeAreSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { QurationSection } from './components/QurationSection';
import { ShopBySection } from './components/ShopBySection';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { QuizModal } from './components/QuizModal';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Footer } from './components/Footer';
import { SkinGlowPage } from './components/SkinGlowPage';
import { DeepSleepPage } from './components/DeepSleepPage';
import { EndurancePage } from './components/EndurancePage';
import { MentalBoostPage } from './components/MentalBoostPage';
import { AlkalineBottlePage } from './components/AlkalineBottlePage';
import { PRODUCTS } from './data/products';
import { Product, ProductVariant, CartItem, CategoryId, SubcategoryId } from './types/store';

const HASH_TO_PAGE: Record<string, StorePageId> = {
  '#/skin-glow': 'skin_glow',
  '#/deep-sleep': 'deep_sleep',
  '#/endurance': 'endurance',
  '#/mental-boost': 'mental_boost',
  '#/alkaline-hydration': 'alkaline_hydration',
  '#/1-liter': 'water_1l',
  '#/1-5-liter': 'water_1_5l'
};

const PAGE_TO_HASH: Record<FlavorPageId | HydrationPageId, string> = {
  skin_glow: '#/skin-glow',
  deep_sleep: '#/deep-sleep',
  endurance: '#/endurance',
  mental_boost: '#/mental-boost',
  alkaline_hydration: '#/alkaline-hydration',
  water_1l: '#/1-liter',
  water_1_5l: '#/1-5-liter'
};

function getPageFromHash(): StorePageId {
  return HASH_TO_PAGE[window.location.hash] || 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<StorePageId>(getPageFromHash);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeSubcategory, setActiveSubcategory] = useState<SubcategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State (Persisted)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('qure_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('qure_cart_items', JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  // Modal States
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState<string>('');

  // Cart totals
  const totalCartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  const totalCartPrice = useMemo(() => {
    return cartItems.reduce((acc, item) => {
      const unit = item.isSubscription ? item.selectedVariant.subscribePrice : item.selectedVariant.price;
      return acc + unit * item.quantity;
    }, 0);
  }, [cartItems]);

  // Add to Cart handler
  const handleAddToCart = (
    product: Product,
    variant: ProductVariant,
    isSubscription: boolean,
    quantity: number = 1,
    flavor?: string,
    frequency?: 'Every 2 Weeks' | 'Every Month' | 'Every 6 Weeks' | 'Every 2 Months'
  ) => {
    if (variant.stockStatus === 'Out of Stock' || variant.stockStatus === 'Currently unavailable') return;

    const itemId = `${product.id}-${variant.id}-${isSubscription ? 'sub' : 'one'}-${flavor || 'default'}`;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((it) => it.id === itemId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      } else {
        const newItem: CartItem = {
          id: itemId,
          product,
          selectedVariant: variant,
          selectedFlavor: flavor,
          isSubscription,
          subscriptionFrequency: isSubscription ? frequency || 'Every Month' : undefined,
          quantity
        };
        return [newItem, ...prevItems];
      }
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleProceedToCheckout = (discountAmount: number, promoCode: string) => {
    setCheckoutDiscount(discountAmount);
    setCheckoutPromoCode(promoCode);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderCompleted = () => {
    setCartItems([]);
  };

  // Filtered products for search or category filtering
  const displayedProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory === 'hydration' && p.category !== 'hydration') return false;
      if (activeCategory === 'nutrition' && p.category !== 'nutrition') return false;
      if (activeSubcategory !== 'all' && p.subcategory !== activeSubcategory) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, activeSubcategory, searchQuery]);

  const handleScrollToDifference = () => {
    const el = document.getElementById('discover-difference');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToQuration = () => {
    const el = document.getElementById('quration-science');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToHome = (category: CategoryId = 'all', subcategory: SubcategoryId = 'all', scrollToProducts = false) => {
    setActivePage('home');
    setActiveCategory(category);
    setActiveSubcategory(subcategory);
    if (window.location.hash in HASH_TO_PAGE) {
      window.history.pushState(null, '', '#/');
    }
    if (scrollToProducts) {
      setTimeout(() => {
        document.getElementById('discover-difference')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToFlavorPage = (flavor: FlavorPageId) => {
    const targetHash = PAGE_TO_HASH[flavor];
    setActivePage(flavor);
    setActiveCategory('nutrition');
    setActiveSubcategory(flavor);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHydrationPage = (page: HydrationPageId) => {
    const targetHash = PAGE_TO_HASH[page];
    setActivePage(page);
    setActiveCategory('hydration');
    setActiveSubcategory(page === 'water_1_5l' ? '1_5L' : page === 'water_1l' ? '1L' : 'all');
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#582c84] selection:text-white">
      {/* 1 & 2. Top Purple Logo Banner + Amazon Brand Navigation Bar */}
      <Header
        cartCount={totalCartCount}
        cartTotal={totalCartPrice}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          const wasOnSubpage = activePage !== 'home';
          setActivePage('home');
          if (window.location.hash in HASH_TO_PAGE) {
            window.history.pushState(null, '', '#/');
          }
          setActiveCategory(cat);
          if (wasOnSubpage) {
            if (cat !== 'all') {
              setTimeout(() => {
                document.getElementById('discover-difference')?.scrollIntoView({ behavior: 'smooth' });
              }, 60);
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }
        }}
        onSelectSubcategory={(sub) => {
          setActivePage('home');
          if (window.location.hash in HASH_TO_PAGE) {
            window.history.pushState(null, '', '#/');
          }
          setActiveSubcategory(sub);
        }}
        activePage={activePage}
        onSelectFlavorPage={navigateToFlavorPage}
        onSelectHydrationPage={navigateToHydrationPage}
        onSelectSkinGlow={() => navigateToFlavorPage('skin_glow')}
      />

      {/* Main Page Stream - Dedicated Flavor / Hydration Pages or Full Storefront */}
      <main className="flex-1">
        {activePage === 'skin_glow' ? (
          <SkinGlowPage
            onBackHome={() => navigateToHome('all', 'all', false)}
            onExploreHydration={() => navigateToHome('hydration', 'all', true)}
            onExploreAllNutrition={() => navigateToHome('nutrition', 'all', true)}
            onQuickViewProduct={(p) => setQuickViewProduct(p)}
          />
        ) : activePage === 'deep_sleep' ? (
          <DeepSleepPage
            onBackHome={() => navigateToHome('all', 'all', false)}
            onExploreHydration={() => navigateToHome('hydration', 'all', true)}
            onExploreAllNutrition={() => navigateToHome('nutrition', 'all', true)}
            onQuickViewProduct={(p) => setQuickViewProduct(p)}
          />
        ) : activePage === 'endurance' ? (
          <EndurancePage
            onBackHome={() => navigateToHome('all', 'all', false)}
            onExploreHydration={() => navigateToHome('hydration', 'all', true)}
            onExploreAllNutrition={() => navigateToHome('nutrition', 'all', true)}
            onQuickViewProduct={(p) => setQuickViewProduct(p)}
          />
        ) : activePage === 'mental_boost' ? (
          <MentalBoostPage
            onBackHome={() => navigateToHome('all', 'all', false)}
            onExploreHydration={() => navigateToHome('hydration', 'all', true)}
            onExploreAllNutrition={() => navigateToHome('nutrition', 'all', true)}
            onQuickViewProduct={(p) => setQuickViewProduct(p)}
          />
        ) : activePage === 'alkaline_hydration' || activePage === 'water_1l' || activePage === 'water_1_5l' ? (
          <AlkalineBottlePage
            bottleSize={activePage === 'water_1_5l' ? '1_5L' : '1L'}
            onBackHome={() => navigateToHome('all', 'all', false)}
            onExploreAllHydration={() => navigateToHome('hydration', 'all', true)}
            onExploreNutrition={() => navigateToHome('nutrition', 'all', true)}
            onSwitchBottleSize={navigateToHydrationPage}
            onQuickViewProduct={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            {/* 3. Hero Section: "Maximize Your Hydration" */}
            <HeroBanner
              onShopHydration={() => {
                setActiveCategory('hydration');
                handleScrollToDifference();
              }}
              onShopNutrition={() => {
                setActiveCategory('nutrition');
                handleScrollToDifference();
              }}
            />

            {/* 4. "Discover the QURE Difference" - 6 Products Row */}
            <div id="discover-difference">
              <ProductsRow
                products={displayedProducts}
                onAddToCart={(p, v, isSub) => handleAddToCart(p, v, isSub, 1)}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            </div>

            {/* 5. "ALKALINE HYDRATION, The Foundation for Cellular Health" */}
            <CellularHealthSection
              onLearnMore={handleScrollToQuration}
            />

            {/* 6. "Functional Nutrition 4 Pillars" (Boosting Energy, Improving Cognitive Function, etc.) */}
            <NutritionPillarsSection
              onSelectPillar={(pillarId) => {
                setActiveCategory('nutrition');
                setActiveSubcategory(pillarId as any);
                handleScrollToDifference();
              }}
            />

            {/* 7. "Our Wellness Promise" (Purple Band with 5 Seals) */}
            <WellnessPromiseSection />

            {/* 8. "Who We Are" (Hexagons + Mission text) */}
            <WhoWeAreSection
              onLearnMore={() => setIsQuizOpen(true)}
            />

            {/* 9. "testimonials" (Video with 1,000,000 Products Sold + Headline) */}
            <TestimonialsSection />

            {/* 10. "QURATION - The Unique Proprietary Alkalizing Process" */}
            <div id="quration-science">
              <QurationSection />
            </div>

            {/* 11. "Shop By" (Two Large Purple Cards: Alkaline Hydration & Functional Nutrition) */}
            <ShopBySection
              onSelectCategory={(cat) => {
                setActiveCategory(cat);
                setActiveSubcategory('all');
                handleScrollToDifference();
              }}
            />
          </>
        )}
      </main>

      {/* Footer (Preserved untouched on Home & Functional Nutrition; Hydration page uses Reference A dark-purple footer) */}
      {!(activePage === 'alkaline_hydration' || activePage === 'water_1l' || activePage === 'water_1_5l') && (
        <Footer
          onSelectCategory={(cat) => navigateToHome(cat, 'all', true)}
          onSelectSubcategory={(sub) => navigateToHome('all', sub, true)}
          onSelectFlavorPage={navigateToFlavorPage}
          onSelectHydrationPage={navigateToHydrationPage}
          onSelectSkinGlow={() => navigateToFlavorPage('skin_glow')}
        />
      )}

      {/* Mobile Sticky Bottom Bar */}
      {!(activePage === 'alkaline_hydration' || activePage === 'water_1l' || activePage === 'water_1_5l') && (
        <MobileBottomBar
          activeCategory={activeCategory}
          onSelectCategory={(cat) => navigateToHome(cat, 'all', true)}
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
        />
      )}

      {/* Quick View Product Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Simulated 1-Click Amazon Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        discountAmount={checkoutDiscount}
        promoCode={checkoutPromoCode}
        onOrderCompleted={handleOrderCompleted}
      />

      {/* Routine & Hydration Matcher Modal */}
      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddToCart={(p, v, isSub) => handleAddToCart(p, v, isSub, 1)}
        onQuickView={(p) => setQuickViewProduct(p)}
      />
    </div>
  );
}
