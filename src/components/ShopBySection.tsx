import React from 'react';
import { STORE_INFO } from '../data/products';
import { ArrowRight } from 'lucide-react';

interface ShopBySectionProps {
  onSelectCategory: (cat: 'hydration' | 'nutrition') => void;
}

export const ShopBySection: React.FC<ShopBySectionProps> = ({ onSelectCategory }) => {
  return (
    <section className="py-14 sm:py-20 bg-[#481c6e] text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        
        {/* Title: Shop By */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Shop By
          </h2>
        </div>

        {/* Two Large Category Cards matching Screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          
          {/* Card 1: Alkaline Hydration */}
          <div 
            onClick={() => onSelectCategory('hydration')}
            className="group relative rounded-3xl overflow-hidden bg-[#582c84] hover:bg-[#603290] border border-white/15 text-white p-5 sm:p-8 flex items-center justify-between gap-2 shadow-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 min-h-[190px] sm:min-h-[250px]"
          >
            {/* Left Content */}
            <div className="space-y-3 sm:space-y-4 max-w-[56%] z-10">
              <h3 className="text-lg sm:text-2xl lg:text-3xl font-extrabold font-heading text-white leading-tight">
                Alkaline Hydration
              </h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCategory('hydration');
                }}
                className="px-4 sm:px-6 py-2 sm:py-2.5 min-h-[40px] bg-white text-[#481c6e] hover:bg-slate-100 font-extrabold text-xs sm:text-sm rounded-full shadow-md transition-all group-hover:scale-105 active:scale-95 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right Product Image: Transparent PNG in correct bottom-right position */}
            <div className="w-[44%] h-full flex items-end justify-end relative">
              <img
                src="/assets/aistudio/water_ebf34b80.webp"
                alt="QURE Alkaline Hydration Bottles Lineup"
                referrerPolicy="no-referrer"
                className="max-h-36 sm:max-h-48 md:max-h-52 w-auto object-contain object-bottom drop-shadow-2xl group-hover:scale-108 transition-transform duration-500 select-none"
              />
            </div>
          </div>

          {/* Card 2: Functional Nutrition */}
          <div 
            onClick={() => onSelectCategory('nutrition')}
            className="group relative rounded-3xl overflow-hidden bg-[#582c84] hover:bg-[#603290] border border-white/15 text-white p-5 sm:p-8 flex items-center justify-between gap-2 shadow-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 min-h-[190px] sm:min-h-[250px]"
          >
            {/* Left Content */}
            <div className="space-y-3 sm:space-y-4 max-w-[56%] z-10">
              <h3 className="text-lg sm:text-2xl lg:text-3xl font-extrabold font-heading text-white leading-tight">
                Functional Nutrition
              </h3>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCategory('nutrition');
                }}
                className="px-4 sm:px-6 py-2 sm:py-2.5 min-h-[40px] bg-white text-[#481c6e] hover:bg-slate-100 font-extrabold text-xs sm:text-sm rounded-full shadow-md transition-all group-hover:scale-105 active:scale-95 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right Product Image: Transparent PNG in correct bottom-right position */}
            <div className="w-[44%] h-full flex items-end justify-end relative">
              <img
                src="/assets/aistudio/power_1b824b6f.webp"
                alt="QURE Functional Nutrition Powders & Fruit Stack"
                referrerPolicy="no-referrer"
                className="max-h-36 sm:max-h-48 md:max-h-52 w-auto object-contain object-bottom drop-shadow-2xl group-hover:scale-108 transition-transform duration-500 select-none"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
