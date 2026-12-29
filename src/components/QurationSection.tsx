import React, { useState } from 'react';
import { STORE_INFO } from '../data/products';
import { Filter, Droplets, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export const QurationSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    { name: 'PURIFYING', desc: '9-Stage filtration eliminates chlorine, VOCs, fluoride, and 99.9% of total dissolved solids.' },
    { name: 'MINERALIZING', desc: 'Natural infusion of ionic Potassium Bicarbonate, Magnesium Sulfate, and Calcium Chloride.' },
    { name: 'POLISHING', desc: 'Sub-micron micro-filtration ensures an ultra-crisp, crystal clear clarity.' },
    { name: 'QURING', desc: 'Proprietary ionic balance creates an enduring 10.0 pH that stays stable for over 2 years.' },
    { name: 'PRISTINE PURIFIED', desc: 'Silky smooth taste bottled in 100% recyclable, BPA-free eco rPET containers.' }
  ];

  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* The Infographic Image from Screenshot */}
        <div className="relative w-full flex items-center justify-center">
          <img
            src={STORE_INFO.qurationInfographicImg}
            alt="QURATION - The Unique Proprietary Alkalizing Process Infographic"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-contain block drop-shadow-xl select-none transition-transform duration-500 ease-out hover:scale-[1.01] cursor-pointer"
          />
        </div>

        {/* Interactive Step Explorer */}
        <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#481c6e] uppercase tracking-wider">
              Explore the 5 Core Phases
            </span>
            <span className="text-xs text-slate-400 tabular-nums">
              Step {activeStep + 1} of {steps.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {steps.map((st, i) => (
              <button
                key={st.name}
                onClick={() => setActiveStep(i)}
                className={`p-2.5 min-h-[40px] rounded-xl border text-center transition-all last:col-span-2 sm:last:col-span-1 cursor-pointer ${
                  activeStep === i
                    ? 'bg-[#481c6e] text-white border-[#481c6e] shadow-sm font-bold'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 font-semibold'
                }`}
              >
                <div className="text-[11px] uppercase tracking-wider">{st.name}</div>
              </button>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-center max-w-xl mx-auto">
            {steps[activeStep].desc}
          </p>
        </div>

      </div>
    </section>
  );
};
