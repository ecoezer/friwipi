import { usePriceStore } from '../store/usePriceStore';
import { Calculator, Info, CheckCircle2 } from 'lucide-react';
import { useState, useMemo } from 'react';

const PURITY_OPTIONS = [
  { label: '333 (8K)', value: 0.333 },
  { label: '585 (14K)', value: 0.585 },
  { label: '750 (18K)', value: 0.750 },
  { label: '900 (21.6K)', value: 0.900 },
  { label: '999 (24K)', value: 0.999 },
];

const MARGIN = 0.96;

export const Ankaufsrechner = () => {
  const { prices, exchangeRate, hasLoaded } = usePriceStore();
  const [weight, setWeight] = useState<number>(0);
  const [purity, setPurity] = useState<number>(0.585);

  const goldEurPerGram = useMemo(() => {
    return (prices.gold * exchangeRate) / 31.1035;
  }, [prices.gold, exchangeRate]);

  const total = useMemo(() => {
    return goldEurPerGram * weight * purity * MARGIN;
  }, [goldEurPerGram, weight, purity]);

  return (
    <div className="glass-card p-8 w-full max-w-md transition-all duration-300 hover:shadow-lg hover:shadow-black/[0.04]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gold/[0.06] flex items-center justify-center">
          <Calculator size={18} className="text-gold" />
        </div>
        <div>
          <h3 className="text-base font-bold font-display tracking-tight text-neutral-900">Ankaufsrechner</h3>
          <p className="text-2xs text-neutral-400 font-medium uppercase tracking-widest mt-0.5">Live Wertermittlung</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Weight input */}
        <div className="space-y-2">
          <label className="text-2xs font-semibold text-neutral-400 uppercase tracking-[1.5px]">Gewicht (Gramm)</label>
          <div className="relative">
            <input
              type="number"
              value={weight || ''}
              onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
              className="w-full bg-neutral-50 border border-transparent rounded-xl px-5 py-4 text-2xl font-bold focus:outline-none focus:bg-white focus:border-gold/30 focus:ring-2 focus:ring-gold/10 transition-all placeholder:text-neutral-200 text-neutral-900 tabular-nums"
              placeholder="0.00"
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-300 font-semibold text-sm">g</span>
          </div>
        </div>

        {/* Purity selection */}
        <div className="space-y-2">
          <label className="text-2xs font-semibold text-neutral-400 uppercase tracking-[1.5px]">Reinheit</label>
          <div className="grid grid-cols-3 gap-2">
            {PURITY_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                onClick={() => setPurity(opt.value)}
                className={`py-3 px-2 rounded-lg border text-xs font-semibold transition-all duration-200 ${
                  purity === opt.value
                    ? 'bg-neutral-900 border-neutral-900 text-white'
                    : 'bg-white border-neutral-100 text-neutral-400 hover:border-neutral-200 hover:text-neutral-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Result */}
        <div className="pt-6 border-t border-black/[0.04]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-2xs font-semibold text-neutral-400 uppercase tracking-widest">Auszahlungsbetrag</span>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 text-2xs font-semibold rounded-full">
              <CheckCircle2 size={10} />
              <span>96% Auszahlung</span>
            </div>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="text-lg font-medium gold-gradient-text">€</span>
            <span className="text-4xl font-bold font-display text-neutral-900 tabular-nums tracking-tight">
              {hasLoaded
                ? total.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : '–'}
            </span>
          </div>

          {/* Base price info */}
          <div className="mt-4 flex items-start gap-2 bg-neutral-50 p-3 rounded-lg">
            <Info size={12} className="min-w-[12px] mt-0.5 text-gold" />
            <p className="text-2xs text-neutral-400 font-medium leading-relaxed">
              Basispreis: €{goldEurPerGram.toFixed(2)}/g (Feingold 999). KITCO Echtzeitdaten. Ankauf von Altgold, Schmuck & Barren.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
