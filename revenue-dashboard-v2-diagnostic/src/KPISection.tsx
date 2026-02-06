import React, { useState } from 'react';
import { TrendingUp, Users, AlertTriangle, Activity, ArrowUpRight, ArrowDownRight, Zap, ChevronRight, BarChart3, Target, Calendar } from 'lucide-react';

// --- Types ---
interface KPISectionProps {
    scope: 'BU' | 'Product' | 'SubProduct' | 'Item';
    title?: string;
}

// --- Visual Components ---

const RevenueDetail = () => (
    <div className="flex gap-6 h-full items-center animate-in fade-in duration-700">
        <div className="flex-1 h-32 relative">
            {/* 12 Month Line Chart Mock */}
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                <defs>
                    <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ecfdf5" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#ecfdf5" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d="M 0 85 L 9 80 L 18 82 L 27 75 L 36 78 L 45 65 L 54 68 L 63 55 L 72 58 L 81 45 L 90 48 L 100 35 L 100 100 L 0 100 Z" fill="url(#revArea)" />
                <path d="M 0 85 L 9 80 L 18 82 L 27 75 L 36 78 L 45 65 L 54 68 L 63 55 L 72 58 L 81 45 L 90 48 L 100 35" fill="none" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 0 85 L 100 35" fill="none" stroke="#047857" strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />
            </svg>
            <div className="flex justify-between mt-2 text-[8px] font-black text-slate-300 uppercase tracking-widest">
                <span>12M AGO</span>
                <span>CURRENT</span>
            </div>
        </div>
        <div className="w-48 space-y-3">
            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                <span className="block text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-1">Avg Rev / Customer</span>
                <span className="text-xl font-black text-emerald-700">$613.52</span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
                <span>Volatility</span>
                <span className="text-slate-900">Low (2.4%)</span>
            </div>
        </div>
    </div>
);

const ChurnDetail = () => (
    <div className="flex gap-6 h-full items-center animate-in fade-in duration-700">
        <div className="flex-1 h-32 relative">
            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* Active Accounts (Bars) */}
                {[6500, 6600, 6550, 6700, 6750, 6800, 6780, 6845, 6900, 7100, 7050, 7200].map((v, i) => (
                    <rect key={i} x={i * 8.3 + 1} y={100 - (v / 8000 * 100)} width="6" height={v / 8000 * 100} fill="#f1f5f9" rx="1" />
                ))}
                {/* Churn Rate (Line) */}
                <path d="M 0 70 L 10 75 L 20 65 L 30 68 L 40 55 L 50 58 L 60 45 L 70 42 L 80 50 L 90 35 L 100 40" fill="none" stroke="#4338ca" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="flex justify-between mt-2 text-[8px] font-black text-slate-300 uppercase tracking-widest">
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-sm bg-slate-100" /> Active Count</div>
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-indigo-700" /> Churn Rate %</div>
            </div>
        </div>
        <div className="w-48 space-y-3">
            <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
                <span className="block text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">Retention Rate</span>
                <span className="text-xl font-black text-indigo-700">96.5%</span>
            </div>
            <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 flex justify-between items-center text-[10px]">
                <span className="font-bold text-slate-400 uppercase">Churned (Count)</span>
                <span className="font-black text-slate-900">242</span>
            </div>
        </div>
    </div>
);

const RiskDetail = () => (
    <div className="flex gap-8 h-full items-center animate-in fade-in duration-700">
        <div className="flex-1 h-36 relative">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <defs>
                    <linearGradient id="safeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
                    </linearGradient>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#e11d48" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#e11d48" stopOpacity="0.1" />
                    </linearGradient>
                </defs>
                {/* Safe Revenue Area (Bottom) */}
                <path d="M 0 80 Q 25 75, 50 82 T 100 78 L 100 100 L 0 100 Z" fill="url(#safeGrad)" />
                <path d="M 0 80 Q 25 75, 50 82 T 100 78" fill="none" stroke="#10b981" strokeWidth="1" />

                {/* At-Risk Revenue Area (Stacked on top) */}
                {/* Visual note: we draw from the safe line upwards to the 'total' line */}
                <path d="M 0 80 Q 25 75, 50 82 T 100 78 L 100 65 Q 75 72, 50 60 T 0 55 Z" fill="url(#riskGrad)" />
                <path d="M 0 55 Q 25 68, 50 60 T 100 65" fill="none" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="absolute top-0 right-0 flex gap-4 text-[8px] font-black uppercase tracking-widest p-2">
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-rose-700" /> At-Risk</div>
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-700" /> Safe</div>
            </div>
        </div>
        <div className="w-56 space-y-4">
            <div className="space-y-2">
                <div className="flex justify-between items-center bg-rose-50 border border-rose-100 p-2 rounded-lg">
                    <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest">Contributing Accounts</span>
                    <span className="text-sm font-black text-rose-600">128</span>
                </div>
                <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-2 rounded-lg">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Growth in Risk</span>
                    <span className="text-xs font-black text-rose-600">+4.2% ↑</span>
                </div>
            </div>
            <p className="text-[9px] font-bold text-slate-400 leading-tight uppercase tracking-tight">
                Exposure is primarily concentrated in the <span className="text-slate-900 font-black">Renewable Assets</span> segment.
            </p>
        </div>
    </div>
);

const ConcentrationDetail = () => (
    <div className="flex gap-8 h-full items-center animate-in fade-in duration-700">
        <div className="flex-1 h-36 relative flex items-end gap-1.5 pb-6">
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path
                    d="M 5 80 L 15 65 L 25 55 L 35 48 L 45 43 L 55 40 L 65 38 L 75 37 L 85 36.5 L 95 36"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="4 2"
                />
                {/* Points on the line */}
                {[80, 65, 55, 48, 43, 40, 38, 37, 36.5, 36].map((y, i) => (
                    <circle key={i} cx={5 + i * 10} cy={y} r="1.5" fill="#6366f1" />
                ))}
            </svg>
            {[100, 85, 70, 55, 45, 35, 25, 20, 15, 12].map((h, i) => (
                <div key={i} className="flex-1 bg-slate-100 rounded-t-sm relative group overflow-hidden" style={{ height: `${h * 0.8}%` }}>
                    <div className="absolute inset-0 bg-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-1 inset-x-0 text-[6px] font-black text-slate-400 text-center uppercase opacity-0 group-hover:opacity-100">P{i + 1}</div>
                </div>
            ))}
        </div>
        <div className="w-56 space-y-4">
            <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span>Cumulative Rev</span>
                    <span className="text-indigo-700">82.4%</span>
                </div>
                <div className="h-1 w-full bg-indigo-50 rounded-full overflow-hidden">
                    <div className="h-full w-[82%] bg-indigo-700 rounded-full opacity-60" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <span className="block text-[8px] font-black text-slate-400 uppercase mb-1">HHI Score</span>
                    <span className="text-sm font-black text-slate-900">0.182</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <span className="block text-[8px] font-black text-slate-400 uppercase mb-1">Gini Index</span>
                    <span className="text-sm font-black text-slate-900">0.42</span>
                </div>
            </div>
            <p className="text-[9px] font-bold text-slate-400 leading-tight uppercase tracking-tight">
                Top 3 products generate <span className="text-slate-900">55%</span> of total BU revenue.
            </p>
        </div>
    </div>
);

// --- Definitions ---
const CARDS = [
    {
        id: 1,
        label: "Revenue Performance",
        value: "$4.2M",
        trend: "+12.3% ↑",
        trendColor: "text-emerald-600",
        icon: <TrendingUp size={20} className="text-emerald-500" />,
        colorClass: "hover:border-emerald-200",
        ringClass: "ring-emerald-100 border-emerald-200",
        DetailComp: RevenueVisual,
        subLabel: "$613.5 ARPU"
    },
    {
        id: 2,
        label: "Retention & Churn",
        value: "3.5% Churn",
        trend: "96.5% Rec",
        trendColor: "text-emerald-600",
        icon: <Users size={20} className="text-indigo-500" />,
        colorClass: "hover:border-indigo-200",
        ringClass: "ring-indigo-100 border-indigo-200",
        DetailComp: ChurnVisual,
        subLabel: "6,845 Active"
    },
    {
        id: 3,
        label: "Revenue at Risk",
        value: "$850k",
        trend: "20.2%",
        trendColor: "text-rose-600",
        icon: <AlertTriangle size={20} className="text-rose-500" />,
        colorClass: "hover:border-rose-200",
        ringClass: "ring-rose-100 border-rose-200",
        DetailComp: RiskVisual,
        subLabel: "128 Accounts"
    },
    {
        id: 4,
        label: "Concentration Risk",
        value: "42% Revenue",
        trend: "Increasing",
        trendColor: "text-rose-600",
        icon: <Target size={20} className="text-indigo-500" />,
        colorClass: "hover:border-indigo-200",
        ringClass: "ring-indigo-100 border-indigo-200",
        DetailComp: ConcentrationVisual,
        subLabel: "HHI: 0.18"
    }
];

// Helper functions for the details content (renamed/wrapped to match new design)
function RevenueVisual() { return <RevenueDetail />; }
function ChurnVisual() { return <ChurnDetail />; }
function RiskVisual() { return <RiskDetail />; }
function ConcentrationVisual() { return <ConcentrationDetail />; }


const KPISection: React.FC<KPISectionProps> = ({ scope, title }) => {
    const [expandedIds, setExpandedIds] = useState<number[]>([]);

    const toggleCard = (id: number) => {
        setExpandedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [id] // Exclusive expansion as requested? Or multiple? Let's do exclusive for cleanest UI
        );
    };

    const activeId = expandedIds[0] || null;

    return (
        <div className="w-full mb-6">
            {title && (
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{title}</h3>
                </div>
            )}

            <div className="flex flex-wrap gap-4 relative">
                {CARDS.map((card) => {
                    const isExpanded = activeId === card.id;
                    const isDimmed = activeId && !isExpanded;

                    return (
                        <div
                            key={card.id}
                            onClick={() => toggleCard(card.id)}
                            className={`
                                relative bg-white border-2 rounded-2xl p-4 shadow-sm transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] cursor-pointer overflow-hidden
                                ${card.colorClass}
                                ${isExpanded ? `w-full order-first ${card.ringClass} ring-4 scale-[1.01] z-10 min-h-[180px]` : `w-[calc(25%-12px)] order-2 hover:-translate-y-1 h-24`}
                                ${isDimmed ? 'opacity-50 grayscale-[0.5] scale-95' : 'opacity-100'}
                            `}
                        >
                            <div className="flex flex-col h-full justify-between relative z-10">
                                {/* Header Row */}
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2.5">
                                        <div className={`p-1.5 rounded-lg bg-slate-50 transition-colors ${isExpanded ? 'scale-105' : ''}`}>
                                            {React.cloneElement(card.icon as React.ReactElement<any>, { size: isExpanded ? 20 : 16 })}
                                        </div>
                                        <div>
                                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">{card.label}</p>
                                            <div className="flex items-baseline gap-2">
                                                <h4 className={`font-black text-slate-900 tracking-tight leading-none transition-all ${isExpanded ? 'text-2xl' : 'text-lg'}`}>
                                                    {card.value}
                                                </h4>
                                                {(card as any).subLabel && !isExpanded && (
                                                    <span className={`text-[8px] font-bold uppercase tracking-widest ${card.id === 3 ? 'text-rose-500' : 'text-indigo-400'}`}>{(card as any).subLabel}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-50 border border-slate-100 ${isExpanded ? 'scale-105' : ''}`}>
                                        <span className={`text-[9px] font-black ${card.trendColor}`}>{card.trend}</span>
                                    </div>
                                </div>

                                {/* Expanded Content Area */}
                                {isExpanded && (
                                    <div className="mt-4 pt-4 border-t border-slate-100 flex-1">
                                        <card.DetailComp />
                                    </div>
                                )}

                                {/* Collapsed Interaction Hint */}
                                {!isExpanded && (
                                    <div className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ChevronRight size={12} className="text-slate-300" />
                                    </div>
                                )}
                            </div>

                            {/* Decorative Background Blob for expanded state */}
                            {isExpanded && (
                                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-slate-50 to-transparent rounded-bl-full -z-0 opacity-50 pointer-events-none" />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default KPISection;
