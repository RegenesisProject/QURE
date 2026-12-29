import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Tag, 
  Check, 
  Sparkles,
  Lock
} from 'lucide-react';
import { CartItem } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onProceedToCheckout: (discountAmount: number, promoCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; percent: number } | null>(null);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const hasOutOfStockItem = items.some(
    (i) => i.selectedVariant.stockStatus === 'Out of Stock' || i.selectedVariant.stockStatus === 'Currently unavailable'
  );

  // Calculate Subtotal
  const rawSubtotal = items.reduce((acc, item) => {
    const unitPrice = item.isSubscription ? item.selectedVariant.subscribePrice : item.selectedVariant.price;
    return acc + unitPrice * item.quantity;
  }, 0);

  // Free shipping threshold: $50
  const freeShippingThreshold = 50.0;
  const distanceToFreeShipping = Math.max(0, freeShippingThreshold - rawSubtotal);
  const shippingProgress = Math.min(100, (rawSubtotal / freeShippingThreshold) * 100);

  // Apply promo
  const promoDiscount = appliedPromo ? (rawSubtotal * appliedPromo.percent) / 100 : 0;
  const finalSubtotal = Math.max(0, rawSubtotal - promoDiscount);
  const shippingCost = distanceToFreeShipping === 0 || rawSubtotal === 0 ? 0 : 5.99;
  const estimatedTax = finalSubtotal * 0.0825; // standard 8.25%
  const grandTotal = finalSubtotal + shippingCost + estimatedTax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'WELLNESS15' || code === 'QURE15') {
      setAppliedPromo({ code, percent: 15 });
      setPromoInput('');
    } else if (code === 'PRIME20') {
      setAppliedPromo({ code, percent: 20 });
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try "WELLNESS15" for 15% off.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-400 text-slate-950 rounded-xl">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base sm:text-lg">Shopping Cart</h2>
              <span className="text-xs text-slate-500">
                {items.reduce((acc, i) => acc + i.quantity, 0)} items in your cart
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-5 py-3 bg-sky-50/80 border-b border-sky-100 text-xs">
          <div className="flex items-center justify-between text-sky-950 font-medium mb-1.5">
            <span className="flex items-center gap-1.5 font-bold">
              <Truck className="w-4 h-4 text-sky-600" />
              {distanceToFreeShipping === 0 ? (
                <span className="text-emerald-700 font-extrabold">You unlocked FREE Prime Delivery!</span>
              ) : (
                <span>Add ${distanceToFreeShipping.toFixed(2)} more for FREE Delivery</span>
              )}
            </span>
            <span className="tabular-nums font-semibold text-[11px] text-sky-700">{Math.round(shippingProgress)}%</span>
          </div>
          <div className="w-full h-2 bg-sky-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-slate-100">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 text-base">Your Amazon Cart is Empty</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Discover smooth 10.0 pH alkaline water and targeted functional nutrition powders.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
              >
                Browse Store Products
              </button>
            </div>
          ) : (
            items.map((item) => {
              const unitPrice = item.isSubscription 
                ? item.selectedVariant.subscribePrice 
                : item.selectedVariant.price;
              const itemTotal = unitPrice * item.quantity;

              return (
                <div key={item.id} className="py-3.5 flex gap-3 sm:gap-4 items-start">
                  {/* Thumbnail */}
                  <img
                    src={item.product.featuredImage}
                    alt={item.product.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-xl bg-slate-50 p-2 border border-slate-200/80 shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-1">
                        {item.product.title}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                        title="Remove from cart"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {item.selectedVariant.name}
                      {item.selectedFlavor && ` • ${item.selectedFlavor}`}
                    </div>

                    {item.selectedVariant.stockStatus === 'Out of Stock' && (
                      <div className="mt-1 text-[11px] font-semibold text-[#c45500]">
                        Currently unavailable — remove item to proceed
                      </div>
                    )}

                    {item.isSubscription && (
                      <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        <Sparkles className="w-3 h-3 text-emerald-600" />
                        <span>Subscribed ({item.subscriptionFrequency || 'Monthly'}) • 15% OFF</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2.5">
                      {/* Quantity Controller */}
                      <div className="flex items-center border border-slate-200 rounded-lg bg-white shadow-2xs">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l-lg font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-bold text-slate-900 min-w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r-lg font-bold text-xs"
                        >
                          +
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <span className="font-bold text-slate-900 text-sm">
                          ${itemTotal.toFixed(2)}
                        </span>
                        {item.quantity > 1 && (
                          <div className="text-[10px] text-slate-400">
                            (${unitPrice.toFixed(2)} ea)
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Checkout & Summary Footer */}
        {items.length > 0 && (
          <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-3">
            
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Promo code (try WELLNESS15)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500 font-medium"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl transition-colors"
              >
                Apply
              </button>
            </form>

            {promoError && (
              <p className="text-[11px] text-rose-500 font-medium">{promoError}</p>
            )}

            {appliedPromo && (
              <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                <span className="font-bold">Code "{appliedPromo.code}" Applied (-{appliedPromo.percent}%)</span>
                <button
                  onClick={() => setAppliedPromo(null)}
                  className="text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs border-t border-slate-200/80 pt-2 text-slate-600">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-slate-900">${rawSubtotal.toFixed(2)}</span>
              </div>

              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo Discount:</span>
                  <span>-${promoDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping & Handling:</span>
                <span className={shippingCost === 0 ? 'text-emerald-700 font-bold' : 'text-slate-900'}>
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Estimated Sales Tax:</span>
                <span>${estimatedTax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm sm:text-base font-extrabold text-slate-900 pt-1.5 border-t border-slate-200">
                <span>Order Total:</span>
                <span className="text-slate-950">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Proceed to Checkout Button */}
            <button
              type="button"
              disabled={hasOutOfStockItem}
              aria-disabled={hasOutOfStockItem}
              onClick={() => {
                if (hasOutOfStockItem) return;
                onProceedToCheckout(promoDiscount, appliedPromo?.code || '');
              }}
              className={`w-full py-3.5 px-4 font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 transition-all ${
                hasOutOfStockItem
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
                  : 'bg-amber-400 hover:bg-amber-500 active:scale-98 text-slate-950 shadow-md cursor-pointer'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>{hasOutOfStockItem ? 'Unavailable Item in Cart' : 'Proceed to Amazon Checkout'}</span>
              {!hasOutOfStockItem && <ArrowRight className="w-4 h-4" />}
            </button>

            {/* Trust badge */}
            <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Amazon A-to-z Guarantee
              </span>
              <span>•</span>
              <span>256-Bit SSL Encrypted</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
