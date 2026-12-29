import React from 'react';

export const WellnessPromiseSection: React.FC = () => {
  const seals = [
    { title: 'HOLISTIC QURE', src: '/assets/store/promise_seal_holistic.webp' },
    { title: 'ALKALINE pH QURE', src: '/assets/store/promise_seal_alkaline.webp' },
    { title: 'RESEARCH BASED QURE', src: '/assets/store/promise_seal_research.webp' },
    { title: 'NON-GMO QURE', src: '/assets/store/promise_seal_nongmo.webp' },
    { title: 'NATURAL QURE', src: '/assets/store/promise_seal_natural.webp' },
  ];

  return (
    <section className="bg-[#481c6e] text-white py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center space-y-6 sm:space-y-8">
        
        {/* Title & Subtitle from Screenshot */}
        <div className="space-y-3 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Our Wellness Promise
          </h2>
          <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed max-w-2xl mx-auto font-normal">
            A Commitment to Clean, Science-Backed Wellness. We craft Alkaline Hydration and Functional Nutrition products with natural, holistic ingredients, all formulated for results you can trust.
          </p>
        </div>

        {/* 5 Circular Badge Seals - Matched from Provided Artwork */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-6 pt-4 max-w-4xl mx-auto">
          {seals.map((seal) => (
            <div
              key={seal.title}
              className="flex flex-col items-center justify-center p-2 sm:p-3 group last:col-span-2 sm:last:col-span-1"
            >
              <img
                src={seal.src}
                alt={seal.title}
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain block select-none transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
