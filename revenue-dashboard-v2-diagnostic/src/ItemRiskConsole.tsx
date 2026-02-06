import React, { useMemo, useState } from 'react';
import { ChevronRight, ArrowUpRight, Search, Activity, User, AlertTriangle, XCircle, X } from 'lucide-react';

// --- Types ---
interface Customer {
    id: string;
    name: string;
    country: string;
    spend: number;
    risk: number; // 0-100
    lastActive: string;
    trend: 'up' | 'stable' | 'down';
    primaryDriver: string;
}

interface ItemRiskConsoleProps {
    itemId: string;
    onCustomerSelect: (customer: Customer) => void;
}

// --- Mock Data Generator ---
const generateCustomers = (count: number): Customer[] => {
    const names = ['Astra Group', 'Bjorn & Sons', 'City Logistics', 'Danish Design Co', 'Elite Solutions', 'Fjord Maritime', 'Giga Corp', 'Helsinki Hub', 'Industrial Tech', 'Jupiter Systems'];
    const countries = ['Denmark', 'Sweden', 'Norway', 'Finland', 'Iceland'];

    return Array.from({ length: count }).map((_, i) => ({
        id: `CUST-${1000 + i}`,
        name: names[i % names.length] + ' ' + (i > 10 ? 'Ltd' : 'Inc'),
        country: countries[Math.floor(Math.random() * countries.length)],
        spend: Math.floor(Math.random() * 50000 + 5000),
        risk: Math.floor(Math.random() * 100),
        lastActive: `${Math.floor(Math.random() * 30)}d ago`,
        trend: Math.random() > 0.5 ? 'up' : 'down',
        primaryDriver: ['Pricing Sensitivity', 'Product Gaps', 'Support Latency', 'Competitor Pressure'][Math.floor(Math.random() * 4)]
    }));
};

const ItemRiskConsole: React.FC<ItemRiskConsoleProps> = ({ itemId, onCustomerSelect }) => {
    const [filterBucket, setFilterBucket] = useState<'high' | 'med' | 'low' | null>(null);

    const customers = useMemo(() => generateCustomers(50), [itemId]);

    // Rule: Exclusive Buckets
    const buckets = useMemo(() => {
        const high = customers.filter(c => c.risk >= 70);
        const med = customers.filter(c => c.risk >= 40 && c.risk < 70);
        const low = customers.filter(c => c.risk < 40);

        return {
            high: { count: high.length, revenue: high.reduce((a, b) => a + b.spend, 0), list: high },
            med: { count: med.length, revenue: med.reduce((a, b) => a + b.spend, 0), list: med },
            low: { count: low.length, revenue: low.reduce((a, b) => a + b.spend, 0), list: low },
        };
    }, [customers]);

    const activeList = filterBucket ? buckets[filterBucket].list : customers;

    return (
        <div className="w-full h-full flex flex-col gap-8">
            {/* Top Grid: Risk Buckets & Context */}
            <div className="grid grid-cols-12 gap-8 h-[300px]">
                {/* Left Col: Risk Buckets */}
                <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
                    <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-widest leading-none mb-2">Risk Segmentation</h3>

                    {/* High Risk Card */}
                    <button
                        onClick={() => setFilterBucket(filterBucket === 'high' ? null : 'high')}
                        className={`flex-1 bg-white border rounded-xl p-4 flex items-center justify-between shadow-sm transition-all group ${filterBucket === 'high' ? 'border-rose-200 ring-2 ring-rose-50 bg-rose-50/50' : 'border-slate-100 hover:border-rose-200'}`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center text-rose-700 border border-rose-100">
                                <AlertTriangle size={20} />
                            </div>
                            <div className="text-left">
                                <span className="block text-[11px] font-black text-slate-900 uppercase tracking-tight">High Risk</span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{buckets.high.count} Customers</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block text-lg font-black text-rose-700 tracking-tighter">${(buckets.high.revenue / 1000).toFixed(1)}k</span>
                            <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest leading-none">Exposure</span>
                        </div>
                    </button>

                    {/* Medium Risk Card */}
                    <button
                        onClick={() => setFilterBucket(filterBucket === 'med' ? null : 'med')}
                        className={`flex-1 bg-white border rounded-xl p-4 flex items-center justify-between shadow-sm transition-all group ${filterBucket === 'med' ? 'border-amber-200 ring-2 ring-amber-50 bg-amber-50/50' : 'border-slate-100 hover:border-amber-200'}`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-700 border border-amber-100">
                                <Activity size={20} />
                            </div>
                            <div className="text-left">
                                <span className="block text-[11px] font-black text-slate-900 uppercase tracking-tight">Medium Risk</span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{buckets.med.count} Customers</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block text-lg font-black text-amber-700 tracking-tighter">${(buckets.med.revenue / 1000).toFixed(1)}k</span>
                            <span className="text-[9px] font-black text-amber-400 uppercase tracking-widest leading-none">Vulnerability</span>
                        </div>
                    </button>

                    {/* Low Risk Card */}
                    <button
                        onClick={() => setFilterBucket(filterBucket === 'low' ? null : 'low')}
                        className={`flex-1 bg-white border rounded-xl p-4 flex items-center justify-between shadow-sm transition-all group ${filterBucket === 'low' ? 'border-emerald-200 ring-2 ring-emerald-50 bg-emerald-50/50' : 'border-slate-100 hover:border-emerald-200'}`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-700 border border-emerald-100">
                                <User size={20} />
                            </div>
                            <div className="text-left">
                                <span className="block text-[11px] font-black text-slate-900 uppercase tracking-tight">Low Risk</span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{buckets.low.count} Customers</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block text-lg font-black text-emerald-700 tracking-tighter">${(buckets.low.revenue / 1000).toFixed(1)}k</span>
                            <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest leading-none">Secure Flow</span>
                        </div>
                    </button>
                </div>

                {/* Right Col: Trend Context */}
                <div className="col-span-12 lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col">
                    <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-widest leading-none mb-6">Revenue at Risk Projection</h3>

                    <div className="flex-1 relative w-full h-full overflow-hidden group">
                        {/* Area Chart Skeleton */}
                        <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
                            <path d="M0 50 L 0 30 Q 20 25, 40 35 T 80 20 L 100 15 L 100 50 Z" className="fill-rose-50/50 group-hover:fill-rose-50 transition-all duration-500" />
                            <path d="M0 30 Q 20 25, 40 35 T 80 20 L 100 15" fill="none" stroke="#be123c" strokeWidth="1.5" strokeLinecap="round" />

                            {/* Dotted Baseline */}
                            <line x1="0" y1="40" x2="100" y2="40" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2 2" />
                        </svg>

                        <div className="absolute top-0 right-0 p-2 bg-rose-50 rounded text-[9px] font-black text-rose-700 uppercase">
                            Projected +12% drift
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section: Customer List Table */}
            <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[400px]">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-[12px] font-black text-slate-900 uppercase tracking-widest">Target Account Registry</h3>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400">
                        {filterBucket && <span className="bg-slate-200 px-2 py-0.5 rounded text-slate-600 font-bold uppercase">Filter Active: {filterBucket}</span>}
                        <span>{activeList.length} Records</span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto relative">
                    <table className="w-full text-left border-collapse">
                        <thead className="sticky top-0 bg-white border-b border-slate-200 z-10 shadow-sm">
                            <tr>
                                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Customer ID</th>
                                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest text-right">Total Spend</th>
                                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Risk Score</th>
                                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Last Active</th>
                                <th className="px-6 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Primary Signal</th>
                                <th className="px-6 py-3 w-8"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {activeList.map((c) => (
                                <tr key={c.id} onClick={() => onCustomerSelect(c)} className="hover:bg-indigo-50/30 cursor-pointer transition-colors group">
                                    <td className="px-6 py-4 text-[11px] font-bold text-slate-700 font-mono">{c.id}</td>
                                    <td className="px-6 py-4 text-[12px] font-black text-slate-900 text-right">${c.spend.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black border ${c.risk >= 70 ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                            c.risk >= 40 ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                'bg-emerald-50 text-emerald-700 border-emerald-100'
                                            }`}>
                                            {c.risk} INDEX
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-[11px] font-bold text-slate-500">{c.lastActive}</td>
                                    <td className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase">{c.primaryDriver}</td>
                                    <td className="px-6 py-4 text-center">
                                        <ChevronRight size={14} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ItemRiskConsole;
