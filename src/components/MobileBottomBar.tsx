import React from 'react';
import { 
  Store, 
  Droplets, 
  Sparkles, 
  FlaskConical, 
  ShoppingCart 
} from 'lucide-react';
import { CategoryId } from '../types/store';

interface MobileBottomBarProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 py-1.5 px-3 md:hidden shadow-lg">
      <div className="flex items-center justify-around">
        
        {/* Store Home */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeCategory === 'all'
              ? 'text-sky-600 font-bold'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Store className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Store</span>
        </button>

        {/* Alkaline Hydration */}
        <button
          onClick={() => onSelectCategory('hydration')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeCategory === 'hydration'
              ? 'text-sky-600 font-bold'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Droplets className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Water</span>
        </button>

        {/* Functional Nutrition */}
        <button
          onClick={() => onSelectCategory('nutrition')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeCategory === 'nutrition'
              ? 'text-amber-600 font-bold'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Nutrition</span>
        </button>

        {/* The Science */}
        <button
          onClick={() => onSelectCategory('science')}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors ${
            activeCategory === 'science'
              ? 'text-indigo-600 font-bold'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <FlaskConical className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Science</span>
        </button>

        {/* Cart */}
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-700 hover:text-slate-950 transition-colors"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-slate-800" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-amber-500 text-slate-950 font-extrabold text-[10px] px-1 rounded-full min-w-4 text-center leading-tight">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-0.5 font-semibold">Cart</span>
        </button>

      </div>
    </div>
  );
};
