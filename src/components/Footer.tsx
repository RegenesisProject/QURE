import React from 'react';
import { 
  ArrowUp, 
  ShieldCheck, 
  Droplets, 
  ExternalLink, 
  Heart,
  CheckCircle
} from 'lucide-react';
import { STORE_INFO } from '../data/products';
import { CategoryId, SubcategoryId } from '../types/store';

import { FlavorPageId, HydrationPageId } from './Header';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onSelectSubcategory: (sub: SubcategoryId) => void;
  onSelectFlavorPage?: (flavor: FlavorPageId) => void;
  onSelectHydrationPage?: (page: HydrationPageId) => void;
  onSelectSkinGlow?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onSelectSubcategory,
  onSelectFlavorPage,
  onSelectHydrationPage,
  onSelectSkinGlow
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFlavorClick = (flavor: FlavorPageId) => {
    if (onSelectFlavorPage) {
      onSelectFlavorPage(flavor);
    } else if (flavor === 'skin_glow' && onSelectSkinGlow) {
      onSelectSkinGlow();
    } else {
      onSelectCategory('nutrition');
      onSelectSubcategory(flavor);
    }
    scrollToTop();
  };

  return (
    <footer className="bg-[#131921] text-white pt-10 pb-20 md:pb-12 border-t border-slate-800">
      {/* Back to top button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to Top</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 sm:gap-8 pb-10 border-b border-slate-800 text-xs">
          
          {/* Brand Info */}
          <div className="space-y-3 sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#481c6e] flex items-center justify-center p-1 shrink-0">
                <img 
                  src={STORE_INFO.logoUrl} 
                  alt={STORE_INFO.brandName} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-extrabold text-base tracking-tight font-heading text-white">
                {STORE_INFO.brandName}
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Pioneering high-pH alkaline cellular hydration and targeted functional nutrition. Crafted through nature-simulated Quration since 2010.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-[11px]">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Official Amazon Brand Storefront</span>
            </div>
          </div>

          {/* Alkaline Hydration Links */}
          <div className="space-y-2">
            <div className="font-bold text-white text-xs uppercase tracking-wider text-slate-200">
              Alkaline Hydration (pH 10)
            </div>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button 
                  onClick={() => {
                    if (onSelectHydrationPage) {
                      onSelectHydrationPage('water_1l');
                    } else {
                      onSelectCategory('hydration');
                      onSelectSubcategory('1L');
                    }
                    scrollToTop();
                  }}
                  className="hover:text-white hover:underline text-left cursor-pointer"
                >
                  1 Liter Bottles
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    if (onSelectHydrationPage) {
                      onSelectHydrationPage('water_1_5l');
                    } else {
                      onSelectCategory('hydration');
                      onSelectSubcategory('1_5L');
                    }
                    scrollToTop();
                  }}
                  className="hover:text-white hover:underline text-left cursor-pointer"
                >
                  1.5 Liter Athlete Size (Case of 12)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onSelectCategory('science'); scrollToTop(); }}
                  className="hover:text-white hover:underline text-left text-sky-400"
                >
                  The 10.0 pH Difference &amp; Labs
                </button>
              </li>
            </ul>
          </div>

          {/* Functional Nutrition Powders Links */}
          <div className="space-y-2">
            <div className="font-bold text-white text-xs uppercase tracking-wider text-slate-200">
              Functional Nutrition
            </div>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button 
                  onClick={() => handleFlavorClick('mental_boost')}
                  className="hover:text-white hover:underline text-left cursor-pointer"
                >
                  Mental Boost
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFlavorClick('skin_glow')}
                  className="hover:text-white hover:underline text-left cursor-pointer"
                >
                  Skin Glow
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFlavorClick('deep_sleep')}
                  className="hover:text-white hover:underline text-left cursor-pointer"
                >
                  Deep Sleep
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleFlavorClick('endurance')}
                  className="hover:text-white hover:underline text-left cursor-pointer"
                >
                  Endurance
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onSelectCategory('nutrition'); onSelectSubcategory('bundle'); scrollToTop(); }}
                  className="hover:text-white hover:underline text-left text-amber-400 font-medium"
                >
                  24/7 Complete Wellness Protocol
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} QURE Wellness. All rights reserved. Distributed via Amazon Brand Storefront.</p>
          <div className="flex items-center gap-4">
            <span>BPA-Free 100% Recyclable</span>
            <span>•</span>
            <span>Non-GMO Verified</span>
            <span>•</span>
            <span>Ionized pH 10.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
