import React from 'react';
import { 
  Droplets, 
  Sparkles, 
  Layers, 
  FlaskConical, 
  Star, 
  Compass, 
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { CategoryId, SubcategoryId } from '../types/store';

interface NavigationProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  activeSubcategory: SubcategoryId;
  onSelectSubcategory: (sub: SubcategoryId) => void;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'reviews';
  onSortChange: (sort: 'featured' | 'price-low' | 'price-high' | 'rating' | 'reviews') => void;
  onlyPrime: boolean;
  onTogglePrime: () => void;
  totalProductsCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeCategory,
  onSelectCategory,
  activeSubcategory,
  onSelectSubcategory,
  sortBy,
  onSortChange,
  onlyPrime,
  onTogglePrime,
  totalProductsCount
}) => {
  const mainTabs: { id: CategoryId; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'all', label: 'Store Home', icon: <Layers className="w-4 h-4" /> },
    { id: 'hydration', label: 'Alkaline Hydration', icon: <Droplets className="w-4 h-4 text-sky-500" />, badge: 'pH 10' },
    { id: 'nutrition', label: 'Functional Nutrition', icon: <Sparkles className="w-4 h-4 text-amber-500" />, badge: 'New' },
    { id: 'science', label: 'The Science & pH', icon: <FlaskConical className="w-4 h-4 text-indigo-500" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4 text-yellow-500" />, badge: '4.6★' },
    { id: 'quiz', label: 'Routine Matcher', icon: <Compass className="w-4 h-4 text-emerald-500" /> },
  ];

  const hydrationSubcategories: { id: SubcategoryId; label: string }[] = [
    { id: 'all', label: 'All Bottle Sizes' },
    { id: '1L', label: '1 Liter (33.8 oz)' },
    { id: '500ml', label: '500 mL (16.9 oz)' },
    { id: '1_5L', label: '1.5 Liter (50.7 oz)' },
  ];

  const nutritionSubcategories: { id: SubcategoryId; label: string }[] = [
    { id: 'all', label: 'All Nutrition Powders' },
    { id: 'mental_boost', label: 'Mental Boost' },
    { id: 'skin_glow', label: 'Skin Glow' },
    { id: 'deep_sleep', label: 'Deep Sleep' },
    { id: 'endurance', label: 'Endurance' },
    { id: 'bundle', label: '24/7 Protocol Bundles' },
  ];

  return (
    <div className="bg-white border-b border-slate-200 sticky top-[61px] sm:top-[73px] z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        
        {/* Main Category Tabs - Horizontal Scrolling on Mobile */}
        <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto hide-scrollbar py-2 border-b border-slate-100">
          {mainTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  onSelectCategory(tab.id);
                  onSelectSubcategory('all');
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 transition-all ${
                  isActive
                    ? 'bg-sky-50 text-sky-900 border border-sky-200/90 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full leading-none ${
                    isActive ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sub-Filters & Controls Toolbar */}
        {(activeCategory === 'all' || activeCategory === 'hydration' || activeCategory === 'nutrition') && (
          <div className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            
            {/* Subcategory Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar py-0.5">
              {(activeCategory === 'hydration' 
                ? hydrationSubcategories 
                : activeCategory === 'nutrition' 
                  ? nutritionSubcategories 
                  : [
                      { id: 'all' as SubcategoryId, label: 'All Products' },
                      { id: '1L' as SubcategoryId, label: 'Alkaline Water' },
                      { id: 'mental_boost' as SubcategoryId, label: 'Functional Powders' },
                      { id: 'bundle' as SubcategoryId, label: 'Exclusive Bundles' }
                    ]
              ).map((sub) => {
                const isSelected = activeSubcategory === sub.id;
                return (
                  <button
                    key={sub.id}
                    onClick={() => onSelectSubcategory(sub.id)}
                    className={`px-2.5 py-1 rounded-lg font-medium shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {/* Right Controls: Prime Filter & Sort Selector */}
            <div className="flex items-center gap-2 ml-auto shrink-0">
              
              {/* Prime Filter Toggle */}
              <button
                onClick={onTogglePrime}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-medium text-xs transition-colors ${
                  onlyPrime
                    ? 'bg-sky-500/10 border-sky-400 text-sky-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
                title="Filter for Amazon Prime Eligible Products"
              >
                <span className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                  onlyPrime ? 'bg-sky-600 border-sky-600 text-white' : 'border-slate-300 bg-white'
                }`}>
                  {onlyPrime && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </span>
                <span className="font-bold text-[#00a8e1] tracking-tight">prime</span>
              </button>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1">
                <SlidersHorizontal className="w-3 h-3 text-slate-400 shrink-0" />
                <span className="text-slate-400 hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as any)}
                  aria-label="Sort products by"
                  className="bg-transparent font-medium text-slate-700 text-xs focus:outline-hidden cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="rating">Highest Rated</option>
                  <option value="reviews">Most Reviewed</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Items Count */}
              <span className="text-[11px] text-slate-400 hidden lg:inline">
                ({totalProductsCount} items)
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
