import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Droplets,
  FlaskConical,
  Leaf,
  Mountain,
  Shield,
  ShieldCheck,
  ShoppingCart,
  Waves,
  Zap
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product, ProductVariant } from '../types/store';

export type BottleSizeOption = '1L' | '1_5L';

interface AlkalineBottlePageProps {
  bottleSize: BottleSizeOption;
  onBackHome: () => void;
  onExploreAllHydration: () => void;
  onExploreNutrition: () => void;
  onSwitchBottleSize: (target: 'water_1l' | 'water_1_5l') => void;
  onQuickViewProduct: (product: Product) => void;
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    isSubscription: boolean,
    quantity?: number
  ) => void;
}

const HERO_BADGES = [
  { id: 'ph10', line1: '10 pH', line2: 'Alkaline', Icon: Droplets },
  { id: 'electrolytes', line1: 'Infused with', line2: 'Electrolytes', Icon: Zap },
  { id: 'smooth', line1: 'Silky Smooth', line2: 'Taste', Icon: Leaf },
  { id: 'daily', line1: 'Daily', line2: 'Hydration', Icon: Shield }
];

const PURPLE_BAR_PILLARS = [
  { id: 'ph', line1: '10 pH', line2: 'Ionized Alkaline', Icon: Droplets },
  { id: 'electrolytes', line1: 'Infused with', line2: 'Electrolytes', Icon: Zap },
  { id: 'wellness', line1: 'Supports', line2: 'Daily Wellness', Icon: Leaf },
  { id: 'purified', line1: 'Purified for', line2: 'Superior Quality', Icon: FlaskConical },
  { id: 'additives', line1: 'No Artificial', line2: 'Additives', Icon: ShieldCheck }
];

const PROCESS_RIGHT_HIGHLIGHTS = [
  { id: 'purity', line1: 'Purified', line2: 'for Purity', Icon: Mountain },
  { id: 'minerals', line1: 'Mineral-Rich', line2: 'Electrolytes', Icon: Waves },
  { id: 'smoothness', line1: 'Refreshingly', line2: 'Smooth', Icon: Leaf }
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Multi-Stage Micro Purification',
    desc: 'Sediment filtration, activated carbon, and reverse osmosis remove microscopic impurities.'
  },
  {
    step: '02',
    title: 'Natural Ionic Alkaline Minerals',
    desc: 'Infused through natural alkaline mineral beds rich in potassium, calcium, and magnesium.'
  },
  {
    step: '03',
    title: 'Proprietary Quration',
    desc: 'Stabilizes a strong 10.0 pH balance with micro-clustered cellular hydration structure.'
  },
  {
    step: '04',
    title: 'Crisp & Silky Palate',
    desc: 'Delivers zero-bitter, zero-sodium, silky-smooth hydration for everyday wellness.'
  }
];

export const AlkalineBottlePage: React.FC<AlkalineBottlePageProps> = ({
  bottleSize,
  onBackHome,
  onExploreAllHydration,
  onQuickViewProduct,
  onAddToCart
}) => {
  const [selectedSize, setSelectedSize] = useState<BottleSizeOption>(bottleSize);
  const [selectedPackIdx, setSelectedPackIdx] = useState<number>(0);
  const [showProcessDetails, setShowProcessDetails] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);

  useEffect(() => {
    setSelectedSize(bottleSize);
    setSelectedPackIdx(0);
  }, [bottleSize]);

  const activeProductId =
    selectedSize === '1L' ? 'qure-water-1l' : 'qure-water-1-5l';
  const activeProduct =
    PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[2];
  const activeVariant =
    activeProduct.variants[selectedPackIdx] || activeProduct.variants[0];

  const isOutOfStock =
    activeVariant.stockStatus === 'Out of Stock' ||
    activeVariant.stockStatus === 'Currently unavailable';

  const handleSelectSize = (size: BottleSizeOption) => {
    setSelectedSize(size);
    setSelectedPackIdx(0);
    const targetHash = size === '1L' ? '#/1-liter' : '#/1-5-liter';
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div
      className="bg-white text-slate-900 overflow-x-hidden"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* SECTION 1: FULL-WIDTH PHOTOGRAPHIC WATER SPLASH HERO */}
      <section className="relative overflow-hidden bg-[#0853a4] text-white md:min-h-[430px] lg:min-h-[470px] flex items-center">
        {/* Background Left Blurred Sky-to-Forest Photograph */}
        <img
          src="/assets/store/hydration/hero_left_bg_refA_hd.webp"
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-left pointer-events-none select-none"
        />

        {/* Desktop Prominent Photographic Bottle & Water Splash Layer (Matching Reference A, never clipping cap) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute right-0 top-0 bottom-0 h-full pointer-events-none select-none overflow-hidden"
        >
          <img
            src="/assets/store/hydration/hero_bottle_splash_refA_hd.webp"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-auto max-w-none object-contain object-right"
          />
        </div>

        {/* Hero Foreground Container */}
        <div className="relative z-10 w-full max-w-[1140px] mx-auto px-5 sm:px-8 pt-8 pb-4 md:py-12">
          <div className="max-w-[460px] space-y-3.5 sm:space-y-4">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-white/95">
              PREMIUM ALKALINE WATER
            </p>
            <h1 className="text-[34px] sm:text-[48px] lg:text-[52px] font-bold leading-[1.06] tracking-[-0.02em] text-white drop-shadow-xs">
              Hydration
              <br />
              at a Higher
              <br />
              Standard
            </h1>
            <p className="text-sm sm:text-[15px] text-white/95 font-normal leading-[1.45] max-w-[385px]">
              Premium 10 pH Ionized Alkaline Water with a silky smooth taste and
              essential electrolytes.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('find-your-qure-water')}
                className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-[#481c6e] font-bold text-sm px-6 py-2.5 min-h-[44px] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Shop QURE Water</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* 4 Bottom Hero Benefit Icons */}
            <div className="grid grid-cols-4 gap-1.5 sm:gap-4 max-w-[400px] pt-2">
              {HERO_BADGES.map(({ id, line1, line2, Icon }) => (
                <div
                  key={id}
                  className="flex flex-col items-center text-center space-y-1.5"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[1.5px] border-white/85 bg-white/5 flex items-center justify-center">
                    <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white stroke-[1.75]" />
                  </div>
                  <span className="text-[9.5px] sm:text-[10px] leading-[1.2] font-medium text-white/95">
                    {line1}
                    <br />
                    {line2}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile / Small Screen Hero Bottle Splash Image */}
          <div className="md:hidden mt-5 -mx-5 sm:-mx-8 overflow-hidden">
            <img
              src="/assets/store/hydration/hero_bottle_splash_refA_hd.webp"
              alt="QURE 10 pH Ionized Alkaline Water Bottle with Splash"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[300px] object-cover object-right block select-none"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: THE QURE DIFFERENCE (EDITORIAL DIAGONAL SPLIT) */}
      <section
        id="the-qure-difference"
        className="relative bg-white overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch min-h-[260px] md:min-h-[330px] lg:min-h-[360px]">
          {/* Left Lifestyle Photograph matching Reference A */}
          <div className="md:col-span-6 lg:col-span-6 relative overflow-hidden h-[230px] sm:h-[290px] md:h-auto">
            <img
              src="/assets/store/hydration/diff_woman_refA_hd.webp"
              alt="Woman drinking QURE 10 pH Alkaline Water outdoors"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-left md:object-right block select-none"
            />
          </div>

          {/* Right White Editorial Panel with Clean Diagonal Match (No Decorative Stripes) */}
          <div className="md:col-span-6 lg:col-span-6 bg-white relative flex items-center px-5 sm:px-10 lg:px-12 py-8 md:py-12">
            {/* Soft Faint Organic Leaf Shadow Subtle Silhouette matching Reference A */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 280"
              className="hidden md:block absolute right-0 top-0 h-full w-auto text-slate-300/35 pointer-events-none select-none blur-[6px]"
              fill="currentColor"
            >
              <path d="M260 0 C210 22, 175 68, 155 110 C190 95, 228 84, 260 80 Z" />
              <path d="M260 55 C205 90, 168 140, 148 188 C186 168, 224 152, 260 144 Z" />
              <path d="M260 128 C215 164, 185 212, 170 258 C202 238, 232 220, 260 212 Z" />
            </svg>

            <div className="relative z-10 max-w-[470px] space-y-3.5">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#481c6e]">
                THE QURE DIFFERENCE
              </p>
              <h2 className="text-2xl sm:text-[31px] lg:text-[34px] font-bold leading-[1.15] tracking-[-0.015em] text-[#280f42]">
                The Best Tasting &amp; Highest pH Alkaline Water in the Market.
              </h2>
              <p className="text-sm sm:text-[14.5px] text-slate-700 leading-relaxed font-normal">
                More than just water—QURE is premium hydration that helps you
                feel balanced, refreshed, and ready for what&apos;s next.
              </p>
              <div className="pt-1">
                <div className="w-14 h-[3.5px] bg-[#481c6e] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DEEP PURPLE 5-ITEM BENEFITS STRIP */}
      <section className="bg-[#481c6e] text-white">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-8 py-7 sm:py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-y-6 md:gap-y-0 md:divide-x md:divide-white/25">
            {PURPLE_BAR_PILLARS.map(({ id, line1, line2, Icon }) => (
              <div
                key={id}
                className="flex flex-col items-center text-center px-3 sm:px-4 space-y-2.5 last:col-span-2 sm:last:col-span-1"
              >
                <div className="w-11 h-11 rounded-full border-[1.5px] border-white/85 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white stroke-[1.75]" />
                </div>
                <p className="text-xs sm:text-[13px] leading-snug font-medium text-white">
                  {line1}
                  <br />
                  {line2}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: PURITY YOU CAN FEEL (WATERFALL + 1.5 L & 1 L BOTTLES ON ROCKS) */}
      <section
        id="purity-you-can-feel"
        className="relative bg-white overflow-hidden"
      >
        {/* Desktop Waterfall + Bottles Photographic Backdrop Layer Matching Reference A (zero cap/base clipping) */}
        <div
          className="hidden lg:flex absolute top-0 bottom-0 right-0 h-full select-none"
          style={{ left: '30%' }}
        >
          {/* Left-to-center: White feather -> sun -> exact uncropped bottles on mossy rocks -> waterfall */}
          <div className="relative h-full shrink-0">
            <img
              src="/assets/store/hydration/waterfall_bottles_refA_hd.webp"
              alt="QURE Water 1.5 L and 1 L bottles standing on mossy rocks before a waterfall"
              referrerPolicy="no-referrer"
              className="h-full w-auto max-w-none block pointer-events-none"
            />
            {/* Interactive 1.5 L & 1 L Pills Locked Directly Beneath Each Bottle on the Mossy Rocks */}
            <button
              type="button"
              onClick={() => {
                handleSelectSize('1_5L');
                scrollToSection('find-your-qure-water');
              }}
              className={`absolute bottom-2.5 left-[37%] -translate-x-1/2 z-20 px-4 py-1 rounded-full text-xs font-bold shadow-md border transition-colors cursor-pointer ${
                selectedSize === '1_5L'
                  ? 'bg-[#481c6e] text-white border-[#481c6e]'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-[#481c6e] hover:text-[#481c6e]'
              }`}
            >
              1.5 L
            </button>
            <button
              type="button"
              onClick={() => {
                handleSelectSize('1L');
                scrollToSection('find-your-qure-water');
              }}
              className={`absolute bottom-2.5 left-[58.5%] -translate-x-1/2 z-20 px-4 py-1 rounded-full text-xs font-bold shadow-md border transition-colors cursor-pointer ${
                selectedSize === '1L'
                  ? 'bg-[#481c6e] text-white border-[#481c6e]'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-[#481c6e] hover:text-[#481c6e]'
              }`}
            >
              1 L
            </button>
          </div>
          {/* Right extension: Seamless mirrored waterfall cascading behind the 3 white icons */}
          <div aria-hidden="true" className="relative h-full flex-1 overflow-hidden pointer-events-none">
            <img
              src="/assets/store/hydration/waterfall_right_fill_hd.webp"
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-left"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(16, 40, 52, 0.25) 0%, rgba(16, 36, 46, 0.55) 100%)'
              }}
            />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="relative z-10 max-w-[1140px] mx-auto px-5 sm:px-8 py-8 sm:py-10 lg:py-12 min-h-[330px] lg:min-h-[360px] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pointer-events-none">
          {/* Left Text Block on White */}
          <div className="lg:col-span-5 space-y-3.5 max-w-[390px] pointer-events-auto">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#481c6e]">
              NATURALLY INSPIRED
            </p>
            <h2 className="text-3xl sm:text-[38px] font-bold leading-[1.1] tracking-[-0.015em] text-[#280f42]">
              Purity
              <br />
              You Can Feel.
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              Inspired by nature and perfected by QURE, our alkaline water is
              carefully purified and enriched with essential electrolytes for
              cleaner, smoother, and more refreshing hydration—every day.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowProcessDetails((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-[#481c6e] hover:bg-[#381458] text-white font-semibold text-sm px-6 py-2.5 min-h-[44px] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>
                  {showProcessDetails ? 'Hide Our Process' : 'Learn Our Process'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Bottle Display & Pills */}
          <div className="lg:col-span-4 flex flex-col items-center justify-end pointer-events-auto">
            <div className="lg:hidden w-full rounded-2xl overflow-hidden shadow-sm mb-3">
              <img
                src="/assets/store/hydration/waterfall_bottles_refA_hd.webp"
                alt="QURE Water 1.5 L and 1 L bottles standing on mossy rocks before a waterfall"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain block"
              />
            </div>

            <div className="lg:hidden flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  handleSelectSize('1_5L');
                  scrollToSection('find-your-qure-water');
                }}
                className={`px-5 py-1.5 min-h-[38px] rounded-full text-xs font-bold shadow-md border transition-colors cursor-pointer ${
                  selectedSize === '1_5L'
                    ? 'bg-[#481c6e] text-white border-[#481c6e]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-[#481c6e] hover:text-[#481c6e]'
                }`}
              >
                1.5 L
              </button>
              <button
                type="button"
                onClick={() => {
                  handleSelectSize('1L');
                  scrollToSection('find-your-qure-water');
                }}
                className={`px-5 py-1.5 min-h-[38px] rounded-full text-xs font-bold shadow-md border transition-colors cursor-pointer ${
                  selectedSize === '1L'
                    ? 'bg-[#481c6e] text-white border-[#481c6e]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-[#481c6e] hover:text-[#481c6e]'
                }`}
              >
                1 L
              </button>
            </div>
          </div>

          {/* Right 3 Callouts on Waterfall Background */}
          <div className="lg:col-span-3 flex flex-col justify-center">
            <div className="rounded-2xl bg-[#1f3b49] lg:bg-transparent p-5 lg:p-0 space-y-5 text-white">
              {PROCESS_RIGHT_HIGHLIGHTS.map(({ id, line1, line2, Icon }) => (
                <div key={id} className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full border-[1.5px] border-white/85 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white stroke-[1.75]" />
                  </div>
                  <span className="text-sm font-medium leading-tight drop-shadow-xs">
                    {line1}
                    <br />
                    {line2}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Collapsible Quration Process Drawer (Opened only on Learn Our Process click) */}
        {showProcessDetails && (
          <div className="relative z-10 bg-slate-50 border-t border-slate-200 py-8 px-5 sm:px-8">
            <div className="max-w-[1140px] mx-auto">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#481c6e]">
                    10-STAGE QURATION SCIENCE
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    How QURE Achieves Stable 10.0 pH Hydration
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowProcessDetails(false)}
                  className="text-xs font-semibold text-[#481c6e] hover:underline cursor-pointer"
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5"
                  >
                    <span className="inline-block text-[11px] font-bold text-[#481c6e]">
                      STAGE {item.step}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 5: FIND YOUR QURE WATER (EXACT 2-CARD SELECTION LAYOUT — NO SEPARATE BOX BELOW) */}
      <section
        id="find-your-qure-water"
        className="bg-white border-t border-slate-100 py-10 sm:py-14"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
            {/* Left Intro & Live Selected-Variant Controls */}
            <div className="lg:col-span-4 lg:border-r lg:border-slate-300/80 lg:pr-8 space-y-3.5">
              <h2 className="text-3xl sm:text-[38px] font-bold leading-[1.08] tracking-[-0.02em] text-[#280f42]">
                Find Your
                <br />
                <span className="text-[#481c6e]">QURE</span> Water
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-[290px]">
                Premium alkaline hydration for your everyday wellness.
              </p>

              {/* Inline Selected Variant Live Summary & Pack Switch */}
              <div className="pt-0.5 space-y-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  <span className="font-bold text-[#280f42]">
                    {selectedSize === '1L' ? 'QURE Water 1 L' : 'QURE Water 1.5 L'}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="font-bold text-slate-900">
                    ${activeVariant.price.toFixed(2)}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span
                    className={`font-semibold ${
                      isOutOfStock ? 'text-[#c45500]' : 'text-emerald-700'
                    }`}
                  >
                    {activeVariant.stockStatus === 'Out of Stock'
                      ? 'Currently unavailable'
                      : activeVariant.stockStatus}
                  </span>
                </div>

                {activeProduct.variants.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {activeProduct.variants.map((variant, idx) => (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedPackIdx(idx)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                          selectedPackIdx === idx
                            ? 'bg-purple-50 border-[#481c6e] text-[#481c6e]'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {variant.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons: Shop All Sizes + Connected Add to Cart */}
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onQuickViewProduct(activeProduct)}
                  className="inline-flex items-center gap-2 bg-[#481c6e] hover:bg-[#381458] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <span>Shop All Sizes</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => {
                    if (!isOutOfStock) {
                      onAddToCart(activeProduct, activeVariant, false, 1);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all ${
                    isOutOfStock
                      ? 'bg-slate-200 text-slate-500 border-slate-200 cursor-not-allowed'
                      : 'bg-white text-[#481c6e] border-[#481c6e] hover:bg-purple-50 cursor-pointer'
                  }`}
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
                </button>
              </div>
            </div>

            {/* Right Two Large Selectable Cards: ONLY 1 L and 1.5 L */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Card 1: QURE Water 1 L */}
              <button
                type="button"
                onClick={() => handleSelectSize('1L')}
                aria-pressed={selectedSize === '1L'}
                className={`group relative overflow-hidden rounded-2xl px-6 py-4 text-left transition-all cursor-pointer h-[220px] sm:h-[235px] flex items-end justify-between ${
                  selectedSize === '1L'
                    ? 'bg-[#f4effa] ring-2 ring-[#481c6e] shadow-md'
                    : 'bg-[#f0f0f2] border border-slate-200/70 hover:border-[#481c6e]/40 hover:shadow-sm'
                }`}
              >
                {/* Soft Palm Leaf Shadow Backdrop in Upper Right Matching Reference A */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 200"
                  className="absolute right-0 top-0 h-[82%] w-auto text-slate-400/20 pointer-events-none select-none blur-[5px]"
                  fill="currentColor"
                >
                  <path d="M220 0 C175 20, 140 58, 122 92 C158 76, 194 64, 220 58 Z" />
                  <path d="M220 42 C172 74, 138 115, 118 156 C158 136, 192 118, 220 108 Z" />
                  <path d="M220 105 C182 135, 158 168, 146 196 C175 180, 198 166, 220 158 Z" />
                </svg>

                {/* Upright Unstretched 1 L Bottle Centered Inside Card */}
                <div className="absolute inset-0 flex items-center justify-end pr-12 sm:justify-center sm:pr-0 py-2.5 pointer-events-none">
                  <img
                    src="/assets/store/hydration/bottle_1l_single_hd.webp"
                    alt="QURE Water 1 L Bottle"
                    referrerPolicy="no-referrer"
                    className="h-[195px] sm:h-[210px] w-auto object-contain drop-shadow-[0_10px_14px_rgba(15,23,42,0.16)] transition-transform duration-300 group-hover:scale-[1.03] select-none"
                  />
                </div>

                {/* Bottom-Left Label & Bottom-Right Arrow Button */}
                <div className="relative z-10">
                  <div className="text-xs font-semibold text-slate-900">
                    QURE Water
                  </div>
                  <div className="text-2xl sm:text-[26px] font-bold text-slate-900 leading-none mt-1">
                    1 L
                  </div>
                </div>

                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectSize('1L');
                    const prod = PRODUCTS.find((p) => p.id === 'qure-water-1l');
                    if (prod) onQuickViewProduct(prod);
                  }}
                  title="Quick view QURE Water 1 L"
                  className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 shadow-sm ${
                    selectedSize === '1L'
                      ? 'bg-[#481c6e] text-white'
                      : 'bg-white text-[#481c6e] group-hover:bg-[#481c6e] group-hover:text-white'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              {/* Card 2: QURE Water 1.5 L */}
              <button
                type="button"
                onClick={() => handleSelectSize('1_5L')}
                aria-pressed={selectedSize === '1_5L'}
                className={`group relative overflow-hidden rounded-2xl px-6 py-4 text-left transition-all cursor-pointer h-[220px] sm:h-[235px] flex items-end justify-between ${
                  selectedSize === '1_5L'
                    ? 'bg-[#f4effa] ring-2 ring-[#481c6e] shadow-md'
                    : 'bg-[#f0f0f2] border border-slate-200/70 hover:border-[#481c6e]/40 hover:shadow-sm'
                }`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 200"
                  className="absolute right-0 top-0 h-[82%] w-auto text-slate-400/20 pointer-events-none select-none blur-[5px]"
                  fill="currentColor"
                >
                  <path d="M220 0 C175 20, 140 58, 122 92 C158 76, 194 64, 220 58 Z" />
                  <path d="M220 42 C172 74, 138 115, 118 156 C158 136, 192 118, 220 108 Z" />
                  <path d="M220 105 C182 135, 158 168, 146 196 C175 180, 198 166, 220 158 Z" />
                </svg>

                {/* Upright Unstretched 1.5 L Bottle Centered Inside Card */}
                <div className="absolute inset-0 flex items-center justify-end pr-12 sm:justify-center sm:pr-0 py-2.5 pointer-events-none">
                  <img
                    src="/assets/store/hydration/bottle_1_5l_single_hd.webp"
                    alt="QURE Water 1.5 L Bottle"
                    referrerPolicy="no-referrer"
                    className="h-[200px] sm:h-[214px] w-auto object-contain drop-shadow-[0_10px_14px_rgba(15,23,42,0.16)] transition-transform duration-300 group-hover:scale-[1.03] select-none"
                  />
                </div>

                <div className="relative z-10">
                  <div className="text-xs font-semibold text-slate-900">
                    QURE Water
                  </div>
                  <div className="text-2xl sm:text-[26px] font-bold text-slate-900 leading-none mt-1">
                    1.5 L
                  </div>
                </div>

                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectSize('1_5L');
                    const prod = PRODUCTS.find((p) => p.id === 'qure-water-1-5l');
                    if (prod) onQuickViewProduct(prod);
                  }}
                  title="Quick view QURE Water 1.5 L"
                  className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 shadow-sm ${
                    selectedSize === '1_5L'
                      ? 'bg-[#481c6e] text-white'
                      : 'bg-white text-[#481c6e] group-hover:bg-[#481c6e] group-hover:text-white'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DARK PURPLE FOOTER MATCHING REFERENCE A */}
      <footer className="bg-[#481c6e] text-white">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 pt-10 pb-6">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-7 sm:gap-8 pb-8 border-b border-white/20">
            {/* Brand & Social Column */}
            <div className="col-span-2 md:col-span-3 md:border-r md:border-white/20 md:pr-6 space-y-3">
              <button
                type="button"
                onClick={onBackHome}
                className="h-10 aspect-[620/266] overflow-hidden flex items-center justify-start cursor-pointer"
                aria-label="QURE Wellness Home"
              >
                <img
                  src="/assets/aistudio/640_x_640_logo_2_babf44bc.webp"
                  alt="QURE Wellness"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-contain"
                />
              </button>

              <p className="text-xs text-white/90 leading-relaxed">
                Premium 10 pH ionized alkaline water with electrolytes for
                everyday wellness.
              </p>

              {/* Social Icons Row: Instagram, TikTok, YouTube, Facebook */}
              <div className="flex items-center gap-3.5 pt-1">
                <a
                  href="#/alkaline-hydration"
                  aria-label="QURE Wellness on Instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('find-your-qure-water');
                  }}
                  className="text-white hover:text-purple-200 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#/alkaline-hydration"
                  aria-label="QURE Wellness on TikTok"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('find-your-qure-water');
                  }}
                  className="text-white hover:text-purple-200 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
                <a
                  href="#/alkaline-hydration"
                  aria-label="QURE Wellness on YouTube"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('find-your-qure-water');
                  }}
                  className="text-white hover:text-purple-200 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                  </svg>
                </a>
                <a
                  href="#/alkaline-hydration"
                  aria-label="QURE Wellness on Facebook"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('find-your-qure-water');
                  }}
                  className="text-white hover:text-purple-200 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2a10 10 0 0 0-1.56 19.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 12 2z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Shop Links */}
            <div className="md:col-span-2 space-y-2.5 text-xs">
              <div className="font-bold text-sm text-white">Shop</div>
              <ul className="space-y-1.5 text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectSize('1L');
                      scrollToSection('find-your-qure-water');
                    }}
                    className="hover:underline cursor-pointer text-left"
                  >
                    QURE Water 1 L
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectSize('1_5L');
                      scrollToSection('find-your-qure-water');
                    }}
                    className="hover:underline cursor-pointer text-left"
                  >
                    QURE Water 1.5 L
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onExploreAllHydration}
                    className="hover:underline cursor-pointer text-left"
                  >
                    Bundles &amp; Offers
                  </button>
                </li>
              </ul>
            </div>

            {/* About Links */}
            <div className="md:col-span-2 space-y-2.5 text-xs">
              <div className="font-bold text-sm text-white">About</div>
              <ul className="space-y-1.5 text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="hover:underline cursor-pointer text-left"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('the-qure-difference')}
                    className="hover:underline cursor-pointer text-left"
                  >
                    The QURE Difference
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProcessDetails(true);
                      scrollToSection('purity-you-can-feel');
                    }}
                    className="hover:underline cursor-pointer text-left"
                  >
                    Purification Process
                  </button>
                </li>
              </ul>
            </div>

            {/* Support Links */}
            <div className="col-span-1 md:col-span-2 space-y-2.5 text-xs">
              <div className="font-bold text-sm text-white">Support</div>
              <ul className="space-y-1.5 text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={() => onQuickViewProduct(activeProduct)}
                    className="hover:underline cursor-pointer text-left"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onQuickViewProduct(activeProduct)}
                    className="hover:underline cursor-pointer text-left"
                  >
                    Shipping &amp; Delivery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onQuickViewProduct(activeProduct)}
                    className="hover:underline cursor-pointer text-left"
                  >
                    Returns &amp; Refunds
                  </button>
                </li>
              </ul>
            </div>

            {/* Stay Refreshed Newsletter */}
            <div className="col-span-2 md:col-span-3 space-y-2.5">
              <div className="font-bold text-sm text-white">
                Stay Refreshed with QURE
              </div>
              <p className="text-xs text-white/90">
                Get wellness tips, offers, and updates.
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="relative flex items-center bg-white rounded-xl p-1 shadow-inner"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Enter your email"
                  className="w-full bg-transparent px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-8 h-8 rounded-lg bg-[#481c6e] hover:bg-[#381458] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {newsletterSubscribed && (
                <p className="text-[11px] text-emerald-300 font-medium">
                  Thanks for subscribing to QURE Wellness updates!
                </p>
              )}
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/85">
            <p>© 2026 QURE Wellness. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onQuickViewProduct(activeProduct)}
                className="hover:underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onQuickViewProduct(activeProduct)}
                className="hover:underline cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
