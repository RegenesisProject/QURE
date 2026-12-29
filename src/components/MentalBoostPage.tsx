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

interface MentalBoostPageProps {
  onBackHome: () => void;
  onExploreHydration: () => void;
  onExploreAllNutrition: () => void;
  onQuickViewProduct: (product: Product) => void;
}

const MENTAL_BOOST_INGREDIENTS = [
  {
    name: 'Organic Guayusa',
    image: '/assets/store/mental_boost/ing_01_guayusa_hd.webp',
    benefit: 'Smooth rainforest botanical lift without crash'
  },
  {
    name: "Organic Lion's Mane Mushroom",
    image: '/assets/store/mental_boost/ing_02_lions_mane_hd.webp',
    benefit: 'Supports neural clarity, focus, and memory recall'
  },
  {
    name: 'L-Theanine',
    image: '/assets/store/mental_boost/ing_03_l_theanine_hd.webp',
    benefit: 'Promotes calm alpha-wave concentration'
  },
  {
    name: 'Caffeine',
    image: '/assets/store/mental_boost/ing_04_caffeine_hd.webp',
    benefit: 'Balanced natural plant energy with reduced jitters'
  }
];

const CAROUSEL_SLIDES = [
  {
    src: '/assets/store/carousel/71I02xKTYmL._AC_CR0_0_0_0_SX410_SY308__ec12759b_hd.webp',
    alt: 'QURE Power Mental Boost Mood & Brain Support Fruit Punch Box and Single Stick Pack',
    contain: true
  },
  {
    src: '/assets/store/carousel/61nBFS2V9eL._AC_CR0_0_0_0_SX410_SY308__f39710d1_hd.webp',
    alt: "What's Inside Mental Boost: Organic Guayusa, Lion's Mane Mushroom, and L-Theanine",
    contain: true
  },
  {
    src: '/assets/aistudio/APRIL_4_copy_d65ad690.webp',
    alt: 'QURE Power Mental Boost for Daytime Focus and Clarity',
    contain: true
  },
  {
    src: '/assets/aistudio/JAN_26_copy_e035bfdc.webp',
    alt: "QURE Power Mental Boost Stick Pack with Organic Lion's Mane Mushroom",
    contain: true
  },
  {
    src: '/assets/aistudio/august_15_copy_965eafb2.webp',
    alt: 'QURE Power Mental Boost Outdoor Coastal Lifestyle',
    contain: true
  },
  {
    src: '/assets/store/carousel/61DhkwE46ZL._AC_CR0_0_0_0_SX410_SY308__f8adf975_hd.webp',
    alt: 'QURE Power Mental Boost Supplement Facts: Organic Guayusa, L-Theanine, Lion\'s Mane & Caffeine',
    contain: true
  }
];

export const MentalBoostPage: React.FC<MentalBoostPageProps> = ({
  onBackHome,
  onExploreHydration,
  onExploreAllNutrition,
  onQuickViewProduct
}) => {
  const mentalBoostProduct =
    PRODUCTS.find((p) => p.id === 'qure-mental-boost') || PRODUCTS[0];

  const [slideIdx, setSlideIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<'Select a size' | '1 Box' | '2 Boxes'>('Select a size');
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);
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
            <span className="text-[#481c6e] font-semibold">Mental Boost</span>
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

        {/* BAND 1: "The Only Alkaline Drink Mix for Mental Clarity & Focus" Peach-Amber Hero Banner */}
        <section
          className="relative overflow-hidden shadow-xs min-h-[290px] sm:min-h-[315px] flex items-center"
          style={{
            background:
              'linear-gradient(108deg, #eb975e 0%, #f5ab75 42%, #fdbd8c 78%, #ffd1aa 100%)'
          }}
        >
          {/* Soft atmospheric studio backlight behind product scene */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 62% 78% at 75% 46%, rgba(255, 240, 222, 0.36) 0%, rgba(255, 214, 178, 0.14) 52%, transparent 80%)'
            }}
          />

          {/* Softly feathered crimson-amber countertop horizon fade */}
          <div
            className="hidden md:block absolute inset-x-0 bottom-0 h-[46%] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(168, 48, 22, 0) 0%, rgba(162, 40, 20, 0.26) 38%, rgba(142, 26, 16, 0.58) 72%, rgba(116, 18, 12, 0.75) 100%)'
            }}
          />

          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Left Copy */}
            <div className="md:col-span-6 px-6 sm:px-12 py-8 sm:py-10 text-white space-y-2.5 text-center md:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black font-heading leading-[1.12] tracking-tight drop-shadow-xs text-balance">
                The Only Alkaline Drink Mix for Mental Clarity &amp; Focus
              </h1>
              <p className="text-sm sm:text-[15px] text-white/95 leading-snug pt-1 max-w-md mx-auto md:mx-0">
                Advanced Alkaline-Infused Nootropic Formula for Enhanced Focus, Memory &amp; Energy
              </p>
            </div>

            {/* Right Visual Artwork: Pouring stick + glass + Mental Boost box + pineapple, apple, cherries & orange */}
            <div className="md:col-span-6 flex items-end justify-center md:justify-end h-full">
              <img
                src="/assets/store/mental_boost/hero_pour_right_hd.webp"
                alt="QURE Power Mental Boost stick pack pouring into clear glass beside Fruit Punch box"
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

            {/* Left Column: Laser Focus + Sharpened Memory */}
            <div className="md:col-span-4 space-y-6 sm:space-y-8 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#d46f00] font-heading">
                  Laser Focus
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Maintain sharp concentration throughout your day.
                </p>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#d46f00] font-heading">
                  Sharpened Memory
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Enhance memory recall and learning.
                </p>
              </div>
            </div>

            {/* Center Column: Tilted QURE POWER MENTAL BOOST Box */}
            <div className="md:col-span-4 flex items-center justify-center">
              <img
                src="/assets/store/mental_boost/center_box_transparent_hd.webp"
                alt="QURE Power Mental Boost Mood & Brain Support 15 Powder Sticks Box"
                referrerPolicy="no-referrer"
                className="w-auto max-w-full h-auto max-h-[240px] sm:max-h-[296px] py-3 object-contain block select-none transition-transform duration-500 hover:scale-103"
              />
            </div>

            {/* Right Column: Sustained Energy & Reduced Jitters */}
            <div className="md:col-span-4 flex items-center justify-center md:justify-start md:pl-4 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#d46f00] font-heading">
                  Sustained Energy &amp; Reduced Jitters
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[250px] mx-auto md:mx-0">
                  Power through your tasks without the crash.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* BAND 3: 4-Ingredient Row on Bright Orange Tropical Backdrop */}
        <section
          className="relative overflow-hidden shadow-2xs min-h-[295px] flex items-center py-8 sm:py-10 px-4 sm:px-6"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #ffa21a 0%, #ff8500 55%, #f06d00 100%)'
          }}
        >
          {/* Left orange & pineapple botanical edge artwork */}
          <img
            src="/assets/store/mental_boost/ing_left_botanicals_hd.webp"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute left-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Right green apple & tilted Mental Boost stick pack artwork */}
          <img
            src="/assets/store/mental_boost/ing_right_stick_hd.webp"
            alt="QURE Power Mental Boost Fruit Punch stick pack"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute right-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Center 4-Tile Horizontal Ingredient Row matching Artboard 4 */}
          <div className="relative z-10 w-full max-w-[660px] mx-auto lg:mr-[165px] lg:ml-[155px]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-6 justify-items-center">
              {MENTAL_BOOST_INGREDIENTS.map((ing) => (
                <div
                  key={ing.name}
                  title={ing.benefit}
                  className="group flex flex-col items-center text-center w-full max-w-[138px]"
                >
                  <div className="w-[104px] h-[104px] sm:w-[114px] sm:h-[114px] rounded-2xl overflow-hidden shadow-md bg-[#e26400] ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
                    <img
                      src={ing.image}
                      alt={ing.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <span className="mt-2 text-xs sm:text-[13px] font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] leading-snug">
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

            {/* Left Column: Image Carousel with Prev/Next Arrows & 5 Dots */}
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
                QURE Power Mental Boost for Focus and Mental Clarity, Alkaline Nootropic Brain Support with Organic Guayusa, Organic Lion&apos;s...
              </h2>

              {/* Rating line: 3.1 ★★★☆☆ 29 */}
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
                <span className="text-[#007185] font-medium">29</span>
              </div>

              {/* "To buy, select a size:" + 2 Variant Boxes matching Artboard 4 */}
              <div className="pt-1 space-y-1.5">
                <div className="text-xs font-bold text-slate-900">
                  To buy, select a size:
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Size (2) Dropdown Box */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setSizeMenuOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between border border-slate-300 hover:border-slate-400 rounded-md px-3.5 py-2 bg-white text-left cursor-pointer transition-colors"
                    >
                      <div className="flex flex-col">
                        <span className="text-[11px] text-slate-600">Size (2):</span>
                        <span className="text-xs font-bold text-slate-900">
                          {selectedSize}
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-slate-500 transition-transform ${sizeMenuOpen ? 'rotate-90' : ''}`} />
                    </button>

                    {sizeMenuOpen && (
                      <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-300 rounded-md shadow-lg py-1 z-20 text-xs">
                        {(['1 Box', '2 Boxes'] as const).map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setSelectedSize(option);
                              setSizeMenuOpen(false);
                            }}
                            className={`w-full text-left px-3.5 py-1.5 hover:bg-slate-50 cursor-pointer ${
                              selectedSize === option
                                ? 'font-bold text-[#481c6e] bg-purple-50'
                                : 'text-slate-800'
                            }`}
                          >
                            {option} ({option === '1 Box' ? '15 Sticks' : '30 Sticks'})
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Flavor Name Box */}
                  <div className="flex flex-col justify-center border border-slate-300 rounded-md px-3.5 py-2 bg-white">
                    <span className="text-[11px] text-slate-600">Flavor Name:</span>
                    <span className="text-xs font-bold text-slate-900">
                      Fruit Punch
                    </span>
                  </div>
                </div>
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
                  Non GMO
                </li>
                <li>
                  Keto Friendly and Gluten Free
                </li>
                {showMoreBullets && (
                  <>
                    <li>
                      Brain &amp; Mood Nootropic Stack: Combines Organic Guayusa, Organic Lion&apos;s Mane Mushroom, L-Theanine, and Natural Caffeine for smooth, jitter-free mental focus.
                    </li>
                    <li>
                      15 Fruit Punch Travel Stick Packs (5 g each): Tear and pour into 16 oz of chilled water or QURE 10.0 pH Alkaline Water.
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
                  onClick={() => onQuickViewProduct(mentalBoostProduct)}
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
