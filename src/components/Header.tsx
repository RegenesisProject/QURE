import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CategoryId } from '../types/store';

export type FlavorPageId = 'skin_glow' | 'deep_sleep' | 'endurance' | 'mental_boost';
export type HydrationPageId = 'alkaline_hydration' | 'water_1l' | 'water_1_5l';
export type StorePageId = 'home' | FlavorPageId | HydrationPageId;

interface HeaderProps {
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectSubcategory: (sub: any) => void;
  activePage?: StorePageId;
  onSelectFlavorPage?: (flavor: FlavorPageId) => void;
  onSelectHydrationPage?: (page: HydrationPageId) => void;
  onSelectSkinGlow?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  onSelectSubcategory,
  activePage = 'home',
  onSelectFlavorPage,
  onSelectHydrationPage,
  onSelectSkinGlow
}) => {
  const [nutritionDropdownOpen, setNutritionDropdownOpen] = useState(false);
  const [mobileNutritionOpen, setMobileNutritionOpen] = useState(false);

  const isNutritionPage =
    activePage === 'skin_glow' ||
    activePage === 'deep_sleep' ||
    activePage === 'endurance' ||
    activePage === 'mental_boost';

  const isHydrationPage =
    activePage === 'alkaline_hydration' ||
    activePage === 'water_1l' ||
    activePage === 'water_1_5l';

  const isFunctionalNutritionView =
    isNutritionPage || activeCategory === 'nutrition';

  const handleSelectFlavor = (flavor: FlavorPageId) => {
    if (onSelectFlavorPage) {
      onSelectFlavorPage(flavor);
    } else if (flavor === 'skin_glow' && onSelectSkinGlow) {
      onSelectSkinGlow();
    } else {
      onSelectCategory('nutrition');
      onSelectSubcategory(flavor);
    }
    setNutritionDropdownOpen(false);
    setMobileNutritionOpen(false);
  };

  const handleSelectHydrationBottlePage = (page: HydrationPageId) => {
    if (onSelectHydrationPage) {
      onSelectHydrationPage(page);
    } else {
      onSelectCategory('hydration');
      onSelectSubcategory(page === 'water_1_5l' ? '1_5L' : page === 'water_1l' ? '1L' : 'all');
    }
    setMobileNutritionOpen(false);
  };

  return (
    <>
      {/* 1. Top Banner: Functional Nutrition Banner on Nutrition views, or Purple Logo on Home and Alkaline Hydration */}
      {isFunctionalNutritionView && !isHydrationPage ? (
        <div
          onClick={() => {
            onSelectCategory('nutrition');
            onSelectSubcategory('all');
          }}
          className="w-full bg-[#a2cbc6] overflow-hidden cursor-pointer"
        >
          <img
            src="/assets/store/banner_sticks_hd.webp"
            alt="QURE Power Functional Nutrition Drink Mix Collection"
            referrerPolicy="no-referrer"
            className="w-full h-auto block select-none"
          />
        </div>
      ) : (
        <div className="bg-[#481c6e] text-white py-6 sm:py-9 px-4 text-center shadow-inner relative overflow-hidden">
          {/* Subtle radial glow in background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#6a2b9f]/30 via-transparent to-transparent pointer-events-none" />
          
          <div className="relative max-w-7xl mx-auto flex flex-col items-center justify-center">
            <div
              onClick={() => { onSelectCategory('all'); onSelectSubcategory('all'); }}
              className="h-[68px] sm:h-[98px] md:h-[110px] aspect-[620/266] overflow-hidden flex items-center justify-center select-none group cursor-pointer"
            >
              <img
                src="/assets/aistudio/640_x_640_logo_2_babf44bc.webp"
                alt="QURE Wellness"
                referrerPolicy="no-referrer"
                className="w-[103.23%] h-auto max-w-none pointer-events-none drop-shadow-md transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. Amazon Storefront Brand Navigation Bar (Exact layout from Screenshot) */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="hidden md:flex items-center justify-center h-14 sm:h-16">

            {/* Center: Main Nav Links (HOME, FUNCTIONAL NUTRITION ▾, ALKALINE HYDRATION) */}
            <nav className="flex items-center space-x-8 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
              
              {/* HOME */}
              <button
                onClick={() => {
                  onSelectCategory('all');
                  onSelectSubcategory('all');
                }}
                className={`py-4 transition-colors relative cursor-pointer ${
                  activePage === 'home' && activeCategory === 'all'
                    ? 'text-[#481c6e] font-extrabold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#481c6e]'
                    : 'hover:text-[#481c6e]'
                }`}
              >
                HOME
              </button>

              {/* FUNCTIONAL NUTRITION ▾ */}
              <div 
                className="relative"
                onMouseEnter={() => setNutritionDropdownOpen(true)}
                onMouseLeave={() => setNutritionDropdownOpen(false)}
              >
                <div
                  aria-expanded={nutritionDropdownOpen}
                  className={`flex items-center gap-1 py-4 transition-colors relative cursor-default select-none ${
                    isNutritionPage || activeCategory === 'nutrition'
                      ? 'text-[#481c6e] font-extrabold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#481c6e]'
                      : 'hover:text-[#481c6e]'
                  }`}
                >
                  <span>FUNCTIONAL NUTRITION</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>

                {nutritionDropdownOpen && (
                  <div className="absolute top-full left-0 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 text-xs normal-case animate-in fade-in zoom-in-95 duration-150">
                    <button
                      onClick={() => handleSelectFlavor('skin_glow')}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                        activePage === 'skin_glow'
                          ? 'bg-purple-50 text-[#481c6e] font-bold'
                          : 'hover:bg-slate-50 text-slate-700 font-medium'
                      }`}
                    >
                      Skin Glow
                    </button>
                    <button
                      onClick={() => handleSelectFlavor('deep_sleep')}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                        activePage === 'deep_sleep'
                          ? 'bg-purple-50 text-[#481c6e] font-bold'
                          : 'hover:bg-slate-50 text-slate-700 font-medium'
                      }`}
                    >
                      Deep Sleep
                    </button>
                    <button
                      onClick={() => handleSelectFlavor('endurance')}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                        activePage === 'endurance'
                          ? 'bg-purple-50 text-[#481c6e] font-bold'
                          : 'hover:bg-slate-50 text-slate-700 font-medium'
                      }`}
                    >
                      Endurance
                    </button>
                    <button
                      onClick={() => handleSelectFlavor('mental_boost')}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                        activePage === 'mental_boost'
                          ? 'bg-purple-50 text-[#481c6e] font-bold'
                          : 'hover:bg-slate-50 text-slate-700 font-medium'
                      }`}
                    >
                      Mental Boost
                    </button>
                  </div>
                )}
              </div>

              {/* ALKALINE HYDRATION */}
              <button
                onClick={() => handleSelectHydrationBottlePage('alkaline_hydration')}
                className={`py-4 transition-colors relative cursor-pointer ${
                  isHydrationPage || activeCategory === 'hydration'
                    ? 'text-[#481c6e] font-extrabold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#481c6e]'
                    : 'hover:text-[#481c6e]'
                }`}
              >
                ALKALINE HYDRATION
              </button>

            </nav>

          </div>

          {/* Mobile sub-links row for small screens */}
          <div className="md:hidden">
            <div className="flex items-center justify-center gap-2 sm:gap-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wide text-slate-600 overflow-x-auto hide-scrollbar">
              <button
                onClick={() => {
                  onSelectCategory('all');
                  onSelectSubcategory('all');
                  setMobileNutritionOpen(false);
                }}
                className={`px-2 py-2.5 min-h-[40px] shrink-0 whitespace-nowrap ${
                  activePage === 'home' && activeCategory === 'all' ? 'text-[#481c6e] font-extrabold' : ''
                }`}
              >
                HOME
              </button>
              <button
                onClick={() => {
                  setMobileNutritionOpen((prev) => !prev);
                }}
                className={`px-2 py-2.5 min-h-[40px] shrink-0 whitespace-nowrap inline-flex items-center gap-1 ${
                  isNutritionPage || activeCategory === 'nutrition'
                    ? 'text-[#481c6e] font-extrabold'
                    : ''
                }`}
              >
                <span>FUNCTIONAL NUTRITION</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobileNutritionOpen ? 'rotate-180' : ''}`} />
              </button>
              <button
                onClick={() => handleSelectHydrationBottlePage('alkaline_hydration')}
                className={`px-2 py-2.5 min-h-[40px] shrink-0 whitespace-nowrap ${
                  isHydrationPage || activeCategory === 'hydration' ? 'text-[#481c6e] font-extrabold' : ''
                }`}
              >
                ALKALINE HYDRATION
              </button>
            </div>

            {mobileNutritionOpen && (
              <div className="border-t border-slate-100 py-2 px-2 flex flex-wrap items-center justify-center gap-2 text-xs">
                <button
                  onClick={() => handleSelectFlavor('skin_glow')}
                  className={`px-3 py-1.5 rounded-lg font-semibold ${
                    activePage === 'skin_glow'
                      ? 'bg-purple-50 text-[#481c6e]'
                      : 'text-slate-700 bg-slate-50 hover:bg-purple-50'
                  }`}
                >
                  Skin Glow
                </button>
                <button
                  onClick={() => handleSelectFlavor('deep_sleep')}
                  className={`px-3 py-1.5 rounded-lg font-semibold ${
                    activePage === 'deep_sleep'
                      ? 'bg-purple-50 text-[#481c6e]'
                      : 'text-slate-700 bg-slate-50 hover:bg-purple-50'
                  }`}
                >
                  Deep Sleep
                </button>
                <button
                  onClick={() => handleSelectFlavor('endurance')}
                  className={`px-3 py-1.5 rounded-lg font-semibold ${
                    activePage === 'endurance'
                      ? 'bg-purple-50 text-[#481c6e]'
                      : 'text-slate-700 bg-slate-50 hover:bg-purple-50'
                  }`}
                >
                  Endurance
                </button>
                <button
                  onClick={() => handleSelectFlavor('mental_boost')}
                  className={`px-3 py-1.5 rounded-lg font-semibold ${
                    activePage === 'mental_boost'
                      ? 'bg-purple-50 text-[#481c6e]'
                      : 'text-slate-700 bg-slate-50 hover:bg-purple-50'
                  }`}
                >
                  Mental Boost
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
