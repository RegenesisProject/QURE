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

interface SkinGlowPageProps {
  onBackHome: () => void;
  onExploreHydration: () => void;
  onExploreAllNutrition: () => void;
  onQuickViewProduct: (product: Product) => void;
}

const INGREDIENTS_GRID = [
  {
    name: 'Hyaluronic Acid',
    image: '/assets/store/skin_glow/ing_01_hyaluronic_acid_hd.webp',
    benefit: 'Deep cellular hydration & plumpness'
  },
  {
    name: 'L-Glutathione',
    image: '/assets/store/skin_glow/ing_02_l_glutathione_hd.webp',
    benefit: 'Master antioxidant skin brightness'
  },
  {
    name: 'Aloe Vera',
    image: '/assets/store/skin_glow/ing_03_aloe_vera_hd.webp',
    benefit: 'Soothing botanical moisture barrier'
  },
  {
    name: 'Bovine Collagen',
    image: '/assets/store/skin_glow/ing_04_bovine_collagen_hd.webp',
    benefit: 'Supports skin firmness & elasticity'
  },
  {
    name: 'Selenium',
    image: '/assets/store/skin_glow/ing_05_selenium_hd.webp',
    benefit: 'Trace mineral cellular protection'
  },
  {
    name: 'Vitamin E',
    image: '/assets/store/skin_glow/ing_06_vitamin_e_hd.webp',
    benefit: 'Lipid antioxidant defense'
  },
  {
    name: 'Vitamin D3',
    image: '/assets/store/skin_glow/ing_07_vitamin_d3_hd.webp',
    benefit: 'Healthy skin cell renewal'
  },
  {
    name: 'Vitamin A',
    image: '/assets/store/skin_glow/ing_08_vitamin_a_hd.webp',
    benefit: 'Smooth skin tone & turnover'
  },
  {
    name: 'Vitamin C',
    image: '/assets/store/skin_glow/ing_09_vitamin_c_hd.webp',
    benefit: 'Natural collagen synthesis cofactor'
  },
  {
    name: 'Zinc',
    image: '/assets/store/skin_glow/ing_10_zinc_hd.webp',
    benefit: 'Clarifying dermal balance'
  }
];

const CAROUSEL_SLIDES = [
  {
    src: '/assets/store/carousel/71ZU-TLIsAL._AC_CR0_0_0_0_SX615_SY462__ef5d9121_hd.webp',
    alt: 'QURE Power Skin Glow Cucumber Mint 15-Stick Box and Single Stick Pack',
    contain: true
  },
  {
    src: '/assets/store/carousel/71gysyJUpQL._AC_CR0_0_0_0_SX615_SY462__8fd6ccb6_hd.webp',
    alt: 'Qure Skin Glow 15 Cucumber Mint Stick Packs',
    contain: true
  },
  {
    src: '/assets/store/carousel/61vwFHu4JrL._AC_CR0_0_0_0_SX615_SY462__1fe0cd0b_hd.webp',
    alt: 'QURE Power Skin Glow Pouring Mix with Key Ingredients: Vitamin A, C, D3, E, Bovine Collagen, Hyaluronic Acid, L-Glutathione, and Aloe Vera',
    contain: true
  },
  {
    src: '/assets/aistudio/Artboard_7_9f95743a.webp',
    alt: 'QURE Skin Glow Flavor Profile, Key Ingredient, Primary Functional Benefit, and Usage Tip',
    contain: true
  },
  {
    src: '/assets/aistudio/Gemini_Generated_Image_10ph6x10ph6x10ph_cddc4a0f.webp',
    alt: 'QURE Skin Glow Supplement Facts and Dietary Certifications',
    contain: true
  }
];

export const SkinGlowPage: React.FC<SkinGlowPageProps> = ({
  onBackHome,
  onExploreHydration,
  onExploreAllNutrition,
  onQuickViewProduct
}) => {
  const skinGlowProduct =
    PRODUCTS.find((p) => p.id === 'qure-skin-glow') || PRODUCTS[0];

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
            <span className="text-[#481c6e] font-semibold">Skin Glow</span>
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

      {/* Main Content Container matching Amazon Storefront 970px/1040px stacked bands */}
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5 sm:space-y-6">
        
        {/* BAND 1: "Unlock Your Natural Radiance" Green Hero Banner */}
        <section
          className="relative overflow-hidden shadow-xs min-h-[290px] sm:min-h-[315px] flex items-center"
          style={{
            background:
              'linear-gradient(108deg, #629c36 0%, #7cb846 42%, #a2d265 78%, #bce285 100%)'
          }}
        >
          {/* Soft atmospheric studio backlight behind product scene */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 62% 78% at 75% 46%, rgba(238, 252, 200, 0.36) 0%, rgba(210, 238, 145, 0.14) 52%, transparent 80%)'
            }}
          />

          {/* Softly feathered countertop horizon fade */}
          <div
            className="hidden md:block absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(100, 120, 42, 0) 0%, rgba(108, 125, 46, 0.22) 38%, rgba(92, 110, 38, 0.52) 72%, rgba(74, 92, 30, 0.68) 100%)'
            }}
          />

          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center">
            {/* Left Copy */}
            <div className="md:col-span-6 px-6 sm:px-12 py-8 sm:py-10 text-white space-y-2.5 text-center md:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black font-heading leading-[1.08] tracking-tight drop-shadow-xs text-balance">
                Unlock Your
                <br />
                Natural Radiance
              </h1>
              <div className="space-y-0.5 text-sm sm:text-base text-white/95 leading-snug pt-1">
                <p>
                  Experience the power of <strong className="font-extrabold">QURE Skin Glow</strong>
                </p>
                <p className="text-white/90">Dare to Shine from Within</p>
              </div>
            </div>

            {/* Right Visual Artwork: Pouring stick + glass + Glow box + cucumber & mint */}
            <div className="md:col-span-6 flex items-end justify-center md:justify-end h-full">
              <img
                src="/assets/store/skin_glow/hero_pour_right_hd.webp"
                alt="QURE Power Skin Glow stick pack pouring into clear glass beside Cucumber Mint box"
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
            
            {/* Left Column: Radiant Protection + Improved Elasticity */}
            <div className="md:col-span-4 space-y-6 sm:space-y-8 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#4b3832] font-heading">
                  Radiant Protection
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Shield your skin from free radicals for a healthy youthful glow
                </p>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#4b3832] font-heading">
                  Improved Elasticity
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Enhance skin firmness and reduce the appearance of wrinkles
                </p>
              </div>
            </div>

            {/* Center Column: Angled QURE POWER GLOW Box */}
            <div className="md:col-span-4 flex items-center justify-center">
              <img
                src="/assets/store/skin_glow/center_box_angled_hd.webp"
                alt="QURE Power Glow Skin Health Support 15 Powder Sticks Box"
                referrerPolicy="no-referrer"
                className="w-auto max-w-full h-auto max-h-[240px] sm:max-h-[296px] py-3 object-contain block select-none transition-transform duration-500 hover:scale-103"
              />
            </div>

            {/* Right Column: Deep Hydration */}
            <div className="md:col-span-4 flex items-center justify-center md:justify-start md:pl-4 text-center md:text-left">
              <div className="space-y-1">
                <h2 className="text-lg sm:text-[19px] font-extrabold text-[#4b3832] font-heading">
                  Deep Hydration
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed max-w-[240px] mx-auto md:mx-0">
                  Deeply replenish moisture for a plump, healthy glow
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* BAND 3: 10-Ingredient Botanical Grid on Cucumber-Mint Backdrop */}
        <section
          className="relative overflow-hidden shadow-2xs min-h-[295px] flex items-center py-7 sm:py-8 px-4 sm:px-6"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #c5df82 0%, #add066 55%, #99be50 100%)'
          }}
        >
          {/* Left botanical cucumber & mint edge artwork */}
          <img
            src="/assets/store/skin_glow/ing_left_botanicals_hd.webp"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute left-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Right botanical tilted Skin Glow stick pack artwork */}
          <img
            src="/assets/store/skin_glow/ing_right_stick_hd.webp"
            alt="QURE Power Skin Glow Cucumber Mint stick pack"
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute right-0 top-0 h-full w-auto object-cover pointer-events-none select-none"
          />

          {/* Center 2x5 (desktop) / 2x5 or 2-col (mobile) Ingredient Tiles */}
          <div className="relative z-10 w-full max-w-[660px] mx-auto lg:mr-[155px] lg:ml-[145px]">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-5 justify-items-center">
              {INGREDIENTS_GRID.map((ing) => (
                <div
                  key={ing.name}
                  title={ing.benefit}
                  className="group flex flex-col items-center text-center w-full max-w-[104px]"
                >
                  <div className="w-[78px] h-[78px] rounded-xl overflow-hidden shadow-md bg-[#32820f] ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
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
            
            {/* Left Column: Image Carousel with Prev/Next Arrows & 8 Dots */}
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
                Qure Skin Glow: Alkaline Hydration Mix w/Collagen, L-Glutathione, Hyaluronic Acid - Daily Skin &amp; Joint Support Drink Mix - Light...
              </h2>

              {/* Rating line: 3.4 ★★★★☆ 29 */}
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
                <span className="text-[#007185] font-medium">29</span>
              </div>

              {/* Item Package Quantity Box */}
              <div className="pt-1">
                <div className="inline-flex flex-col border border-slate-300 rounded-md px-3.5 py-2 min-w-[190px] bg-white">
                  <span className="text-[11px] text-slate-600">Item Package Quantity:</span>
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
                  🌸 <strong>Unique Alkaline Hydration:</strong> Transform your water and combat acidity with our proprietary blend, boosting overall wellness for a radiant, healthy glow.
                </li>
                <li>
                  ✨ <strong>All-in-One Skin Glow Formula:</strong> Features Hydrolyzed Collagen for skin elasticity, Hyaluronic Acid for deep hydration, plus L-Glutathione, Aloe Vera, Vitamins A, C, D3, E, Zinc &amp; Selenium.
                </li>
                {showMoreBullets && (
                  <>
                    <li>
                      🥒 <strong>Crisp Cucumber Mint Flavor:</strong> Light, refreshing spa-inspired taste with 0g added sugar, Keto Friendly, Gluten Free, and Non-GMO.
                    </li>
                    <li>
                      💧 <strong>15 Easy Tear-n-Mix Travel Stick Packs:</strong> Pour 1 stick (6.5 g) into 16 oz of chilled water or QURE 10.0 pH Alkaline Water and shake well.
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
                  onClick={() => onQuickViewProduct(skinGlowProduct)}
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
