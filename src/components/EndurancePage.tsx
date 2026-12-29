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

interface EndurancePageProps {
  onBackHome: () => void;
  onExploreHydration: () => void;
  onExploreAllNutrition: () => void;
  onQuickViewProduct: (product: Product) => void;
}

const ENDURANCE_INGREDIENTS = [
  {
    name: 'Magnesium',
    image: '/assets/store/endurance/ing_01_magnesium_hd.webp',
    benefit: 'Supports muscle contraction and cramp defense'
  },
  {
    name: 'L-Glutathione',
    image: '/assets/store/endurance/ing_02_l_glutathione_hd.webp',
    benefit: 'Counters exercise-induced oxidative stress'
  },
  {
    name: 'Calcium',
    image: '/assets/store/endurance/ing_03_calcium_hd.webp',
    benefit: 'Essential neuromuscular signaling mineral'
  },
  {
    name: 'Vitamin B6',
    image: '/assets/store/endurance/ing_04_vitamin_b6_hd.webp',
    benefit: 'Converts nutrition into natural athletic energy'
  },
  {
    name: 'Zinc',
    image: '/assets/store/endurance/ing_05_zinc_hd.webp',
    benefit: 'Cellular repair and immune resilience'
  },
  {
    name: 'D-Ribose',
    image: '/assets/store/endurance/ing_06_d_ribose_hd.webp',
    benefit: 'Direct building block for rapid cellular ATP recovery'
  },
  {
    name: 'Selenium',
    image: '/assets/store/endurance/ing_07_selenium_hd.webp',
    benefit: 'Trace antioxidant protection for active muscles'
  },
  {
    name: 'Sodium',
    image: '/assets/store/endurance/ing_08_sodium_hd.webp',
    benefit: 'Replenishes key electrolytes lost in heavy sweat'
  }
];

const CAROUSEL_SLIDES = [
  {
    src: '/assets/store/carousel/71CTOfkSmHL._AC_CR0_0_0_0_SX410_SY308__eb9210b1_hd.webp',
    alt: 'QURE Power Endurance Athletic Performance Support Watermelon Kiwi Box and Single Stick Pack',
    contain: true
  },
  {
    src: '/assets/store/carousel/41igOl8WFKL._AC_CR0_0_0_0_SX410_SY308__b93d0f9a_hd.webp',
    alt: 'QURE Power Endurance Watermelon Kiwi Stick Pack with Key Ingredients: Vitamin B6, L-Glutathione, Magnesium, Ribose, and Potassium',
    contain: true
  },
  {
    src: '/assets/store/carousel/61e8_xMW_HL._AC_CR0_0_0_0_SX410_SY308__ebbd2076_hd.webp',
    alt: 'QURE Power Endurance Benefits: Go Beyond Your Limits',
    contain: true
  },
  {
    src: '/assets/store/carousel/61W88OWUr_L._AC_CR0_0_0_0_SX410_SY308__3a57a457_hd.webp',
    alt: 'Power Up Your Endurance: Pouring QURE Endurance Mix into Water with Watermelon and Kiwi',
    contain: true
  },
  {
    src: '/assets/store/carousel/411aoEks5IL._AC_CR0_0_0_0_SX410_SY308__db72081e_hd.webp',
    alt: 'Power Up Your Endurance Performance Icons and Dietary Certifications',
    contain: true
  },
  {
    src: '/assets/store/carousel/6136C9wtA5L._AC_CR0_0_0_0_SX410_SY308__61a45472_hd.webp',
    alt: 'QURE Endurance Supplement Facts: D-Ribose, L-Glutathione, Electrolytes & Vitamin B6',
    contain: true
  }
];

export const EndurancePage: React.FC<EndurancePageProps> = ({
  onBackHome,
  onExploreHydration,
  onExploreAllNutrition,
  onQuickViewProduct
}) => {
  const enduranceProduct =
    PRODUCTS.find((p) => p.id === 'qure-endurance') || PRODUCTS[0];

  const [slideIdx, setSlideIdx] = useState(0);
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
            <span className="text-[#481c6e] font-semibold">Endurance</span>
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

        {/* BAND 1: "Crush Your Fitness Goals" Coral-to-Green Hero Banner */}
        <section
          className="relative overflow-hidden shadow-xs min-h-[290px] sm:min-h-[315px] flex items-center"
          style={{
            background:
              'linear-gradient(108deg, #eb544c 0%, #f66a61 42%, #fa8279 78%, #ff9b93 100%)'
          }}
        >
          {/* Soft atmospheric studio backlight behind product scene */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 62% 78% at 75% 46%, rgba(255, 224, 218, 0.32) 0%, rgba(255, 185, 178, 0.12) 52%, transparent 80%)'
            }}
          />

          {/* Softly feathered olive-green countertop horizon fade */}
          <div
            className="hidden md:block absolute inset-x-0 bottom-0 h-[46%] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(105, 124, 52, 0) 0%, rgba(98, 122, 52, 0.26) 38%, rgba(78, 106, 38, 0.58) 72%, rgba(58, 86, 26, 0.75) 100%)'
            }}
          />

          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Left Copy */}
            <div className="md:col-span-6 px-6 sm:px-12 py-8 sm:py-10 text-white space-y-2.5 text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black font-heading leading-[1.06] tracking-tight drop-shadow-xs text-balance">
                Crush Your
                <br />
                Fitness Goals
              </h1>
              <div className="space-y-0.5 text-sm sm:text-base text-white/95 leading-snug pt-1">
                <p>
                  Experience the power of <strong className="font-extrabold">QURE Endurance</strong>
                </p>
                <p className="text-white/90">Train Harder, Recover Faster</p>
              </div>
            </div>

            {/* Right Visual Artwork: Pouring stick + glass + Endurance box + watermelon & kiwi */}
            <div className="md:col-span-6 flex items-end justify-center md:justify-end h-full">
              <img
                src="/assets/aistudio/Endurance_add65eee.webp"
                alt="QURE Power Endurance stick pack pouring into clear glass beside Watermelon Kiwi box"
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

            {/* Left Column: Increased Stamina + Sustained Energy Levels */}
            <div className="md:col-span-4 space-y-6 sm:space-y-8 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#b32227] font-heading">
                  Increased Stamina
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Push past your limits and power through your workouts
                </p>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#b32227] font-heading">
                  Sustained Energy Levels
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Stay energized longer for peak performance
                </p>
              </div>
            </div>

            {/* Center Column: Angled QURE POWER ENDURANCE Box */}
            <div className="md:col-span-4 flex items-center justify-center">
              <img
                src="/assets/store/endurance/center_box_angled_hd.webp"
                alt="QURE Power Endurance Athletic Performance Support 15 Powder Sticks Box"
                referrerPolicy="no-referrer"
                className="w-auto max-w-full h-auto max-h-[240px] sm:max-h-[296px] py-3 object-contain block select-none transition-transform duration-500 hover:scale-103"
              />
            </div>

            {/* Right Column: Faster Recovery */}
            <div className="md:col-span-4 flex items-center justify-center md:justify-start md:pl-4 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#b32227] font-heading">
                  Faster Recovery
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Bounce back quicker with faster muscle recovery
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* BAND 3: 8-Ingredient Grid (2x4) on Watermelon-Kiwi Coral Backdrop */}
        <section
          className="relative overflow-hidden shadow-2xs min-h-[295px] flex items-center py-7 sm:py-8 px-4 sm:px-6"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #f28a86 0%, #e46e6a 55%, #d65552 100%)'
          }}
        >
          {/* Left watermelon & kiwi edge artwork */}
          <img
            src="/assets/store/endurance/ing_left_botanicals_hd.webp"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute left-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Right kiwi & tilted Endurance stick pack artwork */}
          <img
            src="/assets/store/endurance/ing_right_stick_hd.webp"
            alt="QURE Power Endurance Watermelon Kiwi stick pack"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute right-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Center 2x4 Ingredient Tiles matching Artboard 2 */}
          <div className="relative z-10 w-full max-w-[630px] mx-auto lg:mr-[178px] lg:ml-[165px]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-5 justify-items-center">
              {ENDURANCE_INGREDIENTS.map((ing) => (
                <div
                  key={ing.name}
                  title={ing.benefit}
                  className="group flex flex-col items-center text-center w-full max-w-[104px]"
                >
                  <div className="w-[78px] h-[78px] rounded-xl overflow-hidden shadow-md bg-[#e3342c] ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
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

            {/* Left Column: Image Carousel with Prev/Next Arrows & 9 Dots */}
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

                <div className="flex-1 h-[250px] sm:h-[345px] flex items-center justify-center px-2 overflow-hidden">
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
                QURE Alkaline Endurance Drink Mix for Enhanced Stamina &amp; Recovery - D-Ribose, Vitamin B6, and Magnesium - 15 Easy Open...
              </h2>

              {/* Rating line: 3.1 ★★★☆☆ 27 */}
              <div className="flex items-center gap-1.5 text-xs tabular-nums">
                <span className="font-medium text-slate-800">3.1</span>
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < 3
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-slate-300 fill-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[#007185] font-medium">27</span>
              </div>

              {/* Out of Stock Notice matching screenshot */}
              <div className="text-xs sm:text-[13px] text-[#c45500] font-normal pt-1">
                Currently unavailable.
              </div>

              {/* Product Highlights Bullets */}
              <ul className="space-y-1.5 text-xs text-slate-800 leading-relaxed pt-1 list-disc pl-4">
                <li>
                  Transforms Any Bottled Water Into 9 pH Alkaline Water
                </li>
                <li>
                  Athletic Performance Support for Energy and Endurance
                </li>
                <li>
                  Caffeine Free Ingredients, Non GMO, Keto Friendly, Gluten Free
                </li>
                {showMoreBullets && (
                  <>
                    <li>
                      Powered by D-Ribose, L-Glutathione, Magnesium, Zinc, Potassium, Calcium, Selenium, Sodium, and Vitamin B6.
                    </li>
                    <li>
                      Crisp natural Watermelon Kiwi taste—15 easy tear-n-mix travel stick packs (6 g each). Mix 1 stick into 16–20 oz of chilled water before or during training.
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
                  onClick={() => onQuickViewProduct(enduranceProduct)}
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
