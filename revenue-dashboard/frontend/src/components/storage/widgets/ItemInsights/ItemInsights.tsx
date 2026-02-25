import React, { useMemo, useState } from 'react';
import { ChevronDown, Star, Trophy, Target, AlertCircle, ArrowRight, ChevronRight, FileText } from 'lucide-react';

// --- Types ---
export interface ItemMetrics {
    id: string;
    name: string;
    revenue: number;
    growth: number;
    customers: number;
    churnRisk: number; // 0-100
    atRiskCustomers: number;
    revenueAtRisk: number;
}

interface ItemInsightsProps {
    items: any[]; // The raw items from App.tsx
    onItemSelect: (id: string) => void;
}

// --- Mock Data Generator ---
export const enrichItemData = (items: any[]): ItemMetrics[] => {
    return items.map(item => {
        // Use existing revenue/risk if available, otherwise mock
        // Assumes input revenue is in thousands (K) if it's coming from useProductItems
        const hasRevenue = item.revenue !== undefined;
        const revenue = hasRevenue ? item.revenue * 1000 : (50000 + Math.random() * 400000);

        const growth = item.delta !== undefined ? item.delta : (-30 + Math.random() * 50);
        const customers = Math.floor(revenue / (1000 + Math.random() * 500)); // Derive customers from revenue loosely

        const churnRisk = item.risk !== undefined ? item.risk : Math.floor(Math.random() * 100);

        // Derived metrics
        const atRiskCustomers = Math.floor(customers * (churnRisk / 100) * 0.4); // ~40% of high risk customers might churn
        const revenueAtRisk = (revenue / customers) * atRiskCustomers;

        return {
            id: item.id || `item-${Math.random()}`,
            name: item.name || 'Unknown Item',
            revenue,
            growth,
            customers,
            churnRisk,
            atRiskCustomers,
            revenueAtRisk
        };
    });
};

// --- Sub-Components ---

export const ItemPerformanceLeaderboard: React.FC<{ items: ItemMetrics[], onItemSelect: (id: string) => void }> = ({ items, onItemSelect }) => {
    const [sortBy, setSortBy] = useState<'revenue' | 'growth' | 'customers' | 'churnRisk'>('revenue');

    const sortedItems = useMemo(() => {
        return [...items].sort((a, b) => {
            if (sortBy === 'churnRisk') return b[sortBy] - a[sortBy];
            return b[sortBy] - a[sortBy];
        });
    }, [items, sortBy]);

    const getMetricDisplay = (item: ItemMetrics) => {
        switch (sortBy) {
            case 'revenue': return `$${(item.revenue / 1000).toFixed(1)}k`;
            case 'growth': return `${item.growth >= 0 ? '+' : ''}${item.growth.toFixed(1)}%`;
            case 'customers': return item.customers.toLocaleString();
            case 'churnRisk': return `${item.churnRisk.toFixed(0)}%`;
            default: return '';
        }
    };

    const getStars = (item: ItemMetrics) => {
        const rankIndex = sortedItems.findIndex(i => i.id === item.id);
        const percentile = 1 - (rankIndex / sortedItems.length);

        if (percentile >= 0.8) return 5;
        if (percentile >= 0.6) return 4;
        if (percentile >= 0.4) return 3;
        if (percentile >= 0.2) return 2;
        return 1;
    };

    const renderStars = (count: number) => {
        return (
            <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(i => (
                    <Star
                        key={i}
                        size={8}
                        className={i <= count ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
                    />
                ))}
            </div>
        );
    };

    const topThree = sortedItems.slice(0, 3);
    const bottomThree = [...sortedItems].reverse().slice(0, 3);

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-6">
            <header className="flex justify-between items-center">
                <div className="flex flex-col">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Item Performance</h4>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Relative Market Ranking</span>
                </div>
                <div className="relative group">
                    <select
                        value={sortBy}
                        onChange={(e: any) => setSortBy(e.target.value)}
                        className="appearance-none bg-slate-50 border border-slate-200 rounded-lg px-8 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-700 focus:outline-none focus:border-indigo-300 transition-all cursor-pointer"
                    >
                        <option value="revenue">Revenue</option>
                        <option value="growth">Growth</option>
                        <option value="customers">Customers</option>
                        <option value="churnRisk">Churn Risk</option>
                    </select>
                    <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                        <ChevronDown size={12} />
                    </div>
                </div>
            </header>

            <div className="space-y-6">
                <div>
                    <h5 className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <span>🥇</span> TOP PERFORMERS
                    </h5>
                    <div className="space-y-1">
                        {topThree.map((item, idx) => (
                            <div
                                key={item.id}
                                onClick={() => onItemSelect(item.id)}
                                className="group flex items-center justify-between p-2 rounded-xl hover:bg-emerald-50/50 cursor-pointer transition-all border border-transparent hover:border-emerald-100"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-black text-emerald-600 w-4">#{idx + 1}</span>
                                    <div className="flex flex-col">
                                        <span className="text-[11px] font-bold text-slate-700 leading-none mb-0.5">{item.name}</span>
                                        {renderStars(getStars(item))}
                                    </div>
                                </div>
                                <span className="text-[11px] font-black text-slate-900">{getMetricDisplay(item)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="h-px bg-slate-100" />

                <div>
                    <h5 className="text-[9px] font-black text-rose-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Target size={12} /> NEEDS ATTENTION
                    </h5>
                    <div className="space-y-1">
                        {bottomThree.map((item, idx) => (
                            <div
                                key={item.id}
                                onClick={() => onItemSelect(item.id)}
                                className="group flex items-center justify-between p-2 rounded-xl hover:bg-rose-50/50 cursor-pointer transition-all border border-transparent hover:border-rose-100"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-black text-rose-600 w-4">#{sortedItems.length - idx}</span>
                                    <div className="flex flex-col">
                                        <span className="text-[11px] font-bold text-slate-700 leading-none mb-0.5">{item.name}</span>
                                        {renderStars(getStars(item))}
                                    </div>
                                </div>
                                <span className="text-[11px] font-black text-slate-900">{getMetricDisplay(item)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <button className="w-full py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all flex items-center justify-center gap-2">
                View Full Rankings <ArrowRight size={12} />
            </button>
        </div>
    );
};

export const ItemChurnRiskDashboard: React.FC<{ items: ItemMetrics[], onItemSelect: (id: string) => void }> = ({ items, onItemSelect }) => {
    const categories = useMemo(() => {
        const high = items.filter(i => i.churnRisk >= 70);
        const med = items.filter(i => i.churnRisk >= 40 && i.churnRisk < 70);
        const low = items.filter(i => i.churnRisk < 40);
        return { high, med, low };
    }, [items]);

    const totalRevenueAtRisk = useMemo(() => {
        return [...categories.high, ...categories.med].reduce((acc, i) => acc + i.revenueAtRisk, 0);
    }, [categories]);

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-6">
            <header className="flex justify-between items-center">
                <div className="flex flex-col">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Item Risk Monitor</h4>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Live Churn Probability Signal</span>
                </div>
                <AlertCircle size={16} className="text-slate-300" />
            </header>

            <div className="space-y-4">
                {/* High Risk */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-rose-700">
                        <span>🔴</span> HIGH RISK ({categories.high.length})
                    </div>
                    <div className="space-y-2">
                        {categories.high.slice(0, 2).map(item => (
                            <div key={item.id} className="bg-rose-50 border border-rose-100 rounded-xl p-3 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{item.name}</span>
                                    <span className="text-[10px] font-black text-rose-700 bg-white px-1.5 py-0.5 rounded border border-rose-100">{item.churnRisk}%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase">
                                        {item.atRiskCustomers} Users at Risk | ${(item.revenueAtRisk / 1000).toFixed(0)}k at Risk
                                    </span>
                                    <button
                                        onClick={() => onItemSelect(item.id)}
                                        className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
                                    >
                                        Investigate <ChevronRight size={10} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Medium Risk */}
                <div className="group border border-amber-100 bg-amber-50/30 rounded-xl p-3">
                    <div className="flex justify-between items-center cursor-pointer">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-amber-700">
                            <span>🟡</span> MEDIUM RISK ({categories.med.length})
                        </div>
                        <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest hover:underline">View All</span>
                    </div>
                </div>

                {/* Low Risk */}
                <div className="border border-emerald-100 bg-emerald-50/30 rounded-xl p-3">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-700">
                            <span>🟢</span> LOW RISK ({categories.low.length})
                        </div>
                        <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest">All Stable</span>
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Revenue at Risk</span>
                    <span className="text-xl font-black text-slate-900 tracking-tighter">${(totalRevenueAtRisk / 1000).toFixed(1)}k</span>
                </div>
                <button className="w-full py-3 bg-slate-900 hover:bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2 active:scale-95">
                    <FileText size={14} /> Export Risk Report
                </button>
            </div>
        </div>
    );
};

const ItemInsights: React.FC<ItemInsightsProps> = ({ items, onItemSelect }) => {
    const enrichedData = useMemo(() => enrichItemData(items), [items]);

    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">
            <ItemPerformanceLeaderboard items={enrichedData} onItemSelect={onItemSelect} />
            <ItemChurnRiskDashboard items={enrichedData} onItemSelect={onItemSelect} />
        </div>
    );
};

export default ItemInsights;
