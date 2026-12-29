import React, { useState } from 'react';
import { 
  Star, 
  ShoppingCart, 
  Eye, 
  Check, 
  Sparkles, 
  Info,
  Droplets,
  Repeat
} from 'lucide-react';
import { Product, ProductVariant } from '../types/store';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [isSubscription, setIsSubscription] = useState<boolean>(false);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isAddedFeedback, setIsAddedFeedback] = useState<boolean>(false);

  const isOutOfStock = selectedVariant.stockStatus === 'Out of Stock' || selectedVariant.stockStatus === 'Currently unavailable';
  const currentPrice = isSubscription ? selectedVariant.subscribePrice : selectedVariant.price;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    onAddToCart(product, selectedVariant, isSubscription);
    setIsAddedFeedback(true);
    setTimeout(() => setIsAddedFeedback(false), 1800);
  };

  return (
    <div 
      onClick={() => onQuickView(product)}
      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-500/5 transition-all duration-300 flex flex-col overflow-hidden relative cursor-pointer"
    >
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-1 pointer-events-none">
        {product.badge && (
          <span className={`text-[10px] sm:text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow-2xs tracking-wide uppercase ${
            product.badgeType === 'bestseller'
              ? 'bg-[#e77600] text-white'
              : product.badgeType === 'choice'
                ? 'bg-[#131921] text-white flex items-center gap-1'
                : product.badgeType === 'exclusive'
                  ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white'
                  : 'bg-emerald-600 text-white'
          }`}>
            {product.badgeType === 'choice' && <span className="text-[#ff9900]">Amazon's</span>}
            {product.badge}
          </span>
        )}

        {product.phLevel && (
          <span className="ml-auto text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-100/90 text-sky-800 border border-sky-200 backdrop-blur-xs flex items-center gap-1">
            <Droplets className="w-3 h-3 text-sky-600 fill-sky-600" />
            <span>{product.phLevel}</span>
          </span>
        )}
      </div>

      {/* Image Area */}
      <div className="relative pt-[85%] bg-slate-50/80 overflow-hidden flex items-center justify-center p-4">
        <img
          src={product.galleryImages[activeImageIndex] || product.featuredImage}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="absolute inset-4 m-auto max-h-[85%] max-w-[85%] object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Thumbnail switcher when more than 1 image */}
        {product.galleryImages.length > 1 && (
          <div 
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 p-1 rounded-full bg-white/80 backdrop-blur-xs border border-slate-200/80 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {product.galleryImages.slice(0, 4).map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImageIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeImageIndex === i ? 'bg-sky-600 w-4' : 'bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        )}

        {/* Quick View Hover Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute bottom-3 right-3 p-2 bg-white/90 hover:bg-white text-slate-700 rounded-xl shadow-md border border-slate-200/80 opacity-0 group-hover:opacity-100 transition-all hover:scale-105"
          title="Quick View Specifications"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating and Reviews */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'}`} 
                />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-800">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-xs text-sky-700 hover:underline">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-sky-700 transition-colors">
            {product.title}
          </h3>

          {/* Subtitle / Key Hook */}
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
            {product.subtitle}
          </p>

          {/* Prime Delivery Note */}
          <div className="mt-2 flex items-center gap-2 text-xs">
            <span className="font-bold text-[#00a8e1] tracking-tight">prime</span>
            <span className="text-slate-500 text-[11px]">FREE One-Day Delivery</span>
          </div>

          {/* Pack / Size Variant Selector */}
          {product.variants.length > 1 && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="mt-3 flex flex-wrap gap-1.5"
            >
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(v)}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                    selectedVariant.id === v.id
                      ? 'bg-sky-50 border-sky-400 text-sky-900 font-semibold shadow-2xs'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          )}

          {/* One-Time vs Subscribe & Save Switcher */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="mt-3 p-2 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5"
          >
            <label className="flex items-center justify-between cursor-pointer text-xs">
              <div className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name={`purchase-type-${product.id}`}
                  checked={!isSubscription}
                  onChange={() => setIsSubscription(false)}
                  className="text-sky-600 focus:ring-sky-500 w-3.5 h-3.5 cursor-pointer"
                />
                <span className={`font-medium ${!isSubscription ? 'text-slate-900' : 'text-slate-500'}`}>
                  One-time purchase
                </span>
              </div>
              <span className="font-bold text-slate-900">
                ${selectedVariant.price.toFixed(2)}
              </span>
            </label>

            <label className="flex items-center justify-between cursor-pointer text-xs">
              <div className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name={`purchase-type-${product.id}`}
                  checked={isSubscription}
                  onChange={() => setIsSubscription(true)}
                  className="text-sky-600 focus:ring-sky-500 w-3.5 h-3.5 cursor-pointer"
                />
                <div className="flex items-center gap-1">
                  <span className={`font-semibold ${isSubscription ? 'text-sky-800' : 'text-slate-500'}`}>
                    Subscribe & Save
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.2 rounded">
                    15% OFF
                  </span>
                </div>
              </div>
              <span className="font-bold text-emerald-700">
                ${selectedVariant.subscribePrice.toFixed(2)}
              </span>
            </label>
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold text-slate-900">
                ${currentPrice.toFixed(2)}
              </span>
              {product.originalPrice && !isSubscription && (
                <span className="text-xs text-slate-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <div className={`text-[11px] font-medium ${isOutOfStock ? 'text-[#c45500]' : 'text-emerald-600'}`}>
              {isOutOfStock
                ? 'Currently unavailable'
                : isSubscription
                  ? 'Auto-delivered every 4 weeks'
                  : 'In Stock'}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={isOutOfStock}
            aria-disabled={isOutOfStock}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all ${
              isOutOfStock
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
                : isAddedFeedback
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-amber-400 hover:bg-amber-500 text-slate-950 hover:shadow-md active:scale-95 shadow-xs cursor-pointer'
            }`}
          >
            {isOutOfStock ? (
              <>
                <ShoppingCart className="w-4 h-4 opacity-60" />
                <span>Unavailable</span>
              </>
            ) : isAddedFeedback ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
