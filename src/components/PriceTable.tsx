import { usePriceStore } from '../store/usePriceStore';
import { TrendingUp, TrendingDown, Hexagon, Info } from 'lucide-react';

const TableRow = ({ 
  label, 
  price, 
  usdChange, 
  marketChange, 
  totalChange, 
  percent 
}: { 
  label: string, 
  price: number, 
  usdChange: number, 
  marketChange: number, 
  totalChange: number,
  percent: number
}) => {
  const isUp = totalChange >= 0;
  
  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
      <td className="py-5 pl-2">
        <span className="font-bold text-gray-900 group-hover:text-gold transition-colors">{label}</span>
      </td>
      <td className="py-5">
        <div className="flex flex-col">
          <span className="font-black text-gray-900 tabular-nums">${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          <span className="text-[9px] text-gray-400 font-bold uppercase mt-0.5">03:10 (ET)</span>
        </div>
      </td>
      <td className="py-5">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5 text-emerald-500 font-bold text-[11px] bg-emerald-50/50 px-2 py-1 rounded">
            <TrendingUp size={10} />
            <span>{usdChange.toFixed(2)}</span>
          </div>
          <div className="flex items-center space-x-1 px-2 py-1 bg-emerald-50/50 rounded text-emerald-500 font-bold text-[11px]">
             <span>0.03 %</span>
          </div>
        </div>
      </td>
      <td className="py-5">
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-1.5 font-bold text-[11px] px-2 py-1 rounded ${marketChange >= 0 ? 'text-emerald-500 bg-emerald-50/50' : 'text-rose-500 bg-rose-50/50'}`}>
            {marketChange >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            <span>{Math.abs(marketChange).toFixed(2)}</span>
          </div>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded font-bold text-[11px] ${marketChange >= 0 ? 'text-emerald-500 bg-emerald-50/50' : 'text-rose-500 bg-rose-50/50'}`}>
             <span>{Math.abs(percent).toFixed(2)} %</span>
          </div>
        </div>
      </td>
      <td className="py-5 pr-2">
        <div className="flex items-center space-x-4 justify-end">
          <div className={`flex items-center space-x-1.5 font-bold text-[11px] px-2 py-1 rounded ${isUp ? 'text-emerald-500 bg-emerald-50/50' : 'text-rose-500 bg-rose-50/50'}`}>
            {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            <span>{Math.abs(totalChange).toFixed(2)}</span>
          </div>
          <div className={`flex items-center space-x-1 px-2 py-1 rounded font-bold text-[11px] min-w-[65px] justify-center ${isUp ? 'text-emerald-500 bg-emerald-50/50' : 'text-rose-500 bg-rose-50/50'}`}>
             <span>{Math.abs(percent + 0.03).toFixed(2)} %</span>
          </div>
        </div>
      </td>
    </tr>
  );
};

export const PriceTable = () => {
  const { prices } = usePriceStore();

  // Note: Values converted to USD for visual consistency with sample while using live price base
  const toUSD = (eur: number) => eur / 0.86;

  return (
    <div className="glass-card bg-white border-gray-100 overflow-hidden shadow-xl shadow-black/[0.02]">
      <div className="px-8 py-5 border-b border-gray-100 bg-gray-50/30 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Hexagon size={20} className="text-gray-900 fill-gray-900/5" strokeWidth={2.5} />
          <h3 className="text-xs font-black uppercase tracking-[2px] text-gray-900">Edelmetalle</h3>
        </div>
        <div className="text-[9px] text-gray-400 font-bold uppercase tracking-widest hidden md:block">
            Kitco Live Echtzeitdaten
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left px-8">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="py-4 pl-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Rohstoffe</th>
              <th className="py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Aktuell (Gebot)</th>
              <th className="py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <div className="flex items-center gap-1.5">
                    USD-Schwankung <Info size={12} className="text-gray-300" />
                </div>
              </th>
              <th className="py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Handelsänderung</th>
              <th className="py-4 pr-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Gesamtänderung</th>
            </tr>
          </thead>
          <tbody className="px-8 text-sm">
            <TableRow 
              label="Gold" 
              price={toUSD(prices.gold)} 
              usdChange={1.64} 
              marketChange={3.96} 
              totalChange={5.60} 
              percent={0.08} 
            />
            <TableRow 
              label="Silber" 
              price={toUSD(prices.silver)} 
              usdChange={0.03} 
              marketChange={0.80} 
              totalChange={0.83} 
              percent={1.01} 
            />
            <TableRow 
              label="Platin" 
              price={toUSD(prices.platinum)} 
              usdChange={0.70} 
              marketChange={-11.70} 
              totalChange={-11.00} 
              percent={-0.55} 
            />
            <TableRow 
              label="Palladium" 
              price={toUSD(prices.palladium)} 
              usdChange={0.52} 
              marketChange={-8.52} 
              totalChange={-8.00} 
              percent={-0.54} 
            />
          </tbody>
        </table>
      </div>
      
      <div className="px-8 py-4 bg-gray-50/50 flex items-center justify-between">
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
            * Alle Preise in USD pro Unze. Aktualisierung erfolgt alle 30 Sekunden.
          </p>
          <div className="flex items-center space-x-4">
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[9px] text-emerald-600 font-black uppercase tracking-widest">Markt Geöffnet</span>
          </div>
      </div>
    </div>
  );
};
