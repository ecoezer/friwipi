import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { usePriceStore } from '../store/usePriceStore';
import { BarChart3, TrendingUp, ChevronDown } from 'lucide-react';

const data = [
  { time: '09:00', price: 4180 },
  { time: '10:00', price: 4210 },
  { time: '11:00', price: 4195 },
  { time: '12:00', price: 4245 },
  { time: '13:00', price: 4230 },
  { time: '14:00', price: 4285 },
  { time: '15:00', price: 4350 },
];

export const PriceChart = () => {
  const { prices } = usePriceStore();

  return (
    <div className="glass-card p-10 bg-white border-gray-100 shadow-xl shadow-black/[0.03] group relative overflow-hidden h-full">
        <div className="flex items-center justify-between mb-12">
            <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-gold/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <BarChart3 size={22} className="text-gold" />
                </div>
                <div>
                    <h3 className="text-xl font-bold font-outfit tracking-tight text-gray-900">KITCO Live Chart</h3>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-[2px] mt-0.5">XAU / EUR - 24h</p>
                </div>
            </div>

            <div className="flex flex-col items-end">
                <div className="text-3xl font-bold font-outfit text-gray-900 tracking-tight">
                    €{prices.gold.toFixed(2)}
                </div>
                <div className="flex items-center text-[10px] font-bold text-emerald-600 gap-1 bg-emerald-50 px-2.5 py-1 rounded-full mt-2 border border-emerald-100 select-none">
                    <TrendingUp size={12} />
                    <span>+1.2%</span>
                </div>
            </div>
        </div>

        <div className="h-[280px] w-full mt-4 -ml-4">
            <ResponsiveContainer width="108%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                    <XAxis 
                        dataKey="time" 
                        stroke="#94A3B8" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        dy={10}
                        fontWeight={500}
                    />
                    <YAxis 
                        stroke="#94A3B8" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        domain={['auto', 'auto']}
                        dx={-10}
                        fontWeight={500}
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: '#fff', 
                            border: '1px solid #E2E8F0',
                            borderRadius: '16px',
                            color: '#1A1A1A',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)'
                        }}
                        itemStyle={{ color: '#D4AF37' }}
                    />
                    <Area 
                        type="monotone" 
                        dataKey="price" 
                        stroke="#D4AF37" 
                        strokeWidth={4}
                        fillOpacity={1} 
                        fill="url(#colorPrice)" 
                        animationDuration={2000}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-center space-x-10 mt-10 border-t border-gray-50 pt-10">
            <button className="text-[11px] font-bold text-gray-900 bg-gray-50 px-6 py-2 rounded-full border border-gray-100 flex items-center gap-2 hover:bg-gray-100 transition-colors">
                1H <ChevronDown size={14} />
            </button>
            <button className="text-[11px] font-bold text-gray-400 hover:text-gray-900 transition-colors px-2">1D</button>
            <button className="text-[11px] font-bold text-gray-400 hover:text-gray-900 transition-colors px-2">1W</button>
            <button className="text-[11px] font-bold text-gray-400 hover:text-gray-900 transition-colors px-2">1M</button>
            <button className="text-[11px] font-bold text-gray-400 hover:text-gray-900 transition-colors px-2">1Y</button>
        </div>
    </div>
  );
};
