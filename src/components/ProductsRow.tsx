import React, { useState } from 'react';
import { Star, ShoppingCart, Check, Eye, ZoomIn } from 'lucide-react';
import { Product, ProductVariant } from '../types/store';

interface ProductsRowProps {
  products: Product[];
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  onQuickView: (product: Product) => void;
}

export const ProductsRow: React.FC<ProductsRowProps> = ({
  products,
  onAddToCart,
  onQuickView
}) => {
  const [onlyInStock, setOnlyInStock] = useState<boolean>(true);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleAdd = (e: React.MouseEvent, p: Product) => {
    e.stopPropagation();
    onAddToCart(p, p.variants[0], false);
    setAddedIds((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [p.id]: false }));
    }, 1500);
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
        
        {/* Section Heading matching screenshot */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#481c6e] font-heading tracking-tight">
            Discover the QURE Difference
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            High-pH 10.0 ionized alkaline water and targeted functional nutrition travel stick packs.
          </p>
        </div>

        {/* Filter bar matching screenshot: Filter by: [in stock] */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-400">Filter by</span>
            <button
              onClick={() => setOnlyInStock(!onlyInStock)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                onlyInStock
                  ? 'bg-[#481c6e] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              in stock
            </button>
          </div>

          <span className="text-xs text-slate-400">
            Showing {products.length === 6 ? 'all 6' : products.length} featured product{products.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* 6 Products Row - Borderless, Transparent PNGs, Enlarged & 100% Uncropped */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-6">
          {products.map((product) => {
            return (
              <div
                key={product.id}
                onClick={() => onQuickView(product)}
                className="group bg-transparent hover:bg-slate-50/60 rounded-2xl hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-2.5 sm:p-4 cursor-pointer relative"
              >
                <div>
                  {/* Product Image Container - Enlarged, Transparent Background, Zero Borders, 100% Uncropped */}
                  <div className="relative w-full h-48 sm:h-72 md:h-80 lg:h-84 bg-transparent mb-2.5 sm:mb-3 flex items-center justify-center p-1 sm:p-2 group-hover:scale-105 transition-transform duration-500">
                    <img
                      src={product.featuredImage}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center sm:scale-105 lg:scale-110 group-hover:scale-115 transition-transform duration-500 drop-shadow-md select-none"
                      loading="lazy"
                    />

                    {/* Quick View & Zoom Action Overlay */}
                    <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="p-1.5 rounded-lg bg-white/95 text-slate-700 hover:text-[#481c6e] shadow-md transition-transform active:scale-90"
                        title="Quick View & Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* High pH Badge for Water products */}
                    {product.phLevel && (
                      <span className="absolute bottom-2 left-2 bg-sky-500/90 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-2xs backdrop-blur-xs">
                        10.0 pH
                      </span>
                    )}
                  </div>

                  {/* Title matching screenshot */}
                  <h3 className="font-bold text-slate-900 text-xs sm:text-[13px] leading-snug line-clamp-2 group-hover:text-[#481c6e] transition-colors">
                    {product.title}
                  </h3>

                  {/* Rating Stars and Count matching screenshot */}
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                    <span className="font-bold text-slate-800 text-[11px]">{product.rating.toFixed(1)}</span>
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < Math.floor(product.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200 fill-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-slate-400 text-[10px]">
                      {product.reviewCount.toLocaleString()}
                    </span>
                  </div>

                  {/* Out of Stock Notice - Matching screenshot exactly: Currently unavailable. */}
                  <div className="mt-2 text-xs sm:text-[13px] text-[#c45500] font-normal italic">
                    Currently unavailable.
                  </div>
                </div>

                {/* Card Action - Clean Notify / View Button (Borderless) */}
                <div className="mt-4 pt-1 flex items-center justify-between">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(product);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
