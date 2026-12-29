import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Star
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types/store';

interface DeepSleepPageProps {
  onBackHome: () => void;
  onExploreHydration: () => void;
  onExploreAllNutrition: () => void;
  onQuickViewProduct: (product: Product) => void;
}

const INGREDIENTS_TOP_ROW = [
  {
    name: 'L-Theanine',
    image: '/assets/store/deep_sleep/ing_01_l_theanine_hd.webp',
    benefit: 'Calms mental chatter for peaceful evening unwind'
  },
  {
    name: 'Magnesium',
    image: '/assets/store/deep_sleep/ing_02_magnesium_hd.webp',
    benefit: 'Gentle Magnesium Glycinate relaxes muscles & nerves'
  },
  {
    name: 'Lavender',
    image: '/assets/store/deep_sleep/ing_03_lavender_hd.webp',
    benefit: 'Soothing floral botanical tranquility'
  },
  {
    name: '5-htp',
    image: '/assets/store/deep_sleep/ing_04_5htp_hd.webp',
    benefit: 'Natural serotonin precursor supporting restorative cycles'
  }
];

const INGREDIENTS_BOTTOM_ROW = [
  {
    name: 'Elder berry',
    image: '/assets/store/deep_sleep/ing_05_elderberry_hd.webp',
    benefit: 'Rich dark berry antioxidants & immune support'
  },
  {
    name: 'Melatonin',
    image: '/assets/store/deep_sleep/ing_06_melatonin_hd.webp',
    benefit: '5mg clinical-grade circadian sleep onset cue'
  },
  {
    name: 'Goji Berry',
    image: '/assets/store/deep_sleep/ing_07_goji_berry_hd.webp',
    benefit: 'Organic adaptogenic superberry nourishment'
  }
];

const CAROUSEL_SLIDES = [
  {
    src: '/assets/store/carousel/71ktpMGmZcL._AC_CR0_0_0_0_SX480_SY360__72b6ede8_hd.webp',
    alt: 'QURE Power Deep Sleep Calm Mind Support Lavender Berry Box and Single Stick Pack',
    contain: true
  },
  {
    src: '/assets/store/carousel/71fQRa2845L._AC_CR0_0_0_0_SX480_SY360__6112d57b_hd.webp',
    alt: 'QURE Power Deep Sleep 15 Lavender Berry Stick Packs',
    contain: true
  },
  {
    src: '/assets/store/carousel/51wgPD7QzGL._AC_CR0_0_0_0_SX480_SY360__198caaf6_hd.webp',
    alt: 'QURE Power Deep Sleep Benefits: Say Goodbye to Sleepless Nights',
    contain: true
  },
  {
    src: '/assets/store/carousel/61nCI12wxFL._AC_CR0_0_0_0_SX480_SY360__c768fad4_hd.webp',
    alt: 'Benefits of QURE Power Deep Sleep: Non-Drowsy, Counterbalance Acidity, 7+ Hours Sleep, 30 Minutes Onset',
    contain: true
  },
  {
    src: '/assets/store/carousel/61NqAVduvTL._AC_CR0_0_0_0_SX480_SY360__058f1e87_hd.webp',
    alt: 'Pouring QURE Deep Sleep Mix with Magnesium, 5-HTP, L-Theanine, Melatonin, and Elder Berry',
    contain: true
  },
  {
    src: '/assets/store/carousel/6111eA5V4mL._AC_CR0_0_0_0_SX480_SY360__0cc5e382_hd.webp',
    alt: 'QURE Deep Sleep Bedside Nighttime Hydration Ritual',
    contain: true
  }
];

export const DeepSleepPage: React.FC<DeepSleepPageProps> = ({
  onBackHome,
  onExploreHydration,
  onExploreAllNutrition,
  onQuickViewProduct
}) => {
  const deepSleepProduct =
    PRODUCTS.find((p) => p.id === 'qure-deep-sleep') || PRODUCTS[0];

  const [slideIdx, setSlideIdx] = useState(0);
  const [packageQty, setPackageQty] = useState<number>(1);
  const [showMoreBullets, setShowMoreBullets] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSlideIdx((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [slideIdx]);

  const prevSlide = () => {
    setSlideIdx((prev) => (prev === 0 ? CAROUSEL_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  const currentSlide = CAROUSEL_SLIDES[slideIdx];

  return (
    <div className="bg-white text-slate-900">
      {/* Subtle Breadcrumb Bar */}
      <div className="border-b border-slate-100 bg-white">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-slate-500">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#481c6e] font-medium transition-colors cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onExploreAllNutrition}
              className="hover:text-[#481c6e] font-medium transition-colors cursor-pointer"
            >
              Functional Nutrition
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#481c6e] font-semibold">Deep Sleep</span>
          </nav>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1 text-slate-600 hover:text-[#481c6e] font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Storefront</span>
          </button>
        </div>
      </div>

      {/* Main Content Container matching 1040px stacked Amazon Storefront bands */}
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5 sm:space-y-6">

        {/* BAND 1: "The Only Alkaline Drink Mix Formulated for Restful Nights" Purple Hero Banner */}
        <section
          className="relative overflow-hidden shadow-xs min-h-[290px] sm:min-h-[315px] flex items-center"
          style={{
            background:
              'linear-gradient(108deg, #563ab3 0%, #6e4fd4 42%, #8c6ce6 78%, #a78bf2 100%)'
          }}
        >
          {/* Soft atmospheric studio backlight behind product scene */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 62% 78% at 75% 46%, rgba(226, 214, 255, 0.30) 0%, rgba(190, 168, 250, 0.12) 52%, transparent 80%)'
            }}
          />

          {/* Softly feathered countertop horizon fade */}
          <div
            className="hidden md:block absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(46, 38, 118, 0) 0%, rgba(50, 42, 126, 0.25) 38%, rgba(42, 36, 112, 0.55) 72%, rgba(32, 28, 92, 0.72) 100%)'
            }}
          />

          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Left Copy */}
            <div className="md:col-span-6 px-6 sm:px-12 py-8 sm:py-10 text-white space-y-2.5 text-center md:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black font-heading leading-[1.12] tracking-tight drop-shadow-xs text-balance">
                The Only Alkaline Drink Mix Formulated for Restful Nights
              </h1>
              <p className="text-sm sm:text-[15px] text-white/95 leading-snug pt-1 max-w-md mx-auto md:mx-0">
                A Calming Herbal Blend of Plant-Powered Formula helps you Experience the Power of Restorative Sleep.
              </p>
            </div>

            {/* Right Visual Artwork: Pouring stick + glass + Deep Sleep box + lavender & blueberries */}
            <div className="md:col-span-6 flex items-end justify-center md:justify-end h-full">
              <img
                src="/assets/aistudio/sleep_b3e6fffd.webp"
                alt="QURE Power Deep Sleep stick pack pouring into clear glass beside Lavender Berry box"
                referrerPolicy="no-referrer"
                className="w-full max-w-[490px] h-auto max-h-[250px] sm:max-h-[315px] object-contain object-bottom block select-none"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 0%, black 88%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, black 0%, black 88%, transparent 100%)'
                }}
              />
            </div>
          </div>
        </section>

        {/* BAND 2: Light Gray 3-Column Feature Showcase (#f0f0ee) */}
        <section className="bg-[#f0f0ee] overflow-hidden shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center min-h-[290px] sm:min-h-[310px] px-6 sm:px-10 py-6 md:py-0 gap-6 md:gap-2">

            {/* Left Column: Fall asleep faster + Wake up rested & Refreshed */}
            <div className="md:col-span-4 space-y-6 sm:space-y-8 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#2d2044] font-heading">
                  Fall asleep faster
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Gets you sleeping within 30 minutes or less
                </p>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#2d2044] font-heading">
                  Wake up rested &amp; Refreshed
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Wake up feeling rejuvenated and ready to conquer the day
                </p>
              </div>
            </div>

            {/* Center Column: Angled QURE POWER DEEP SLEEP Box */}
            <div className="md:col-span-4 flex items-center justify-center">
              <img
                src="/assets/store/deep_sleep/center_box_angled_hd.webp"
                alt="QURE Power Deep Sleep Calm Mind Support 15 Powder Sticks Box"
                referrerPolicy="no-referrer"
                className="w-auto max-w-full h-auto max-h-[240px] sm:max-h-[296px] py-3 object-contain block select-none transition-transform duration-500 hover:scale-103"
              />
            </div>

            {/* Right Column: Non-habit forming */}
            <div className="md:col-span-4 flex items-center justify-center md:justify-start md:pl-4 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#2d2044] font-heading">
                  Non-habit forming
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[250px] mx-auto md:mx-0">
                  Achieve natural, rejuvenating sleep night after night without relying on it long-term.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* BAND 3: 7-Ingredient Botanical Grid (4 Top + 3 Bottom) on Violet Lavender Backdrop */}
        <section
          className="relative overflow-hidden shadow-2xs min-h-[295px] flex items-center py-7 sm:py-8 px-4 sm:px-6"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #8469da 0%, #6d50ca 55%, #5b3ebe 100%)'
          }}
        >
          {/* Left botanical lavender & blueberries edge artwork */}
          <img
            src="/assets/store/deep_sleep/ing_left_botanicals_hd.webp"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute left-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Right botanical tilted Deep Sleep stick pack artwork */}
          <img
            src="/assets/store/deep_sleep/ing_right_stick_hd.webp"
            alt="QURE Power Deep Sleep Lavender Berry stick pack"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute right-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Center 4 + 3 Ingredient Tiles matching Artboard_3 */}
          <div className="relative z-10 w-full max-w-[600px] mx-auto lg:mr-[195px] lg:ml-[175px] space-y-5">
            {/* Top Row: 4 Ingredients */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-4 justify-items-center">
              {INGREDIENTS_TOP_ROW.map((ing) => (
                <div
                  key={ing.name}
                  title={ing.benefit}
                  className="group flex flex-col items-center text-center w-full max-w-[104px]"
                >
                  <div className="w-[78px] h-[78px] rounded-xl overflow-hidden shadow-md bg-[#7337d5] ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
                    <img
                      src={ing.image}
                      alt={ing.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <span className="mt-1.5 text-[11px] sm:text-xs font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] leading-tight">
                    {ing.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Row: 3 Centered Ingredients */}
            <div className="flex flex-wrap items-start justify-center gap-x-8 sm:gap-x-10 gap-y-4">
              {INGREDIENTS_BOTTOM_ROW.map((ing) => (
                <div
                  key={ing.name}
                  title={ing.benefit}
                  className="group flex flex-col items-center text-center w-[96px]"
                >
                  <div className="w-[78px] h-[78px] rounded-xl overflow-hidden shadow-md bg-[#7337d5] ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
                    <img
                      src={ing.image}
                      alt={ing.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <span className="mt-1.5 text-[11px] sm:text-xs font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] leading-tight">
                    {ing.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 4: Amazon-Style Product Carousel & Details Section */}
        <section className="py-8 sm:py-10 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">

            {/* Left Column: Image Carousel with Prev/Next Arrows & Pagination Dots */}
            <div className="md:col-span-6 flex flex-col items-center">
              <div className="relative w-full flex items-center justify-center">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous product image"
                  className="p-1.5 sm:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex-1 h-[250px] sm:h-[345px] flex items-center justify-center px-1 sm:px-2 overflow-hidden">
                  <img
                    key={currentSlide.src}
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain rounded-lg transition-transform duration-500 hover:scale-105 select-none animate-slide-fade"
                  />
                </div>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next product image"
                  className="p-1.5 sm:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Pagination Dots */}
              <div className="flex items-center justify-center gap-2 mt-4">
                {CAROUSEL_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                      slideIdx === idx
                        ? 'bg-[#007185]'
                        : 'bg-white border border-slate-400 hover:border-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: Amazon Product Specification Block */}
            <div className="md:col-span-6 space-y-3 text-left">
              <h2 className="text-lg sm:text-[21px] font-medium text-slate-900 leading-snug">
                QURE Deep Sleep Aid Drink Mix w/ 5mg Melatonin &amp; L-Theanine for Stress Relief | Non - Habit Forming Magnesium &amp; 5 - HTP...
              </h2>

              {/* Rating line: 3.4 ★★★★☆ 12 */}
              <div className="flex items-center gap-1.5 text-xs tabular-nums">
                <span className="font-medium text-slate-800">3.4</span>
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < 3
                          ? 'fill-amber-500 text-amber-500'
                          : i === 3
                          ? 'fill-amber-200 text-amber-500'
                          : 'text-slate-300 fill-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[#007185] font-medium">12</span>
              </div>

              {/* Size Selector Box matching reference screenshot */}
              <div className="pt-1">
                <div className="inline-flex flex-col border border-slate-300 rounded-md px-3.5 py-2 min-w-[190px] bg-white">
                  <span className="text-[11px] text-slate-600">Size:</span>
                  <div className="flex items-center justify-between gap-4 mt-0.5">
                    <span className="text-xs font-bold text-slate-900 tabular-nums">
                      {packageQty}
                    </span>
                    <div className="flex items-center gap-1 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setPackageQty(1)}
                        className={`px-1.5 py-0.5 rounded cursor-pointer ${
                          packageQty === 1
                            ? 'bg-slate-900 text-white font-semibold'
                            : 'text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        1 Box
                      </button>
                      <button
                        type="button"
                        onClick={() => setPackageQty(2)}
                        className={`px-1.5 py-0.5 rounded cursor-pointer ${
                          packageQty === 2
                            ? 'bg-slate-900 text-white font-semibold'
                            : 'text-slate-500 hover:bg-slate-100'
                        }`}
                      >
                        2 Boxes
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Out of Stock Notice matching screenshot */}
              <div className="text-xs sm:text-[13px] text-[#c45500] font-normal pt-1">
                Currently unavailable.
              </div>

              {/* Product Highlights Bullets */}
              <ul className="space-y-2 text-xs text-slate-800 leading-relaxed pt-1 list-disc pl-4">
                <li>
                  <strong>CLINICAL-GRADE DEEP SLEEP STACK &amp; 5mg MELATONIN:</strong> Quickly signal rest with 5mg Melatonin (a higher dose than many brands). Our natural formula includes L-Theanine to calm the mind and 5-HTP to promote lasting, restorative sleep.
                </li>
                {showMoreBullets && (
                  <>
                    <li>
                      <strong>Non-Habit Forming Mineral Calm:</strong> Buffered with Magnesium Glycinate, Lavender, Elderberry, and Organic Goji Berry inside an alkaline hydration base.
                    </li>
                    <li>
                      <strong>15 Lavender Berry Travel Stick Packs:</strong> Stir 1 stick pack (5.5 g) into 8–12 oz of chilled or warm water 30 minutes before bedtime—0g added sugar, Keto Friendly, Gluten Free, and Non-GMO.
                    </li>
                  </>
                )}
              </ul>

              <button
                type="button"
                onClick={() => setShowMoreBullets((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer"
              >
                {showMoreBullets ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Show less</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>Show more</span>
                  </>
                )}
              </button>

              {/* "See all details" Pill Button + Storefront Cross-Links */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onQuickViewProduct(deepSleepProduct)}
                  className="px-6 py-1.5 rounded-full border border-slate-500 hover:bg-slate-50 text-xs font-medium text-slate-900 transition-colors cursor-pointer"
                >
                  See all details
                </button>

                <button
                  type="button"
                  onClick={onExploreHydration}
                  className="text-xs font-medium text-[#481c6e] hover:underline cursor-pointer"
                >
                  Pair with QURE 10.0 pH Water
                </button>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};
