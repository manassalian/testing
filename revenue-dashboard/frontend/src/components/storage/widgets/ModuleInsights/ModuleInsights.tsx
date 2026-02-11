import React, { useMemo, useState } from 'react';
import { TrendingUp, Users, Target, DollarSign, ArrowRight, Info } from 'lucide-react';
import { cn } from '@/utils/classnames';

export interface ModuleAdoption {
    moduleName: string;
    totalCustomers: number;
    adoptingCustomers: number;
    adoptionRate: number;
    revenue: number;
    revenuePerCustomer: number;
}

export interface ModulePair {
    moduleA: string;
    moduleB: string;
    bothCount: number;
    onlyACount: number;
    affinityScore: number;
    opportunityRevenue: number;
}

export interface ModuleInsightsProps {
    productId: string | null;
    subItems: any[];
}

// --- Helper Functions ---

const getColorFromAffinity = (score: number) => {
    if (score >= 70) return 'bg-emerald-500';
    if (score >= 50) return 'bg-blue-500';
    if (score >= 30) return 'bg-amber-500';
    return 'bg-slate-200';
};

const getBarColor = (rate: number) => {
    if (rate >= 70) return 'bg-emerald-500';
    if (rate >= 40) return 'bg-blue-500';
    return 'bg-amber-500';
};

// --- Mock Data Calculation Helpers ---

const calculateAdoptionMetrics = (subItems: any[]): ModuleAdoption[] => {
    const adoptionRates = [100, 85, 68, 45, 32, 18, 12, 8];
    return subItems.slice(0, 8).map((item, i) => {
        const rate = adoptionRates[i] || Math.floor(Math.random() * 20 + 5);
        const totalCustomers = 450;
        const adoptingCustomers = Math.floor(totalCustomers * (rate / 100));
        return {
            moduleName: item.name,
            totalCustomers,
            adoptingCustomers,
            adoptionRate: rate,
            revenue: Math.random() * 500000 + 100000,
            revenuePerCustomer: Math.random() * 5000 + 1000
        };
    });
};

const calculateCrossSellMatrix = (subItems: any[]): number[][] => {
    const size = Math.min(5, subItems.length);
    const matrix: number[][] = [];
    for (let i = 0; i < size; i++) {
        matrix[i] = [];
        for (let j = 0; j < size; j++) {
            if (i === j) {
                matrix[i][j] = 100;
            } else {
                const distance = Math.abs(i - j);
                matrix[i][j] = Math.max(15, Math.floor(85 - (distance * 15) + Math.random() * 10));
            }
        }
    }
    return matrix;
};

// --- Sub-Components ---

export const ModuleAdoptionFunnel: React.FC<{ subItems: any[] }> = ({ subItems }) => {
    const metrics = useMemo(() => calculateAdoptionMetrics(subItems), [subItems]);
    const totalOpportunities = useMemo(() =>
        metrics.reduce((acc, m) => acc + (m.totalCustomers - m.adoptingCustomers), 0)
        , [metrics]);
    const avgModules = (metrics.reduce((acc, m) => acc + m.adoptionRate, 0) / 100).toFixed(1);

    return (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <header className="flex justify-between items-center">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Module Adoption Funnel</h4>
                <Users size={16} className="text-slate-300" />
            </header>

            <div className="space-y-4">
                {metrics.map((m, i) => (
                    <div key={i} className="group relative">
                        <div className="flex justify-between items-end mb-1">
                            <span className="text-[11px] font-bold text-slate-700 truncate max-w-[70%]">{m.moduleName}</span>
                            <span className="text-[10px] font-black text-slate-900">{m.adoptionRate}%</span>
                        </div>
                        <div className="w-full h-6 bg-slate-50 rounded-md overflow-hidden relative">
                            <div
                                className={cn('h-full transition-all duration-1000 ease-out opacity-80 group-hover:opacity-100', getBarColor(m.adoptionRate))}
                                style={{ width: `${m.adoptionRate}%` }}
                            />
                            {/* Hover Tooltip */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                <span className="text-[9px] font-black text-white drop-shadow-sm uppercase">
                                    Rev: ${(m.revenue / 1000).toFixed(0)}k | {m.adoptingCustomers} Users
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex gap-4">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Cross-Sell</span>
                        <span className="text-[11px] font-black text-slate-900">{totalOpportunities}</span>
                    </div>
                    <div className="h-6 w-px bg-slate-100" />
                    <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Avg Modules</span>
                        <span className="text-[11px] font-black text-slate-900">{avgModules}</span>
                    </div>
                </div>
                <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-lg text-[9px] font-black text-indigo-700 uppercase tracking-widest hover:bg-indigo-100 transition-all active:scale-95">
                    View Expansion Targets <ArrowRight size={12} />
                </button>
            </div>
        </div>
    );
};

export const ModuleCrossSellMatrix: React.FC<{ subItems: any[] }> = ({ subItems }) => {
    const size = Math.min(5, subItems.length);
    const labels = useMemo(() => subItems.slice(0, size).map(s => s.name.split('-').pop()), [subItems, size]);

    // Cross-sell affinity calculation logic:
    // If 450 customers use Module A, and 324 of them also use Module B, 
    // then affinity from A to B = 324 / 450 = 72%.
    // This means 72% of Module A customers also use Module B.
    // The onlyACount (450 - 324 = 126) represents the upsell opportunity - customers who have A but not B.
    const matrixData = useMemo(() => {
        const data: { score: number, both: number, totalA: number }[][] = [];
        const totalCustomers = 450;

        for (let i = 0; i < size; i++) {
            data[i] = [];
            for (let j = 0; j < size; j++) {
                if (i === j) {
                    data[i][j] = { score: 100, both: totalCustomers, totalA: totalCustomers };
                } else {
                    const distance = Math.abs(i - j);
                    const score = Math.max(15, Math.floor(85 - (distance * 15) + Math.random() * 10));
                    const totalA = Math.floor(totalCustomers * (Math.max(20, 100 - i * 15) / 100));
                    const both = Math.floor(totalA * (score / 100));
                    data[i][j] = { score, both, totalA };
                }
            }
        }
        return data;
    }, [size]);

    const [hoveredCell, setHoveredCell] = useState<{ i: number, j: number } | null>(null);

    return (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <header className="flex justify-between items-center">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Module Cross-Sell Affinity</h4>
                <Target size={16} className="text-slate-300" />
            </header>

            {/* Explanation Box */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex gap-3">
                <Info size={20} className="text-indigo-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                    <h5 className="text-[10px] font-black text-indigo-900 uppercase tracking-widest leading-none">How to Read This Matrix</h5>
                    <p className="text-[10px] font-bold text-indigo-700 leading-relaxed">
                        Each cell shows what percentage of customers using the row module also use the column module.
                        Example: If cell at row A column B shows 72%, then 72% of Module A customers also use Module B.
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-center">
                <div className="grid" style={{ gridTemplateColumns: `repeat(${size + 1}, minmax(0, 1fr))` }}>
                    <div className="w-10 h-8" />
                    {labels.map((l, i) => (
                        <div key={i} className="w-16 h-8 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase">{l}</div>
                    ))}

                    {matrixData.map((row, i) => (
                        <React.Fragment key={i}>
                            <div className="w-10 h-12 flex items-center justify-end pr-3 text-[10px] font-black text-slate-400 uppercase">{labels[i]}</div>
                            {row.map((cell, j) => (
                                <div
                                    key={j}
                                    onMouseEnter={() => setHoveredCell({ i, j })}
                                    onMouseLeave={() => setHoveredCell(null)}
                                    className={cn('w-16 h-12 border border-white relative cursor-pointer transition-all hover:scale-105 hover:z-10 hover:shadow-lg', i === j ? 'bg-slate-900' : getColorFromAffinity(cell.score))}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className={cn('text-[10px] font-black', i === j ? 'text-white' : cell.score < 30 ? 'text-slate-500' : 'text-white/90')}>
                                            {cell.score}
                                        </span>
                                    </div>
                                    {hoveredCell?.i === i && hoveredCell?.j === j && (
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white rounded-lg pointer-events-none whitespace-nowrap z-50 shadow-2xl border border-slate-700">
                                            <div className="flex items-center gap-1.5 mb-1 text-[9px] font-black border-b border-slate-700 pb-1">
                                                {labels[i]} <ArrowRight size={8} className="text-slate-400" /> {labels[j]}
                                            </div>
                                            <div className="text-[8px] font-bold text-emerald-400 leading-tight">
                                                {cell.both} customers use both
                                            </div>
                                            <div className="text-[8px] font-bold text-slate-400 leading-tight">
                                                of {cell.totalA} using {labels[i]}
                                            </div>
                                            <div className="text-[10px] font-black text-white mt-0.5">
                                                {cell.score}% adoption rate
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-4">
                <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none">Top Cross-Sell Opportunities</h5>
                <div className="space-y-2">
                    {[
                        { from: labels[0], to: labels[1], count: 145, rev: 82, target: 126 },
                        { from: labels[1], to: labels[2], count: 98, rev: 54, target: 84 },
                        { from: labels[0], to: labels[2], count: 87, rev: 41, target: 112 }
                    ].map((opp, idx) => (
                        <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl group hover:bg-white transition-colors border border-transparent hover:border-slate-100">
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className="text-[10px] font-black text-slate-900">{opp.from}</span>
                                    <ArrowRight size={10} className="text-slate-300" />
                                    <span className="text-[10px] font-black text-slate-900">{opp.to}</span>
                                </div>
                                <span className="text-[8px] font-bold text-slate-400 uppercase">
                                    {opp.target} customers have {opp.from} but not {opp.to}
                                </span>
                            </div>
                            <div className="text-right flex items-center gap-4">
                                <div className="flex flex-col items-end">
                                    <span className="text-[10px] font-black text-emerald-700">${opp.rev}k</span>
                                    <span className="text-[8px] font-bold text-slate-400 uppercase">Potent. Rev</span>
                                </div>
                                <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center text-slate-300 group-hover:text-indigo-600 transition-colors">
                                    <ArrowRight size={14} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 hover:bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-100">
                    Generate Campaign List <TrendingUp size={14} />
                </button>
            </div>
        </div>
    );
};

const ModuleInsights: React.FC<ModuleInsightsProps> = ({ productId, subItems }) => {
    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">
            <ModuleAdoptionFunnel subItems={subItems} />
            <ModuleCrossSellMatrix subItems={subItems} />
        </div>
    );
};

export default ModuleInsights;
