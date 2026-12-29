import React from 'react';
import { STORE_INFO } from '../data/products';
import { Droplets, Sparkles, ArrowRight } from 'lucide-react';

interface HeroBannerProps {
  onShopHydration: () => void;
  onShopNutrition: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onShopHydration,
  onShopNutrition
}) => {
  return (
    <div className="relative w-full overflow-hidden bg-[#0c2340]">
      {/* Background Hero Image - 1920x939 landscape outdoor composition */}
      <div className="relative w-full min-h-[450px] sm:min-h-[500px] md:min-h-[460px] lg:min-h-0 md:aspect-[1920/939]">
        <img
          src={STORE_INFO.heroAthleteImg}
          alt="Athlete enjoying QURE Alkaline Water and Functional Nutrition in the sunny outdoors"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[74%_25%] sm:object-[70%_center] md:object-center select-none"
        />
        
        {/* Balanced Gradients: Keeps the vast blue sky, woman, and sunlight vibrant on the right, while ensuring 100% crisp typography on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-sky-950/85 via-sky-950/45 to-transparent hidden md:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-sky-950/92 via-sky-950/65 to-sky-950/30 md:hidden" />

        {/* Hero Text & CTA Overlay - Balanced Left Placement */}
        <div className="relative md:absolute md:inset-0 flex items-center py-10 sm:py-12 md:py-0">
          <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 w-full">
            <div className="max-w-xl lg:max-w-2xl space-y-3 sm:space-y-4 text-white animate-in fade-in slide-in-from-left-6 duration-700">
              
              {/* Subtle Pill badge */}
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-semibold tracking-wide shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>Smooth 10.0 pH Alkaline Hydration & Targeted Nutrition</span>
              </div>

              {/* Headline matching QURE branding */}
              <div className="space-y-0.5 sm:space-y-1">
                <div className="text-xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight font-heading drop-shadow-md text-white/95">
                  Maximize Your
                </div>

                <h1 className="text-[40px] sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight font-heading drop-shadow-xl text-white leading-none">
                  Hydration
                </h1>
              </div>

              <p className="text-sm sm:text-lg md:text-xl text-white/95 font-medium max-w-lg drop-shadow-md leading-relaxed pt-0.5 sm:pt-1">
                Maximize your body&apos;s capacity to do more, be more and feel fantastic!
              </p>

              {/* Quick Action CTA Buttons */}
              <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  onClick={onShopHydration}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 min-h-[42px] bg-white hover:bg-slate-100 text-[#481c6e] font-extrabold text-xs sm:text-sm rounded-full shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Droplets className="w-4 h-4 text-[#481c6e] fill-[#481c6e]" />
                  <span>Shop Alkaline Water</span>
                </button>

                <button
                  onClick={onShopNutrition}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 min-h-[42px] bg-[#582c84] hover:bg-[#6a359f] text-white font-extrabold text-xs sm:text-sm rounded-full border border-white/30 shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Functional Nutrition</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust highlights row */}
              <div className="pt-3 sm:pt-6 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 text-[11px] sm:text-xs text-white/85 font-medium border-t border-white/15">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-white text-xs sm:text-sm">10.0 pH</span>
                  <span className="text-white/75">Stable Alkaline</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-white/40 hidden sm:block" />
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-white text-xs sm:text-sm">10-Stage</span>
                  <span className="text-white/75">Quration Process</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-white/40 hidden sm:block" />
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-white text-xs sm:text-sm">0 Sugar</span>
                  <span className="text-white/75">Pure Ionic Minerals</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
