import React from 'react';
import { ChevronRight, Globe, Users, Box } from 'lucide-react';

interface BUGridProps {
    data: any[];
    onBUSelect: (buId: string) => void;
}

const BUGrid: React.FC<BUGridProps> = ({ data, onBUSelect }) => {
    return (
        <div className="grid grid-cols-2 gap-8">
            {data.map((bu) => {
                const colorMap: Record<string, string> = {
                    indigo: 'bg-indigo-50/50 hover:bg-indigo-50 border-indigo-100 hover:border-indigo-200 text-indigo-700',
                    emerald: 'bg-emerald-50/50 hover:bg-emerald-50 border-emerald-100 hover:border-emerald-200 text-emerald-700',
                    rose: 'bg-rose-50/50 hover:bg-rose-50 border-rose-100 hover:border-rose-200 text-rose-700',
                    slate: 'bg-slate-50/50 hover:bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-600'
                };

                const cardStyle = colorMap[bu.color] || colorMap.slate;

                return (
                    <button
                        key={bu.id}
                        onClick={() => onBUSelect(bu.id)}
                        className={`group relative ${cardStyle} border-2 rounded-3xl p-8 text-left hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden shadow-sm`}
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 opacity-10 translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform">
                            <Globe size={120} />
                        </div>

                        <div className="space-y-1 relative z-10">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-[11px] font-black uppercase tracking-[0.2em] opacity-60">{bu.id}</span>
                                <ChevronRight size={18} className="opacity-30 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                            </div>
                            <h3 className="text-2xl font-black uppercase tracking-tight leading-none mb-1 text-slate-800 group-hover:text-inherit transition-colors">
                                {bu.name}
                            </h3>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2 text-[10px] font-bold opacity-60 italic">
                                    <Users size={12} /> {bu.customers} Customers
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-bold opacity-60 italic">
                                    <Box size={12} /> Revenue Focused
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between items-end relative z-10">
                            <div className="space-y-0.5">
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">BU ARR</span>
                                <div className="text-2xl font-black text-slate-800 group-hover:text-inherit">{bu.revenue}</div>
                            </div>
                            <div className="text-right space-y-0.5">
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Risk Signal</span>
                                <div className={`text-sm font-black ${bu.trend === 'up' ? 'text-rose-600' : 'text-emerald-600'}`}>
                                    {bu.risk}
                                </div>
                            </div>
                        </div>
                    </button>
                );
            })}
        </div>
    );
};

export default BUGrid;
