import React from 'react';
import { STORE_INFO } from '../data/products';
import { Zap, Brain, Sparkles, Moon } from 'lucide-react';

interface NutritionPillarsSectionProps {
  onSelectPillar: (pillar: string) => void;
}

export const NutritionPillarsSection: React.FC<NutritionPillarsSectionProps> = ({ onSelectPillar }) => {
  const pillars = [
    {
      id: 'endurance',
      icon: <Zap className="w-5 h-5 text-[#582c84]" />,
      title: 'Boosting Energy',
      desc: 'Optimize your body to perform and recover more efficiently with ingredients like B vitamins and adaptogens'
    },
    {
      id: 'mental_boost',
      icon: <Brain className="w-5 h-5 text-[#582c84]" />,
      title: 'Improving Cognitive Function',
      desc: "Formulated with Lion's Mane mushroom and other brain-supporting nutrients to boost your focus, memory, and cognitive function"
    },
    {
      id: 'skin_glow',
      icon: <Sparkles className="w-5 h-5 text-[#582c84]" />,
      title: 'Youthful Glowing Skin',
      desc: 'Achieve a radiant complexion from the inside out with balanced bio-active blend'
    },
    {
      id: 'deep_sleep',
      icon: <Moon className="w-5 h-5 text-[#582c84]" />,
      title: 'Deeper Restoration Sleep',
      desc: 'Optimize your body to perform and recover more efficiently with adaptogenic herb formulation'
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-slate-50/60 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          
          {/* Left Column: 4 Feature Items matching screenshot */}
          <div className="space-y-6 sm:space-y-7">
            {pillars.map((p) => (
              <div 
                key={p.title}
                onClick={() => onSelectPillar(p.id)}
                className="flex items-start gap-3.5 sm:gap-4 group cursor-pointer p-3 rounded-2xl hover:bg-white transition-colors border border-transparent hover:border-slate-200/80"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100/70 border border-purple-200/60 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                  {p.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base group-hover:text-[#481c6e] transition-colors font-heading">
                    {p.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: 4 Powder Packets Stack Image from Screenshot */}
          <div className="flex justify-center items-center">
            <div className="relative max-w-lg w-full flex items-center justify-center p-2 overflow-hidden">
              <img
                src={STORE_INFO.nutritionPowdersStackImg}
                alt="QURE Functional Nutrition Powder Blends"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[420px] sm:max-h-[540px] object-contain block drop-shadow-xl select-none transition-transform duration-500 ease-out hover:scale-105 cursor-pointer"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
