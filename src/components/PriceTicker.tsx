import { usePriceStore } from '../store/usePriceStore';
import { TrendingUp, TrendingDown, Clock, Activity } from 'lucide-react';

const PriceItem = ({ label, value, prevValue }: { label: string, value: number, prevValue: number }) => {
  const diff = value - prevValue;
  const isUp = diff >= 0;

  return (
    <div className="flex items-center space-x-4 px-6 py-2.5 border-r border-gray-100 last:border-r-0 hover:bg-gray-50 transition-colors cursor-default">
      <span className="text-gray-400 text-[10px] font-bold uppercase tracking-wider">{label}</span>
      <span className="text-xs font-bold tabular-nums text-gray-900">€{value.toFixed(2)}</span>
      <div className={`flex items-center space-x-1 text-[10px] font-bold ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
        {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        <span>{Math.abs(diff).toFixed(2)}</span>
      </div>
    </div>
  );
};

export const PriceTicker = () => {
  const { prices, isLoading } = usePriceStore();

  return (
    <div className="w-full bg-white border-b border-gray-100 overflow-x-auto whitespace-nowrap scrollbar-hide">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <div className="px-4 py-2.5 bg-gold/5 text-gold border-r border-gray-100 flex items-center space-x-2">
            <Activity size={14} className="animate-pulse" />
            <span className="text-[9px] uppercase font-bold tracking-[2px]">LIVE</span>
          </div>
          <PriceItem label="Gold" value={prices.gold} prevValue={2145.20} />
          <PriceItem label="Silver" value={prices.silver} prevValue={24.28} />
          <PriceItem label="Palladium" value={prices.palladium} prevValue={982.50} />
          <PriceItem label="Platinum" value={prices.platinum} prevValue={891.00} />
        </div>
        
        <div className="hidden md:flex items-center px-6 space-x-2 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
          <Clock size={12} />
          <span>Sync: {prices.lastUpdated}</span>
          {isLoading && <span className="ml-2 w-1.5 h-1.5 bg-gold rounded-full animate-ping" />}
        </div>
      </div>
    </div>
  );
};
