import React, { useState } from 'react';
import { 
  X, 
  CheckCircle, 
  Truck, 
  CreditCard, 
  MapPin, 
  ShieldCheck, 
  ArrowRight,
  PackageCheck,
  Sparkles
} from 'lucide-react';
import { CartItem } from '../types/store';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  discountAmount: number;
  promoCode: string;
  onOrderCompleted: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  discountAmount,
  promoCode,
  onOrderCompleted
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderNumber] = useState(() => `114-${Math.floor(1000000 + Math.random() * 9000000)}-${Math.floor(1000000 + Math.random() * 9000000)}`);
  
  if (!isOpen) return null;

  const rawSubtotal = items.reduce((acc, item) => {
    const unitPrice = item.isSubscription ? item.selectedVariant.subscribePrice : item.selectedVariant.price;
    return acc + unitPrice * item.quantity;
  }, 0);

  const finalSubtotal = Math.max(0, rawSubtotal - discountAmount);
  const shippingCost = 0; // Prime free shipping
  const estimatedTax = finalSubtotal * 0.0825;
  const grandTotal = finalSubtotal + shippingCost + estimatedTax;

  const hasOutOfStockItem =
    items.length === 0 ||
    items.some((i) => i.selectedVariant.stockStatus === 'Out of Stock' || i.selectedVariant.stockStatus === 'Currently unavailable');

  const handlePlaceOrder = () => {
    if (hasOutOfStockItem) return;
    setIsSubmitted(true);
  };

  const handleDone = () => {
    onOrderCompleted();
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {!isSubmitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-xl font-heading">
                  Amazon 1-Click Checkout
                </span>
                <span className="bg-sky-500 text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                  PRIME
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Address & Payment Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {/* Shipping Address */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                  <MapPin className="w-4 h-4 text-sky-600" />
                  <span>Shipping Address (Prime Home)</span>
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  <p className="font-semibold text-slate-900">John Mark Balverde</p>
                  <p>742 Evergreen Terrace, Suite 400</p>
                  <p>Seattle, WA 98101</p>
                  <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                    Verified Amazon Address
                  </span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-1">
                  <CreditCard className="w-4 h-4 text-amber-600" />
                  <span>Payment Method</span>
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  <p className="font-semibold text-slate-900">Amazon Prime Rewards Visa Card</p>
                  <p>Ending in <span className="tabular-nums font-bold">4921</span></p>
                  <p className="text-[11px] text-slate-500">Earn 5% Back on QURE Wellness items</p>
                  <span className="text-[10px] text-sky-700 font-bold bg-sky-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                    $4.25 Cash Back applied
                  </span>
                </div>
              </div>
            </div>

            {/* Delivery Timeline Guarantee */}
            <div className="p-3.5 bg-emerald-50/80 border border-emerald-200 rounded-2xl mb-6 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-emerald-950">
                <Truck className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <div className="font-extrabold text-emerald-900">Guaranteed Tomorrow by 8 PM</div>
                  <div className="text-emerald-700 text-[11px]">Free Two-Day Shipping with Amazon Prime</div>
                </div>
              </div>
              <span className="font-bold text-emerald-800 bg-emerald-100 px-2 py-1 rounded-lg text-[11px]">
                FREE Prime
              </span>
            </div>

            {/* Items Summary list */}
            <div className="max-h-36 overflow-y-auto mb-6 divide-y divide-slate-100 pr-1 text-xs">
              {items.map((it) => (
                <div key={it.id} className="py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <img src={it.product.featuredImage} alt="" referrerPolicy="no-referrer" className="w-8 h-8 object-contain shrink-0 rounded" />
                    <div className="truncate">
                      <span className="font-semibold text-slate-900">{it.product.title}</span>
                      <span className="text-slate-500 ml-1">x{it.quantity} ({it.selectedVariant.name})</span>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900 shrink-0 ml-2">
                    ${((it.isSubscription ? it.selectedVariant.subscribePrice : it.selectedVariant.price) * it.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Order Summary Table */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1.5 mb-6 text-slate-600">
              <div className="flex justify-between">
                <span>Items:</span>
                <span className="font-medium text-slate-900">${rawSubtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Promotion Discount ({promoCode}):</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping & handling:</span>
                <span className="text-emerald-700 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span>Estimated tax:</span>
                <span>${estimatedTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Order Total:</span>
                <span className="text-slate-950">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <div className="space-y-3">
              <button
                type="button"
                disabled={hasOutOfStockItem}
                aria-disabled={hasOutOfStockItem}
                onClick={handlePlaceOrder}
                className={`w-full py-3.5 px-6 font-extrabold text-sm sm:text-base rounded-2xl transition-all flex items-center justify-center gap-2 ${
                  hasOutOfStockItem
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
                    : 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-lg active:scale-98 cursor-pointer'
                }`}
              >
                <span>{hasOutOfStockItem ? 'Order Unavailable (Out of Stock)' : `Place Your Order • $${grandTotal.toFixed(2)}`}</span>
                {!hasOutOfStockItem && <ArrowRight className="w-5 h-5" />}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Protected by Amazon's Safe Shopping Guarantee</span>
              </div>
            </div>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <PackageCheck className="w-10 h-10" />
            </div>

            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                Order Confirmed
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Thank You, Your QURE Order is Placed!
              </h2>
              <p className="text-xs text-slate-500">
                An official confirmation has been sent to your Amazon email.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 max-w-md mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Order Number:</span>
                <span className="tabular-nums font-bold text-slate-900">{orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Delivery:</span>
                <span className="font-bold text-emerald-700">Tomorrow by 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Carrier:</span>
                <span className="font-medium text-slate-800">Amazon Logistics (TBA)</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1.5">
                <span className="text-slate-500">Total Charged:</span>
                <span className="font-extrabold text-slate-900">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleDone}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition-all shadow-md"
              >
                Continue Exploring QURE Store
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
