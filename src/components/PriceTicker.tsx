import { usePriceStore } from '../store/usePriceStore';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

const METALS = [
  { key: 'gold' as const, label: 'Gold', symbol: 'XAU' },
  { key: 'silver' as const, label: 'Silber', symbol: 'XAG' },
  { key: 'platinum' as const, label: 'Platin', symbol: 'XPT' },
  { key: 'palladium' as const, label: 'Palladium', symbol: 'XPD' },
];

const TickerItem = ({ label, price, prevPrice, hasLoaded }: {
  label: string;
  price: number;
  prevPrice: number;
  hasLoaded: boolean;
}) => {
  const diff = price - prevPrice;
  const isUp = diff >= 0;
  const pct = prevPrice !== 0 ? (diff / prevPrice) * 100 : 0;

  return (
    <div className="flex items-center gap-4 px-8 whitespace-nowrap">
      <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">{label}</span>
      <span className="text-sm font-bold tabular-nums text-white">
        {hasLoaded ? `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '–'}
      </span>
      {hasLoaded && (
        <div className={`flex items-center gap-1 text-xs font-semibold tabular-nums ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
          {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{isUp ? '+' : ''}{diff.toFixed(2)}</span>
          <span className="opacity-60">({isUp ? '+' : ''}{pct.toFixed(2)}%)</span>
        </div>
      )}
    </div>
  );
};

export const PriceTicker = () => {
  const { prices, previousPrices, lastUpdated, isLoading, hasLoaded } = usePriceStore();

  // Build the ticker content (rendered twice for seamless loop)
  const tickerContent = (
    <>
      {METALS.map(({ key, label }) => (
        <TickerItem
          key={key}
          label={label}
          price={prices[key]}
          prevPrice={previousPrices[key]}
          hasLoaded={hasLoaded}
        />
      ))}
      {/* Separator */}
      <div className="flex items-center gap-2 px-6 text-xs text-neutral-500">
        <span className="tabular-nums">{lastUpdated}</span>
        {isLoading && <span className="w-1.5 h-1.5 bg-gold rounded-full animate-ping" />}
      </div>
    </>
  );

  return (
    <div className="w-full bg-neutral-900 overflow-hidden relative">
      {/* Live badge - fixed left */}
      <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center px-5 bg-gradient-to-r from-neutral-900 via-neutral-900 to-transparent pr-10">
        <div className="flex items-center gap-2">
          <Activity size={13} className="text-gold animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-[2px] text-gold">Live</span>
        </div>
      </div>

      {/* Scrolling ticker */}
      <div className="flex items-center py-3.5 ticker-scroll">
        <div className="flex items-center animate-ticker">
          {tickerContent}
          {tickerContent}
          {tickerContent}
        </div>
      </div>

      {/* Fade edge right */}
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-neutral-900 to-transparent z-10 pointer-events-none" />
    </div>
  );
};
