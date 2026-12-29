import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingCart, 
  Check, 
  ShieldCheck, 
  Droplets, 
  Sparkles, 
  Truck, 
  Calendar,
  Heart,
  Share2,
  Info
} from 'lucide-react';
import { Product, ProductVariant } from '../types/store';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product, 
    variant: ProductVariant, 
    isSubscription: boolean, 
    quantity: number,
    flavor?: string,
    frequency?: 'Every 2 Weeks' | 'Every Month' | 'Every 6 Weeks' | 'Every 2 Months'
  ) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [selectedFlavor, setSelectedFlavor] = useState<string | undefined>(product.flavors?.[0]);
  const [isSubscription, setIsSubscription] = useState<boolean>(false);
  const [subscriptionFrequency, setSubscriptionFrequency] = useState<'Every 2 Weeks' | 'Every Month' | 'Every 6 Weeks' | 'Every 2 Months'>('Every Month');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  const isOutOfStock = selectedVariant.stockStatus === 'Out of Stock' || selectedVariant.stockStatus === 'Currently unavailable';
  const currentPrice = isSubscription ? selectedVariant.subscribePrice : selectedVariant.price;
  const totalPrice = currentPrice * quantity;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    onAddToCart(
      product,
      selectedVariant,
      isSubscription,
      quantity,
      selectedFlavor,
      isSubscription ? subscriptionFrequency : undefined
    );
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200/90 flex flex-col md:flex-row relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-slate-800 bg-white/80 hover:bg-slate-100 rounded-full transition-colors shadow-xs"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 p-4 sm:p-6 bg-slate-50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200">
          <div className="space-y-4">
            {/* Main Featured Image */}
            <div className="relative pt-[82%] sm:pt-[90%] rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-6 flex items-center justify-center overflow-hidden">
              <img
                src={product.galleryImages[activeImageIndex] || product.featuredImage}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="absolute inset-4 m-auto max-h-[85%] max-w-[85%] object-contain transition-all duration-300"
              />
              {product.phLevel && (
                <span className="absolute top-3 left-3 bg-sky-500 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 fill-white" />
                  <span>{product.phLevel}</span>
                </span>
              )}
            </div>

            {/* Thumbnail Row */}
            {product.galleryImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
                {product.galleryImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-2 p-1.5 shrink-0 bg-white transition-all cursor-pointer ${
                      activeImageIndex === i
                        ? 'border-sky-500 ring-2 ring-sky-200 shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <img src={img} alt="" referrerPolicy="no-referrer" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Certifications info */}
          <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-500 space-y-1.5">
            <div className="flex items-center gap-2 text-slate-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Amazon Authenticated QURE Wellness Inventory</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Fulfilled by Amazon • Eligible for Prime Delivery</span>
            </div>
            <div className="text-[11px] text-slate-400">
              ASIN: <span className="tabular-nums font-medium text-slate-600">{product.asin}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Product Details & Add to Cart */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Badge & Category */}
            <div className="flex items-center gap-2">
              {product.badge && (
                <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 uppercase tracking-wide">
                  {product.badge}
                </span>
              )}
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                {product.category === 'hydration' ? 'Alkaline Water' : 'Functional Nutrition'}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug font-heading">
              {product.title}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'}`}
                  />
                ))}
              </div>
              <span className="font-bold text-slate-900">{product.rating.toFixed(1)}</span>
              <span className="text-slate-400">•</span>
              <span className="text-sky-700 font-medium">
                {product.reviewCount.toLocaleString()} verified customer ratings
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Highlights bullet points */}
            <div className="p-3 bg-sky-50/70 border border-sky-100 rounded-2xl space-y-1.5">
              <div className="text-xs font-bold text-sky-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>Key Product Highlights</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-1 pl-4 list-disc">
                {product.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </div>

            {/* Flavor Selector if applicable */}
            {product.flavors && product.flavors.length > 0 && (
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1.5">
                  Flavor: <span className="text-sky-700 font-normal">{selectedFlavor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((f) => (
                    <button
                      key={f}
                      onClick={() => setSelectedFlavor(f)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                        selectedFlavor === f
                          ? 'bg-sky-50 border-sky-500 text-sky-900 font-semibold ring-1 ring-sky-300'
                          : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size / Variant Selector */}
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1.5">
                Packaging Size:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      selectedVariant.id === v.id
                        ? 'border-sky-500 bg-sky-50/60 ring-2 ring-sky-200'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{v.name}</div>
                    <div className="text-xs text-slate-500 flex items-center justify-between mt-0.5">
                      <span>${v.price.toFixed(2)}</span>
                      <span className={`font-medium text-[10px] ${v.stockStatus === 'Out of Stock' ? 'text-[#c45500]' : 'text-emerald-700'}`}>
                        {v.stockStatus}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Mode Toggle: One-time vs Subscribe & Save */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
              <label className={`p-3 flex items-center justify-between cursor-pointer transition-colors ${!isSubscription ? 'bg-amber-50/50' : 'hover:bg-slate-50'}`}>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="modal-purchase-mode"
                    checked={!isSubscription}
                    onChange={() => setIsSubscription(false)}
                    className="text-amber-500 focus:ring-amber-400"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900">One-time purchase</div>
                    <div className="text-[11px] text-slate-500">Standard Amazon delivery</div>
                  </div>
                </div>
                <div className="text-sm font-extrabold text-slate-900">
                  ${selectedVariant.price.toFixed(2)}
                </div>
              </label>

              <label className={`p-3 flex items-start justify-between cursor-pointer transition-colors ${isSubscription ? 'bg-sky-50/60' : 'hover:bg-slate-50'}`}>
                <div className="flex items-start gap-2">
                  <input
                    type="radio"
                    name="modal-purchase-mode"
                    checked={isSubscription}
                    onChange={() => setIsSubscription(true)}
                    className="mt-0.5 text-sky-600 focus:ring-sky-500"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-sky-950">Subscribe & Save</span>
                      <span className="bg-emerald-600 text-white font-extrabold text-[10px] px-1.5 py-0.2 rounded">
                        SAVE 15%
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Cancel, skip, or modify anytime
                    </div>

                    {isSubscription && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs">
                        <Calendar className="w-3.5 h-3.5 text-sky-700" />
                        <span className="text-slate-600 text-[11px]">Deliver:</span>
                        <select
                          value={subscriptionFrequency}
                          onChange={(e) => setSubscriptionFrequency(e.target.value as any)}
                          className="bg-white border border-slate-200 rounded-md px-2 py-0.5 text-xs text-slate-800 font-medium"
                        >
                          <option value="Every 2 Weeks">Every 2 Weeks</option>
                          <option value="Every Month">Every Month (Recommended)</option>
                          <option value="Every 6 Weeks">Every 6 Weeks</option>
                          <option value="Every 2 Months">Every 2 Months</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-extrabold text-emerald-700">
                    ${selectedVariant.subscribePrice.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-400 line-through">
                    ${selectedVariant.price.toFixed(2)}
                  </div>
                </div>
              </label>
            </div>

            {/* Nutrition Facts Table Accordion / Preview */}
            {product.nutritionFacts.length > 0 && (
              <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/60 text-xs">
                <div className="font-bold text-slate-900 mb-2 flex items-center justify-between">
                  <span>Nutritional & Mineral Profile</span>
                  <span className="text-[11px] text-slate-500 font-normal">Pure Electrolytes</span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {product.nutritionFacts.map((fact, idx) => (
                    <div key={idx} className="flex justify-between border-b border-slate-200/60 py-0.5 text-[11px]">
                      <span className="text-slate-600">{fact.nutrient}:</span>
                      <span className="font-semibold text-slate-900">
                        {fact.amount} {fact.dailyValue ? `(${fact.dailyValue})` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Actions: Quantity + Add to Cart */}
          <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
            <div className={`flex items-center border border-slate-300 rounded-xl bg-white shadow-2xs ${isOutOfStock ? 'opacity-50' : ''}`}>
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l-xl font-bold transition-colors disabled:cursor-not-allowed"
                disabled={isOutOfStock || quantity <= 1}
              >
                -
              </button>
              <span className="px-3 py-2 text-xs font-bold text-slate-900 min-w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r-xl font-bold transition-colors disabled:cursor-not-allowed"
                disabled={isOutOfStock}
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              aria-disabled={isOutOfStock}
              className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                isOutOfStock
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
                  : addedSuccess
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-amber-400 hover:bg-amber-500 text-slate-950 active:scale-98 shadow-md cursor-pointer'
              }`}
            >
              {isOutOfStock ? (
                <>
                  <ShoppingCart className="w-4 h-4 opacity-60" />
                  <span>Currently Unavailable</span>
                </>
              ) : addedSuccess ? (
                <>
                  <Check className="w-5 h-5 stroke-[3]" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4" />
                  <span>
                    Add to Cart • ${totalPrice.toFixed(2)}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
