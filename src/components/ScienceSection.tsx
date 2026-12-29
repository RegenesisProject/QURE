import React, { useState } from 'react';
import { 
  Droplets, 
  ShieldCheck, 
  Filter, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  Info,
  Layers,
  Activity
} from 'lucide-react';
import { PH_COMPARISON_DATA, BRAND_VALUES } from '../data/products';

interface ScienceSectionProps {
  onShopWater: () => void;
}

export const ScienceSection: React.FC<ScienceSectionProps> = ({ onShopWater }) => {
  const [selectedPhIndex, setSelectedPhIndex] = useState<number>(5); // default QURE pH 10.0

  const activePhItem = PH_COMPARISON_DATA[selectedPhIndex];

  return (
    <div className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider">
            <Droplets className="w-3.5 h-3.5 text-sky-600 fill-sky-600" />
            <span>The Cellular Science</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
            Why Stable 10.0 pH Ionic Water Matters
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            The human body maintains blood pH within a tight window of 7.35 to 7.45. Diets high in processed sugars, espresso, exercise stress, and environmental contaminants continuously push acidity. QURE restores cellular equilibrium through natural ionic trace minerals.
          </p>
        </div>

        {/* Interactive pH Scale Visualizer */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold text-sky-700 uppercase tracking-wider block mb-1">
                Interactive Comparison
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                The Liquid pH Spectrum & Acidity
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Tap each level below to inspect its acidity and physiological effect:
              </p>
            </div>

            {/* Current Active pH Badge */}
            <div 
              className="px-5 py-3 rounded-2xl text-white shadow-md flex items-center gap-3 transition-colors duration-300 shrink-0"
              style={{ backgroundColor: activePhItem.color }}
            >
              <div className="text-3xl sm:text-4xl font-black font-heading leading-none">
                {activePhItem.ph.toFixed(1)}
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider opacity-90">pH Level</div>
                <div className="text-sm font-bold">{activePhItem.name}</div>
              </div>
            </div>
          </div>

          {/* Interactive Spectrum Bar */}
          <div className="space-y-2 mb-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {PH_COMPARISON_DATA.map((item: any, idx: number) => {
                const isSelected = selectedPhIndex === idx;
                return (
                  <button
                    key={item.name}
                    onClick={() => setSelectedPhIndex(idx)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'ring-2 ring-sky-500 bg-white shadow-md border-sky-400 -translate-y-1'
                        : 'bg-white/80 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }} 
                      />
                      <span className="text-xs font-bold text-slate-900">
                        pH {item.ph}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-800 line-clamp-1">
                      {item.name}
                    </div>
                    <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                      {item.category}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Spectrum Slider Bar Graphic */}
            <div className="h-3 w-full rounded-full bg-gradient-to-r from-red-500 via-amber-400 via-emerald-400 to-sky-600 shadow-inner mt-4" />
            <div className="flex justify-between text-[11px] font-semibold text-slate-400 px-1">
              <span>Acidic (pH 2.0)</span>
              <span>Neutral (pH 7.0)</span>
              <span className="text-sky-700 font-bold">Optimal Alkaline (pH 10.0)</span>
            </div>
          </div>

          {/* Active Explanatory Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900">{activePhItem.name}</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-700">
                  {activePhItem.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activePhItem.desc}
              </p>
            </div>

            {selectedPhIndex === 5 && (
              <button
                onClick={onShopWater}
                className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 shadow-xs transition-transform active:scale-95"
              >
                <span>Shop QURE pH 10.0</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* The 9-Stage Quration Process Flow */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 font-heading">
              The 9-Stage Proprietary Quration Process
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Simulating pristine nature through sequential molecular purification and ionic mineral infusion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            
            {/* Stage 1 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-colors shadow-2xs space-y-3">
              <div className="w-11 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-extrabold text-sm tabular-nums">
                01-03
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Sediment, Carbon & Micro-Filtration
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Raw source water is filtered through dual-density sediment filters and granular activated carbon beds to eliminate chlorine, odor, silt, and volatile organic compounds (VOCs).
              </p>
            </div>

            {/* Stage 2 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-colors shadow-2xs space-y-3">
              <div className="w-11 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-extrabold text-sm tabular-nums">
                04-06
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                High-Pressure Reverse Osmosis & UV
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Water is pressurized through microscopic semi-permeable membranes (0.0001 micron) that strip out heavy metals, nitrates, and fluoride, followed by medical-grade ultraviolet sanitization.
              </p>
            </div>

            {/* Stage 3 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-300 transition-colors shadow-2xs space-y-3">
              <div className="w-11 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-extrabold text-sm tabular-nums">
                07-09
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Ionic Mineral Infusion & Silky Polish
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Purified water is gently infused with a balanced matrix of ionic Potassium Bicarbonate, Magnesium Sulfate, and Calcium Chloride to lock in an enduring 10.0 pH and silky mouthfeel.
              </p>
            </div>

          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 overflow-x-auto">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="font-bold text-slate-900 text-lg sm:text-xl">
              QURE vs. Ordinary Tap & Chemical Ionizers
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Compare why thousands of athletes and families choose QURE on Amazon.
            </p>
          </div>

          <table className="w-full text-left text-xs border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                <th className="pb-3 px-2">Key Criteria</th>
                <th className="pb-3 px-3 text-sky-900 font-extrabold bg-sky-100/60 rounded-t-xl">
                  QURE Alkaline Water
                </th>
                <th className="pb-3 px-3">Standard Tap Water</th>
                <th className="pb-3 px-3">Electric Ionizer Brands</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 px-2 font-semibold">Guaranteed pH Level</td>
                <td className="py-3 px-3 font-bold text-sky-800 bg-sky-50/60">Stable 10.0 pH</td>
                <td className="py-3 px-3 text-slate-500">6.5 - 7.2 (Fluctuating)</td>
                <td className="py-3 px-3 text-slate-500">Drops to ~7.0 in hours</td>
              </tr>
              <tr>
                <td className="py-3 px-2 font-semibold">Ionization Method</td>
                <td className="py-3 px-3 font-bold text-sky-800 bg-sky-50/60">Natural Ionic Mineral Infusion</td>
                <td className="py-3 px-3 text-slate-500">Chemical Disinfection</td>
                <td className="py-3 px-3 text-slate-500">Electrolysis Plate Shocking</td>
              </tr>
              <tr>
                <td className="py-3 px-2 font-semibold">Mouthfeel & Taste</td>
                <td className="py-3 px-3 font-bold text-sky-800 bg-sky-50/60">Silky Smooth Palate</td>
                <td className="py-3 px-3 text-slate-500">Chlorinated / Metallic</td>
                <td className="py-3 px-3 text-slate-500">Bitter / Chemical Tint</td>
              </tr>
              <tr>
                <td className="py-3 px-2 font-semibold">Essential Electrolytes</td>
                <td className="py-3 px-3 font-bold text-emerald-700 bg-sky-50/60">Potassium, Magnesium, Calcium</td>
                <td className="py-3 px-3 text-slate-500">Trace contaminants</td>
                <td className="py-3 px-3 text-slate-500">Zero active minerals</td>
              </tr>
              <tr>
                <td className="py-3 px-2 font-semibold">Eco-Conscious Packaging</td>
                <td className="py-3 px-3 font-bold text-sky-800 bg-sky-50/60">100% Recyclable BPA-Free rPET</td>
                <td className="py-3 px-3 text-slate-500">Municipal pipes</td>
                <td className="py-3 px-3 text-slate-500">Plastic disposable filters</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
