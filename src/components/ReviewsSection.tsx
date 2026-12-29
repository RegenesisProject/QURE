import React, { useState } from 'react';
import { 
  Star, 
  CheckCircle, 
  ThumbsUp, 
  MessageSquare, 
  Search, 
  Sparkles, 
  Plus, 
  Check, 
  X 
} from 'lucide-react';
import { REVIEWS_DATA, STORE_INFO } from '../data/products';
import { Review } from '../types/store';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS_DATA);
  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | null>(null);
  const [activeKeyword, setActiveKeyword] = useState<string>('All');
  const [helpfulVoted, setHelpfulVoted] = useState<Record<string, boolean>>({});
  
  // Write Review Modal State
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const keywords = ['All', 'Smooth Taste', 'Acid Reflux Relief', 'Morning Routine', 'Running & Gym', 'Deep Sleep', 'Focus'];

  const filteredReviews = reviews.filter((rev) => {
    if (selectedRatingFilter && rev.rating !== selectedRatingFilter) {
      return false;
    }
    if (activeKeyword !== 'All') {
      const matchKey = activeKeyword.toLowerCase();
      const text = `${rev.title} ${rev.content} ${rev.productTitle}`.toLowerCase();
      if (!text.includes(matchKey.split(' ')[0])) {
        return false;
      }
    }
    return true;
  });

  const handleHelpfulVote = (reviewId: string) => {
    if (helpfulVoted[reviewId]) return;
    setHelpfulVoted({ ...helpfulVoted, [reviewId]: true });
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newTitle || !newContent) return;

    const created: Review = {
      id: `rev-${Date.now()}`,
      author: `${newAuthor}, Verified Prime Customer`,
      verified: true,
      rating: newRating,
      date: 'Just now',
      title: newTitle,
      content: newContent,
      productTitle: 'QURE Alkaline Water 10.0 pH – 1 Liter',
      helpfulCount: 1,
      variantPurchased: 'Size: 12-Pack (Case)',
      avatarSeed: newAuthor
    };

    setReviews([created, ...reviews]);
    setSubmittedSuccess(true);
    setTimeout(() => {
      setSubmittedSuccess(false);
      setIsWriteModalOpen(false);
      setNewAuthor('');
      setNewTitle('');
      setNewContent('');
      setNewRating(5);
    }, 1200);
  };

  return (
    <div className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Verified Amazon Customer Reviews</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
              Real Experiences with QURE Wellness
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Read how thousands of athletes, nutritionists, and households feel the pH 10 difference.
            </p>
          </div>

          <button
            onClick={() => setIsWriteModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm rounded-xl border border-slate-300 shadow-2xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4 text-slate-600" />
            <span>Write a Customer Review</span>
          </button>
        </div>

        {/* Rating Breakdown Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left score */}
          <div className="md:col-span-4 text-center md:text-left space-y-2 border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-6">
            <div className="flex items-baseline justify-center md:justify-start gap-2">
              <span className="text-4xl sm:text-5xl font-black text-slate-900 font-heading">
                {STORE_INFO.averageRating.toFixed(1)}
              </span>
              <span className="text-slate-400 text-lg font-medium">/ 5.0</span>
            </div>
            
            <div className="flex items-center justify-center md:justify-start text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-xs text-slate-500">
              Based on <span className="font-bold text-slate-800">{STORE_INFO.totalReviews.toLocaleString()}</span> global customer ratings on Amazon
            </p>
          </div>

          {/* Center: Rating bars */}
          <div className="md:col-span-5 space-y-2 text-xs">
            {[
              { star: 5, pct: 79 },
              { star: 4, pct: 13 },
              { star: 3, pct: 4 },
              { star: 2, pct: 2 },
              { star: 1, pct: 2 },
            ].map(({ star, pct }) => (
              <button
                key={star}
                onClick={() => setSelectedRatingFilter(selectedRatingFilter === star ? null : star)}
                className="w-full flex items-center gap-2 text-slate-600 hover:text-slate-900 group"
              >
                <span className="w-12 font-semibold text-right group-hover:underline">
                  {star} star
                </span>
                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-400 group-hover:bg-amber-500 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-9 text-slate-400 tabular-nums text-[11px] text-right">
                  {pct}%
                </span>
              </button>
            ))}
          </div>

          {/* Right: Key Customer Sentiments */}
          <div className="md:col-span-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
            <div className="font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>Customer Sentiment</span>
            </div>
            <ul className="text-slate-600 space-y-1.5 text-[11px]">
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>94% praise silky smooth mouthfeel</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>88% report acid reflux relief</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Zero bitter or metallic aftertaste</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar py-1 text-xs">
          <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider shrink-0 mr-1">
            Topics:
          </span>
          {keywords.map((kw) => (
            <button
              key={kw}
              onClick={() => setActiveKeyword(kw)}
              className={`px-3 py-1.5 rounded-xl font-medium shrink-0 transition-colors ${
                activeKeyword === kw
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {kw}
            </button>
          ))}
          {selectedRatingFilter && (
            <button
              onClick={() => setSelectedRatingFilter(null)}
              className="ml-auto text-xs text-sky-700 hover:underline flex items-center gap-1 shrink-0 font-medium"
            >
              <span>Showing only {selectedRatingFilter}-star</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredReviews.map((rev) => {
            const hasVoted = helpfulVoted[rev.id];
            return (
              <div 
                key={rev.id} 
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs hover:border-slate-300 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  
                  {/* Top: Author & Verified Badge */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-2xs">
                        {rev.author[0]}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{rev.author}</div>
                        <div className="flex items-center gap-1 text-[11px] text-amber-700 font-medium">
                          <CheckCircle className="w-3 h-3 text-amber-600" />
                          <span>Verified Purchase</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-slate-400 text-[11px]">{rev.date}</span>
                  </div>

                  {/* Stars & Title */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'}`} 
                        />
                      ))}
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm leading-snug">
                      {rev.title}
                    </h4>
                  </div>

                  {/* Variant line */}
                  <div className="text-[11px] text-slate-400 tabular-nums font-medium">
                    {rev.variantPurchased}
                  </div>

                  {/* Content */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    "{rev.content}"
                  </p>
                </div>

                {/* Helpful Button & Count */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    <strong className="text-slate-800">{rev.helpfulCount}</strong> people found this helpful
                  </span>

                  <button
                    onClick={() => handleHelpfulVote(rev.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border font-medium transition-all ${
                      hasVoted
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'fill-emerald-600 text-emerald-600' : ''}`} />
                    <span>{hasVoted ? 'Helpful' : 'Helpful'}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Write a Review Modal */}
      {isWriteModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-lg font-heading">
                Write a Customer Review
              </h3>
              <button
                onClick={() => setIsWriteModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!submittedSuccess ? (
              <form onSubmit={handleCreateReview} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Overall Rating
                  </label>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-6 h-6 ${star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-200 fill-slate-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Your Name or Screen Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex M."
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Review Headline / Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="What's most important to know?"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Written Review
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="What did you like or dislike? How was the taste, hydration, or recovery?"
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-sky-500"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsWriteModalOpen(false)}
                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-xl shadow-xs transition-transform active:scale-95"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8 space-y-2">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-slate-900 text-base">Review Submitted!</h4>
                <p className="text-slate-500 text-xs">
                  Thank you for helping other Amazon customers discover pure hydration.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
