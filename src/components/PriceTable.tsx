import { usePriceStore, type MetalKey } from '../store/usePriceStore';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetalInfo {
  key: MetalKey;
  label: string;
  unit: string;
}

const METALS: MetalInfo[] = [
  { key: 'gold', label: 'Gold', unit: 'oz' },
  { key: 'silver', label: 'Silber', unit: 'oz' },
  { key: 'platinum', label: 'Platin', unit: 'oz' },
  { key: 'palladium', label: 'Palladium', unit: 'oz' },
];

const ChangeCell = ({ value, percent }: { value: number; percent: number }) => {
  const isUp = value >= 0;
  const color = isUp ? 'text-emerald-600' : 'text-red-500';
  const bg = isUp ? 'bg-emerald-50' : 'bg-red-50';

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center gap-1 px-2 py-1 rounded ${bg} ${color}`}>
        {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
        <span className="text-[11px] font-semibold tabular-nums">
          {isUp ? '+' : ''}{value.toFixed(2)}
        </span>
      </div>
      <span className={`text-[11px] font-semibold tabular-nums ${color}`}>
        {isUp ? '+' : ''}{percent.toFixed(2)}%
      </span>
    </div>
  );
};

export const PriceTable = () => {
  const { prices, previousPrices, lastUpdated, hasLoaded } = usePriceStore();

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-black/[0.04] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <h3 className="text-xs font-bold uppercase tracking-[1.5px] text-neutral-900">
            Edelmetalle · Live
          </h3>
        </div>
        <span className="text-2xs text-neutral-400 font-medium tabular-nums hidden sm:block">
          Quelle: KITCO · Letzte Aktualisierung {lastUpdated}
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-black/[0.04]">
              <th className="py-3 px-6 text-2xs font-bold uppercase tracking-widest text-neutral-400">Metall</th>
              <th className="py-3 px-4 text-2xs font-bold uppercase tracking-widest text-neutral-400">Preis (USD/oz)</th>
              <th className="py-3 px-4 text-2xs font-bold uppercase tracking-widest text-neutral-400">Änderung</th>
              <th className="py-3 px-4 text-2xs font-bold uppercase tracking-widest text-neutral-400">Preis (EUR/oz)</th>
              <th className="py-3 px-6 text-2xs font-bold uppercase tracking-widest text-neutral-400 text-right">EUR/g</th>
            </tr>
          </thead>
          <tbody>
            {METALS.map(({ key, label }) => {
              const usdPrice = prices[key];
              const prevUsdPrice = previousPrices[key];
              const change = usdPrice - prevUsdPrice;
              const percentChange = prevUsdPrice !== 0 ? (change / prevUsdPrice) * 100 : 0;

              const { exchangeRate } = usePriceStore.getState();
              const eurPrice = usdPrice * exchangeRate;
              const eurPerGram = eurPrice / 31.1035;

              return (
                <tr
                  key={key}
                  className="border-b border-black/[0.03] last:border-b-0 hover:bg-neutral-50/50 transition-colors"
                >
                  <td className="py-4 px-6">
                    <span className="font-semibold text-sm text-neutral-900">{label}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-sm tabular-nums text-neutral-900">
                      {hasLoaded
                        ? `$${usdPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : '–'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {hasLoaded ? (
                      <ChangeCell value={change} percent={percentChange} />
                    ) : (
                      <span className="text-neutral-300">–</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-sm tabular-nums text-neutral-900">
                      {hasLoaded
                        ? `€${eurPrice.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : '–'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="font-semibold text-sm tabular-nums text-neutral-600">
                      {hasLoaded
                        ? `€${eurPerGram.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : '–'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-neutral-50/50 border-t border-black/[0.04]">
        <p className="text-2xs text-neutral-400 font-medium">
          * Preise in USD pro Feinunze (31,1035 g). Automatische Aktualisierung alle 30 Sekunden. Quelle: gold-api.com / KITCO.
        </p>
      </div>
    </div>
  );
};
