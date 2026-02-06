import React, { useMemo, useEffect, useState } from 'react';
import {
    X,
    TrendingUp,
    Target,
    DollarSign,
    ArrowRight,
    Package,
    AlertTriangle,
    CheckCircle2,
    Activity,
    History,
    ArrowUp,
    ArrowDown,
    MapPin,
    Calendar,
    ChevronRight,
    Minus,
    Plus
} from 'lucide-react';

// --- Types ---
export interface Transaction {
    month: string; // YYYYMM
    revenue: number;
    product: string;
}

export interface Customer {
    id: string;
    name: string;
    country: string;
    segment: 'Enterprise' | 'SMB';
    transactions: Transaction[];
}

interface CustomerInspectorProps {
    customer: Customer | null | any; // Any for flexibility with current App.tsx mock
    onClose: () => void;
}

// --- Helper Functions ---

const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

const getMonthName = (yyyymm: string) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const m = parseInt(yyyymm.slice(4)) - 1;
    return months[m] || yyyymm;
};

// --- Sub-Components ---

const Sparkline: React.FC<{ data: number[], color: string }> = ({ data, color }) => {
    const max = Math.max(...data, 1);
    const points = data.map((d, i) => `${(i / (data.length - 1)) * 100},${50 - (d / max) * 40}`).join(' ');

    return (
        <svg viewBox="0 0 100 50" className="w-full h-12 overflow-visible">
            <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.2 }} />
                    <stop offset="100%" style={{ stopColor: color, stopOpacity: 0 }} />
                </linearGradient>
            </defs>
            <path d={`M 0 50 L 0 ${50 - (data[0] / max) * 40} L ${points} L 100 50 Z`} fill="url(#grad)" />
            <polyline fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={points} />
        </svg>
    );
};

const TimelineChart: React.FC<{ data: any[], height?: number }> = ({ data, height = 250 }) => {
    const maxVal = Math.max(...data.map(d => d.revenue), 1000) * 1.2;
    const padding = 60;
    const w = 500;
    const h = height;

    const getX = (i: number) => (i / (data.length - 1)) * (w - padding * 2) + padding;
    const getY = (v: number) => h - padding - (v / maxVal) * (h - padding * 2);

    const linePoints = data.map((d, i) => `${getX(i)},${getY(d.revenue)}`).join(' ');

    // Annotations Logic
    const peakIndex = data.reduce((maxI, d, i, arr) => d.revenue > arr[maxI].revenue ? i : maxI, 0);

    const events = useMemo(() => {
        const results = [];
        for (let i = 1; i < data.length; i++) {
            const drop = ((data[i].revenue - data[i - 1].revenue) / data[i - 1].revenue);
            if (drop < -0.3) results.push({ type: 'drop', index: i, val: drop });
        }
        // Dummy product events
        results.push({ type: 'add', index: 3, label: 'Added Module C' });
        results.push({ type: 'remove', index: 15, label: 'Dropped Module B' });
        return results;
    }, [data]);

    return (
        <div className="relative bg-white rounded-xl border border-slate-100 p-4">
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full overflow-visible">
                {/* Y-Axis Labels */}
                {[0, 0.5, 1].map(p => (
                    <text key={p} x={padding - 10} y={getY(maxVal * p / 1.2)} textAnchor="end" className="text-[9px] font-bold fill-slate-300">
                        ${(maxVal * p / 1200).toFixed(0)}k
                    </text>
                ))}

                {/* Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map(p => (
                    <line
                        key={p}
                        x1={padding} y1={getY(maxVal * p / 1.2)}
                        x2={w - padding} y2={getY(maxVal * p / 1.2)}
                        stroke="#f8fafc" strokeWidth="1"
                    />
                ))}

                {/* Main Line */}
                <polyline
                    fill="none" stroke="#6366f1" strokeWidth="3"
                    strokeLinecap="round" strokeLinejoin="round"
                    points={linePoints}
                />

                {/* Area Fill */}
                <path
                    d={`M ${padding} ${h - padding} L ${linePoints} L ${w - padding} ${h - padding} Z`}
                    fill="rgba(99, 102, 241, 0.05)"
                />

                {/* Peak Marker */}
                <circle cx={getX(peakIndex)} cy={getY(data[peakIndex].revenue)} r="5" fill="#10b981" stroke="white" strokeWidth="2" />
                <text x={getX(peakIndex)} y={getY(data[peakIndex].revenue) - 15} textAnchor="middle" className="text-[10px] font-black fill-emerald-600">
                    Peak: {formatCurrency(data[peakIndex].revenue)}
                </text>

                {/* Events */}
                {events.map((ev, i) => (
                    <g key={i}>
                        {ev.type === 'drop' && (
                            <circle cx={getX(ev.index)} cy={getY(data[ev.index].revenue)} r="4" fill="#ef4444" stroke="white" strokeWidth="2" />
                        )}
                        {ev.type === 'add' && (
                            <g transform={`translate(${getX(ev.index) - 8}, ${h - 30})`}>
                                <rect width="16" height="16" rx="4" fill="#10b981" />
                                <text x="8" y="12" textAnchor="middle" fill="white" className="text-[12px] font-bold">+</text>
                                <text x="8" y="25" textAnchor="middle" className="text-[8px] font-black fill-emerald-700 uppercase">{ev.label}</text>
                            </g>
                        )}
                        {ev.type === 'remove' && (
                            <g transform={`translate(${getX(ev.index) - 8}, ${h - 30})`}>
                                <rect width="16" height="16" rx="4" fill="#ef4444" />
                                <text x="8" y="11" textAnchor="middle" fill="white" className="text-[12px] font-bold">-</text>
                                <text x="8" y="25" textAnchor="middle" className="text-[8px] font-black fill-rose-700 uppercase">{ev.label}</text>
                            </g>
                        )}
                    </g>
                ))}

                {/* X-Axis Labels (Every 6 months) */}
                {data.filter((_, i) => i % 6 === 0).map((d, i) => (
                    <text key={i} x={getX(i * 6)} y={h - 10} textAnchor="middle" className="text-[9px] font-bold fill-slate-400">
                        {d.month.slice(4)}/{d.month.slice(2, 4)}
                    </text>
                ))}
            </svg>
        </div>
    );
};

const CustomerInspector: React.FC<CustomerInspectorProps> = ({ customer, onClose }) => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (customer) {
            setIsOpen(true);
        } else {
            setIsOpen(false);
        }
    }, [customer]);

    // Data Processing Logic
    const metrics = useMemo(() => {
        if (!customer) return null;

        // Mock data logic if transactions missing (for demo)
        const tx = customer.transactions || Array.from({ length: 24 }).map((_, i) => ({
            month: `202${i < 12 ? '4' : '5'}${String((i % 12) + 1).padStart(2, '0')}`,
            revenue: 2000 + Math.random() * 3000 - (i > 18 ? 1000 : 0),
            product: 'Main Module'
        }));

        const recentRev = tx[tx.length - 1].revenue;
        const prevRev = tx[tx.length - 2].revenue;
        const mrrTrend = ((recentRev - prevRev) / prevRev) * 100;
        const ltv = tx.reduce((sum: number, t: any) => sum + t.revenue, 0);

        const last3Avg = (tx[23].revenue + tx[22].revenue + tx[21].revenue) / 3;
        const prev3Avg = (tx[20].revenue + tx[19].revenue + tx[18].revenue) / 3;
        const yoyTrend = ((last3Avg - prev3Avg) / prev3Avg) * 100;

        const maxRev = Math.max(...tx.map((t: any) => t.revenue));
        const peakMonth = tx.find((t: any) => t.revenue === maxRev);

        // Churn Probability Calculation
        let riskScore = 0;
        if (yoyTrend < -20) riskScore += 30;
        if (recentRev < maxRev * 0.5) riskScore += 25;
        if (tx.slice(-3).every((t: any) => t.revenue === 0)) riskScore += 40;

        return {
            transactions: tx,
            mrr: recentRev,
            mrrTrend,
            ltv,
            yoyTrend,
            peak: { val: maxRev, month: peakMonth?.month },
            churnProb: Math.min(100, riskScore + Math.floor(Math.random() * 20))
        };
    }, [customer]);

    if (!customer) return null;

    return (
        <div className={`fixed inset-0 z-[100] flex justify-end transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity"
                onClick={() => { setIsOpen(false); setTimeout(onClose, 300); }}
            />

            {/* Side Panel */}
            <div className={`h-full w-[600px] bg-slate-50 shadow-2xl relative transition-transform duration-500 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* Header (Section 1) */}
                <header className="shrink-0 bg-white border-b border-slate-200 p-8 flex justify-between items-start relative z-10">
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none">{customer.name || customer.id}</h2>
                            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase rounded border border-indigo-100 italic">Enterprise</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider">
                                <span className="text-lg">🇩🇰</span> ID: {customer.id} | Denmark
                            </div>
                        </div>
                        <div className="flex gap-2 mt-1">
                            {metrics?.ltv! > 50000 && <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-[9px] font-black uppercase tracking-widest rounded-full border border-emerald-100">High Value</span>}
                            {metrics?.churnProb! > 60 && <span className="px-3 py-1 bg-rose-50 text-rose-700 text-[9px] font-black uppercase tracking-widest rounded-full border border-rose-100">At Risk</span>}
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100">Active</span>
                        </div>
                    </div>
                    <button
                        onClick={() => { setIsOpen(false); setTimeout(onClose, 300); }}
                        className="p-3 hover:bg-slate-50 rounded-full transition-all text-slate-400 hover:text-slate-900 border border-transparent hover:border-slate-100 shadow-sm"
                    >
                        <X size={24} />
                    </button>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-rose-500 opacity-50" />
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-thin scrollbar-thumb-slate-200">

                    {/* Section 2: Revenue Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <DollarSign size={16} className="text-indigo-600" />
                                <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Revenue Summary</h4>
                            </div>
                            <div className="grid grid-cols-2 gap-8 mb-8">
                                <div>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Monthly Recurring</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black text-slate-900">{formatCurrency(metrics?.mrr!)}</span>
                                        <span className={`text-[11px] font-black flex items-center gap-0.5 ${metrics?.mrrTrend! >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                            {metrics?.mrrTrend! >= 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                                            {Math.abs(metrics?.mrrTrend!).toFixed(1)}%
                                        </span>
                                    </div>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase mt-1 block">vs last month</span>
                                </div>
                                <div>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Lifetime Value (LTV)</span>
                                    <div className="text-3xl font-black text-slate-900">{formatCurrency(metrics?.ltv!)}</div>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase mt-1 block">Accumulated gross</span>
                                </div>
                            </div>

                            <div className="mb-6">
                                <Sparkline data={metrics?.transactions.slice(-12).map((t: any) => t.revenue)!} color="#6366f1" />
                                <div className="flex justify-between text-[8px] font-black text-slate-300 uppercase mt-2">
                                    <span>12 Months Ago</span>
                                    <span>Current Month</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-[10px] font-bold">
                                <div className="flex gap-4">
                                    <span className="text-slate-400 uppercase">YoY Growth: <span className={metrics?.yoyTrend! >= 0 ? 'text-emerald-600 font-black' : 'text-rose-600 font-black'}>
                                        {metrics?.yoyTrend! >= 0 ? '↑' : '↓'} {Math.abs(metrics?.yoyTrend!).toFixed(0)}%
                                    </span></span>
                                    <span className="text-slate-400 uppercase">Peak: <span className="text-slate-900 font-black">{formatCurrency(metrics?.peak.val!)}</span> ({getMonthName(metrics?.peak.month!)})</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Product Portfolio */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <Package size={16} className="text-indigo-600" />
                                <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Product Portfolio</h4>
                            </div>

                            <div className="space-y-1">
                                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center shadow-sm">
                                            <Minus size={14} className="text-slate-400" />
                                        </div>
                                        <div>
                                            <span className="text-[11px] font-black text-slate-900 uppercase">Construction Hub</span>
                                            <div className="text-[9px] font-bold text-slate-400 uppercase">Business Unit</div>
                                        </div>
                                    </div>
                                    <CheckCircle2 size={16} className="text-emerald-500" />
                                </div>
                                <div className="ml-6 border-l-2 border-slate-100 pl-4 space-y-1 py-1">
                                    <div className="p-2.5 hover:bg-slate-50 rounded-lg flex items-center justify-between transition-colors">
                                        <div className="flex items-center gap-2">
                                            <ChevronRight size={12} className="text-slate-300" />
                                            <span className="text-[11px] font-bold text-slate-700">Project Engine V4</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">24/24 Months</span>
                                            <span className="text-[10px] font-black text-slate-900">$1,450</span>
                                        </div>
                                    </div>
                                    <div className="p-2.5 hover:bg-slate-50 rounded-lg flex items-center justify-between transition-colors">
                                        <div className="flex items-center gap-2">
                                            <ChevronRight size={12} className="text-slate-300" />
                                            <span className="text-[11px] font-bold text-slate-700">Cost Controller</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[9px] font-black text-rose-400 uppercase tracking-tighter italic">Dropped Aug '25</span>
                                            <span className="text-[10px] font-black text-slate-300 strike">$900</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[10px] font-black text-slate-900 uppercase">Platform Adoption</span>
                                    <span className="text-[10px] font-black text-slate-400 uppercase">2 of 5 Product Items</span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 w-2/5" />
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[10px] font-black text-indigo-700 uppercase">
                                        <TrendingUp size={12} /> 3 Cross-sell Opportunities
                                    </div>
                                    <ArrowRight size={14} className="text-indigo-400" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Risk Indicators */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-8">
                                <div className="flex items-center gap-2">
                                    <AlertTriangle size={16} className="text-rose-600" />
                                    <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Risk Assessment</h4>
                                </div>
                                <div className={`px-4 py-2 rounded-xl border flex flex-col items-center min-w-[120px] ${metrics?.churnProb! > 60 ? 'bg-rose-50 border-rose-100' : metrics?.churnProb! > 40 ? 'bg-amber-50 border-amber-100' : 'bg-emerald-50 border-emerald-100'}`}>
                                    <span className={`text-[9px] font-black uppercase tracking-widest mb-1 ${metrics?.churnProb! > 60 ? 'text-rose-400' : metrics?.churnProb! > 40 ? 'text-amber-400' : 'text-emerald-400'}`}>Churn Risk</span>
                                    <span className={`text-2xl font-black ${metrics?.churnProb! > 60 ? 'text-rose-700' : metrics?.churnProb! > 40 ? 'text-amber-700' : 'text-emerald-700'}`}>{metrics?.churnProb}%</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {metrics?.churnProb! > 60 && (
                                    <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl space-y-3">
                                        <div className="text-[10px] font-black text-rose-700 uppercase tracking-widest flex items-center gap-2">
                                            <Minus size={12} className="bg-rose-700 text-white rounded-full" /> HIGH RISK SIGNALS
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-start gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                                                <p className="text-[11px] font-bold text-rose-900/70 leading-relaxed">
                                                    Revenue down <span className="text-rose-700 font-black">45%</span> (3-month trend)
                                                    <span className="block text-[9px] font-bold opacity-60">$2,450 → $1,347</span>
                                                </p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                                                <p className="text-[11px] font-bold text-rose-900/70 leading-relaxed">
                                                    No commerce activity detected for <span className="text-rose-700 font-black">2 consecutive months</span> (Nov-Dec)
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-xl space-y-3">
                                    <div className="text-[10px] font-black text-amber-700 uppercase tracking-widest flex items-center gap-2">
                                        <Minus size={12} className="bg-amber-700 text-white rounded-full" /> MEDIUM RISK SIGNALS
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-start gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                            <p className="text-[11px] font-bold text-amber-900/70 leading-relaxed">
                                                Stopped using <span className="text-amber-700 font-black">Cost Controller</span> (Lost $900/mo)
                                            </p>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                            <p className="text-[11px] font-bold text-amber-900/70 leading-relaxed">
                                                Revenue 70% below peak of {formatCurrency(metrics?.peak.val!)} (May 2025)
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 5: Revenue History */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-6">
                                <History size={16} className="text-indigo-600" />
                                <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Revenue Timeline (24 Months)</h4>
                            </div>

                            <TimelineChart data={metrics?.transactions!} />

                            <div className="mt-8 grid grid-cols-3 gap-6 pt-6 border-t border-slate-50">
                                <div className="flex flex-col">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase">24mo Revenue</span>
                                    <span className="text-sm font-black text-slate-900">{formatCurrency(metrics?.ltv!)}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase">Avg Monthly</span>
                                    <span className="text-sm font-black text-slate-900">{formatCurrency(metrics?.ltv! / 24)}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[9px] font-bold text-slate-400 uppercase">Activity Rate</span>
                                    <span className="text-sm font-black text-emerald-600">82% (20/24)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-20" /> {/* Bottom Padding */}
                </div>

                {/* Fixed Footer Actions */}
                <div className="shrink-0 p-8 bg-white border-t border-slate-200 grid grid-cols-2 gap-4">
                    <button className="py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-100 transition-all flex items-center justify-center gap-2 active:scale-95">
                        <Activity size={16} /> CRM Engagement
                    </button>
                    <button className="py-4 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2 active:scale-95">
                        <Plus size={16} /> Initiate Recovery
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CustomerInspector;
