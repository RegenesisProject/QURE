import React from 'react';

const CLOUDINARY_EMBED_URL = 'https://player.cloudinary.com/embed/?cloud_name=jvuym292&public_id=QURE_Testimonials_1080p';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10 text-center">
        
        {/* testimonials overline from screenshot */}
        <div>
          <span className="text-xl sm:text-2xl font-extrabold text-[#481c6e] font-heading lowercase tracking-wider">
            testimonials
          </span>
        </div>

        {/* Cloudinary Video Embed Card */}
        <div className="max-w-3xl mx-auto w-full">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-black">
            <iframe
              src={CLOUDINARY_EMBED_URL}
              title="QURE Testimonials Video"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        </div>

        {/* Headline Section from Screenshot */}
        <div className="max-w-3xl mx-auto space-y-2 pt-2">
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#481c6e] font-heading leading-snug">
            The Premium High pH Alkaline Water For Your Active and Balanced Lifestyle
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-medium">
            Stay Healthy. Stay Hydrated. Always #QUREyourThirst!
          </p>
        </div>

      </div>
    </section>
  );
};
