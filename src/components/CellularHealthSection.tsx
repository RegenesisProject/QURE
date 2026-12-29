import React from 'react';
import { STORE_INFO } from '../data/products';
import { ArrowRight, Droplets, ShieldCheck } from 'lucide-react';

interface CellularHealthSectionProps {
  onLearnMore: () => void;
}

export const CellularHealthSection: React.FC<CellularHealthSectionProps> = ({ onLearnMore }) => {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          
          {/* Left: Collage Image from Screenshot */}
          <div className="flex justify-center items-center">
            <div className="relative max-w-lg lg:max-w-xl w-full flex items-center justify-center p-2 overflow-hidden">
              <img
                src={STORE_INFO.cellularHealthCollageImg}
                alt="Collage of people enjoying QURE Alkaline Water"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[420px] sm:max-h-[540px] object-contain block drop-shadow-xl select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
              />
            </div>
          </div>

          {/* Right: Exact Text & Call to Action from Screenshot */}
          <div className="space-y-4 sm:space-y-5 text-left">
            <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
              ALKALINE HYDRATION, The Foundation for Cellular Health
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#481c6e] font-heading leading-tight">
              Staying hydrated with water that has a higher pH level for overall health.
            </h2>

            <div className="space-y-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              <p>
                Our bodies thrive in a slightly alkaline environment. However, modern diets, stress, and environmental factors can contribute to acidity.
              </p>
              <p>
                Our advanced alkaline hydration technology creates a high-quality water with a strong and stable 10 pH with a distinguished smooth silky taste. This may help create an optimal environment in your body, potentially supporting improved gut health and enhanced mineral absorption.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onLearnMore}
                className="px-6 py-3 bg-[#582c84] hover:bg-[#6b359f] text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-2 uppercase tracking-wider cursor-pointer"
              >
                <span>LEARN MORE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
