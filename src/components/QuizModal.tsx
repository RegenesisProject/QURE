import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Droplets, 
  Brain, 
  Moon, 
  Zap, 
  Award, 
  Flame, 
  Laptop, 
  Compass, 
  Heart,
  ShoppingCart
} from 'lucide-react';
import { QUIZ_QUESTIONS, PRODUCTS } from '../data/products';
import { Product, ProductVariant } from '../types/store';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, isSubscription: boolean) => void;
  onQuickView: (product: Product) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  onQuickView
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (optionId: string, targetProduct?: string) => {
    const newAnswers: Record<string, string> = { ...answers, [currentQ.id]: optionId };
    if (targetProduct) {
      newAnswers['recommendedProduct'] = targetProduct;
    }
    setAnswers(newAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsCompleted(false);
  };

  // Determine recommended product
  const recommendedProductId = answers['recommendedProduct'] || 'qure-water-1l';
  const matchedProduct = PRODUCTS.find((p) => p.id === recommendedProductId) || PRODUCTS[0];
  const isMatchedOutOfStock =
    matchedProduct.variants[0]?.stockStatus === 'Out of Stock' ||
    matchedProduct.variants[0]?.stockStatus === 'Currently unavailable';

  const handleAddRecommendation = () => {
    if (isMatchedOutOfStock) return;
    onAddToCart(matchedProduct, matchedProduct.variants[0], true);
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-8 max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div className="space-y-6">
            
            {/* Step Counter & Progress bar */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold mb-2">
                <span className="flex items-center gap-1.5 text-sky-700">
                  <Sparkles className="w-4 h-4 text-sky-600" />
                  QURE Routine & Hydration Matcher
                </span>
                <span>Step {currentStep + 1} of {QUIZ_QUESTIONS.length}</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-sky-500 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-heading">
                {currentQ.question}
              </h3>
              <p className="text-xs text-slate-500">
                Choose the option that most closely reflects your wellness intention:
              </p>
            </div>

            {/* Options list */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt: any) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id, opt.targetProduct)}
                  className="w-full p-3.5 sm:p-4 rounded-2xl border border-slate-200 hover:border-sky-500 hover:bg-sky-50/50 text-left transition-all duration-200 flex items-center justify-between group active:scale-98"
                >
                  <span className="font-semibold text-xs sm:text-sm text-slate-800 group-hover:text-sky-950">
                    {opt.label}
                  </span>
                  <div className="w-6 h-6 rounded-full border border-slate-300 group-hover:border-sky-500 flex items-center justify-center shrink-0 ml-3">
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              ))}
            </div>

            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-xs font-semibold text-slate-400 hover:text-slate-700"
              >
                ← Back to previous question
              </button>
            )}
          </div>
        ) : (
          /* Recommendation Result */
          <div className="space-y-6 text-center animate-in zoom-in-95 duration-200">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                Your Ideal Hydration Match Found
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-heading mt-2">
                We Recommend: {matchedProduct.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Based on your daily routine and wellness goals, this formulation delivers maximum cellular bioavailability.
              </p>
            </div>

            {/* Recommended Product Preview Card */}
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 text-left flex flex-col sm:flex-row items-center gap-4">
              <img
                src={matchedProduct.featuredImage}
                alt={matchedProduct.title}
                referrerPolicy="no-referrer"
                className="w-24 h-24 object-contain rounded-xl bg-white p-2 border border-slate-200 shrink-0"
              />
              <div className="flex-1 space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1 text-[11px] text-amber-500 font-bold">
                  <span>★ {matchedProduct.rating.toFixed(1)}</span>
                  <span className="text-slate-400">({matchedProduct.reviewCount} ratings)</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">
                  {matchedProduct.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2">
                  {matchedProduct.description}
                </p>
                <div className="pt-1 flex items-baseline justify-center sm:justify-start gap-2">
                  <span className="text-base font-extrabold text-slate-900">
                    ${matchedProduct.variants[0].subscribePrice.toFixed(2)}
                  </span>
                  <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.2 rounded">
                    15% OFF Subscribe & Save
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleAddRecommendation}
                disabled={isMatchedOutOfStock}
                aria-disabled={isMatchedOutOfStock}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  isMatchedOutOfStock
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
                    : addedFeedback
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-amber-400 hover:bg-amber-500 text-slate-950 active:scale-98 shadow-md cursor-pointer'
                }`}
              >
                {isMatchedOutOfStock ? (
                  <>
                    <ShoppingCart className="w-4 h-4 opacity-60" />
                    <span>Currently Unavailable (Out of Stock)</span>
                  </>
                ) : addedFeedback ? (
                  <>
                    <Check className="w-5 h-5 stroke-[3]" />
                    <span>Added Matched Pack to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add Recommendation with 15% Off</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-between text-xs pt-1 px-1">
                <button
                  onClick={() => {
                    onClose();
                    onQuickView(matchedProduct);
                  }}
                  className="text-sky-700 hover:underline font-semibold"
                >
                  View Full Product Details & Facts
                </button>

                <button
                  onClick={resetQuiz}
                  className="text-slate-400 hover:text-slate-700"
                >
                  Retake Quiz
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
