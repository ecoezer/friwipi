import { usePriceStore } from '../store/usePriceStore';
import { Weight, Calculator, Info, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const PURITY_OPTIONS = [
  { label: '333 (8K)', value: 0.333 },
  { label: '585 (14K)', value: 0.585 },
  { label: '750 (18K)', value: 0.750 },
  { label: '900 (21.6K)', value: 0.900 },
  { label: '999 (24K)', value: 0.999 },
];

export const Ankaufsrechner = () => {
  const { prices } = usePriceStore();
  const [weight, setWeight] = useState<number>(0);
  const [purity, setPurity] = useState<number>(0.585);
  const [total, setTotal] = useState<number>(0);

  const currentGoldGramPrice = prices.gold / 31.1035;

  useEffect(() => {
    const margin = 0.96; 
    setTotal(currentGoldGramPrice * weight * purity * margin);
  }, [weight, purity, currentGoldGramPrice]);

  return (
    <div className="glass-card p-10 w-full max-w-md bg-white border-gray-100 shadow-xl shadow-black/[0.03] group transition-all duration-500 hover:shadow-2xl hover:shadow-black/5">
      <div className="flex items-center space-x-3.5 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-gold/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
          <Calculator size={22} className="text-gold" />
        </div>
        <div>
          <h3 className="text-xl font-bold font-outfit tracking-tight text-gray-900">Ankaufsrechner</h3>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5 group-hover:text-gold transition-colors">Live Wertermittlung</p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[2px] pl-1">Gewicht (g)</label>
          <div className="relative">
            <input
              type="number"
              value={weight || ''}
              onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-gray-50 border border-transparent rounded-2xl px-6 py-5 text-3xl font-bold focus:outline-none focus:bg-white focus:border-gold/30 transition-all placeholder:text-gray-200 text-gray-900"
              placeholder="0.00"
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 font-bold text-lg">g</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[2px] pl-1">Reinheit</label>
          <div className="grid grid-cols-3 gap-2.5">
            {PURITY_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                onClick={() => setPurity(opt.value)}
                className={`py-3.5 px-2 rounded-xl border text-[11px] font-bold transition-all duration-300 ${
                  purity === opt.value 
                    ? 'bg-gray-900 border-gray-900 text-white shadow-lg shadow-gray-200' 
                    : 'bg-white border-gray-100 text-gray-400 hover:border-gold/20 hover:text-gray-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-10 border-t border-gray-100 mt-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-[11px] font-bold uppercase tracking-widest">Auszahlungsbetrag</span>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-bold rounded-full border border-emerald-100">
                <CheckCircle2 size={12} /> Bester Preis
            </div>
          </div>
          <div className="text-5xl font-bold font-outfit text-gray-900 tracking-tight flex items-baseline">
            <span className="text-2xl font-medium mr-1.5 text-gold">€</span>
            {total.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed mt-6 flex items-start gap-2 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <Info size={14} className="min-w-[14px] mt-0.5 text-gold" />
            Echtzeit-Kurse von KITCO. Sicherer Ankauf von Altgold, Schmuck ve Barren.
          </p>
        </div>
      </div>
    </div>
  );
};
