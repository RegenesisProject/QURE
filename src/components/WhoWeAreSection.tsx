import React from 'react';
import { STORE_INFO } from '../data/products';
import { ArrowRight } from 'lucide-react';

interface WhoWeAreSectionProps {
  onLearnMore: () => void;
}

export const WhoWeAreSection: React.FC<WhoWeAreSectionProps> = ({ onLearnMore }) => {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          
          {/* Left: Hexagons Cluster Image from Screenshot */}
          <div className="flex justify-center items-center">
            <div className="relative max-w-lg lg:max-w-xl w-full flex items-center justify-center p-2 overflow-hidden">
              <img
                src={STORE_INFO.whoWeAreHexagonsImg}
                alt="Who We Are - QURE Wellness Pillars Hexagons"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[400px] sm:max-h-[520px] object-contain block drop-shadow-xl select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
              />
            </div>
          </div>

          {/* Right: Text & Button from Screenshot */}
          <div className="space-y-4 sm:space-y-5 text-left">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#481c6e] font-heading leading-tight">
              Who We Are
            </h2>

            <div className="space-y-3.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                At Qure, we are all about Optimizing the physical body through improved hydration and targeted nutritional support with effortless convenience.
              </p>
              <p>
                We believe prioritizing your health is the key to unlocking your full potential. Holistic wellness is our passion and self-care is our driving force.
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
