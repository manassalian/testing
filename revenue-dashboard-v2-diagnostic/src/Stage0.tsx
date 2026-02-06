import React, { useState, useMemo } from 'react';
import { Building2, TrendingUp, Users, AlertTriangle, ArrowUpRight, ArrowDownRight, X, PieChart, Globe, Info, Activity } from 'lucide-react';

// --- Types ---
interface BUData {
    id: string;
    name: string;
    icon: string;
    revenue: string;
    revenueValue: number;
    growth: number;
    customers: number;
    churn: number;
    health: number;
}

interface CountryData {
    id: string;
    name: string;
    code: string;
    revenue: number;
    customers: number;
    productCount: number;
    topBU: string;
    topBUPercent: number;
    flag: string;
    color: string;
}

// --- Mock Data ---
const BU_DATA: BUData[] = [
    {
        id: 'bu-construction',
        name: 'EG Construction',
        icon: '🏗️',
        revenue: '$4.2M',
        revenueValue: 4.2,
        growth: 12.3,
        customers: 6845,
        churn: 3.5,
        health: 92
    },
    {
        id: 'bu-healthcare',
        name: 'EG Healthcare',
        icon: '⚕️',
        revenue: '$5.8M',
        revenueValue: 5.8,
        growth: 5.2,
        customers: 4234,
        churn: 8.2,
        health: 78
    },
    {
        id: 'bu-energy',
        name: 'EG Energy Management Systems',
        icon: '⚡',
        revenue: '$1.8M',
        revenueValue: 1.8,
        growth: -2.1,
        customers: 3445,
        churn: 12.5,
        health: 65
    },
    {
        id: 'bu-fm',
        name: 'Facility Management',
        icon: '🏢',
        revenue: '$0.7M',
        revenueValue: 0.7,
        growth: 15.8,
        customers: 567,
        churn: 4.1,
        health: 88
    }
];

const COUNTRY_DATA: CountryData[] = [
    { id: 'be', name: 'Belgium', code: 'BE', revenue: 0.8, customers: 120, productCount: 1, topBU: 'EG Healthcare', topBUPercent: 100, flag: '🇧🇪', color: '#FDDA24' },
    { id: 'ch', name: 'Switzerland', code: 'CH', revenue: 1.2, customers: 85, productCount: 1, topBU: 'EG Energy Management Systems', topBUPercent: 100, flag: '🇨🇭', color: '#DA291C' },
    { id: 'de', name: 'Germany', code: 'DE', revenue: 3.5, customers: 1823, productCount: 3, topBU: 'EG Healthcare', topBUPercent: 45, flag: '🇩🇪', color: '#FFCE00' },
    { id: 'dk', name: 'Denmark', code: 'DK', revenue: 8.4, customers: 4500, productCount: 20, topBU: 'EG Healthcare', topBUPercent: 45, flag: '🇩🇰', color: '#C8102E' },
    { id: 'ee', name: 'Estonia', code: 'EE', revenue: 0.6, customers: 310, productCount: 2, topBU: 'EG Construction', topBUPercent: 50, flag: '🇪🇪', color: '#0072CE' },
    { id: 'es', name: 'Spain', code: 'ES', revenue: 0.9, customers: 420, productCount: 1, topBU: 'Facility Management', topBUPercent: 100, flag: '🇪🇸', color: '#F1BF00' },
    { id: 'fi', name: 'Finland', code: 'FI', revenue: 4.2, customers: 2100, productCount: 9, topBU: 'EG Construction', topBUPercent: 38, flag: '🇫🇮', color: '#003580' },
    { id: 'fr', name: 'France', code: 'FR', revenue: 1.1, customers: 560, productCount: 1, topBU: 'EG Healthcare', topBUPercent: 100, flag: '🇫🇷', color: '#002395' },
    { id: 'gb', name: 'United Kingdom', code: 'GB', revenue: 2.8, customers: 1400, productCount: 4, topBU: 'EG Healthcare', topBUPercent: 40, flag: '🇬🇧', color: '#00247D' },
    { id: 'ie', name: 'Ireland', code: 'IE', revenue: 0.7, customers: 290, productCount: 1, topBU: 'Facility Management', topBUPercent: 100, flag: '🇮🇪', color: '#169B62' },
    { id: 'is', name: 'Iceland', code: 'IS', revenue: 1.8, customers: 850, productCount: 3, topBU: 'EG Construction', topBUPercent: 45, flag: '🇮🇸', color: '#003897' },
    { id: 'it', name: 'Italy', code: 'IT', revenue: 0.8, customers: 320, productCount: 1, topBU: 'EG Energy Management Systems', topBUPercent: 100, flag: '🇮🇹', color: '#009246' },
    { id: 'jp', name: 'Japan', code: 'JP', revenue: 1.5, customers: 780, productCount: 1, topBU: 'EG Energy Management Systems', topBUPercent: 100, flag: '🇯🇵', color: '#BC002D' },
    { id: 'lt', name: 'Lithuania', code: 'LT', revenue: 0.5, customers: 240, productCount: 2, topBU: 'EG Construction', topBUPercent: 60, flag: '🇱🇹', color: '#FDB913' },
    { id: 'lu', name: 'Luxembourg', code: 'LU', revenue: 0.4, customers: 110, productCount: 1, topBU: 'EG Healthcare', topBUPercent: 100, flag: '🇱🇺', color: '#00A1DE' },
    { id: 'lv', name: 'Latvia', code: 'LV', revenue: 0.4, customers: 190, productCount: 1, topBU: 'EG Construction', topBUPercent: 100, flag: '🇱🇻', color: '#9E3039' },
    { id: 'nl', name: 'Netherlands', code: 'NL', revenue: 1.3, customers: 640, productCount: 1, topBU: 'EG Energy Management Systems', topBUPercent: 100, flag: '🇳🇱', color: '#21468B' },
    { id: 'no', name: 'Norway', code: 'NO', revenue: 7.2, customers: 3800, productCount: 17, topBU: 'EG Construction', topBUPercent: 40, flag: '🇳🇴', color: '#EF2B2D' },
    { id: 'pl', name: 'Poland', code: 'PL', revenue: 2.1, customers: 980, productCount: 3, topBU: 'EG Construction', topBUPercent: 50, flag: '🇵🇱', color: '#DC143C' },
    { id: 'ro', name: 'Romania', code: 'RO', revenue: 0.6, customers: 280, productCount: 1, topBU: 'EG Construction', topBUPercent: 100, flag: '🇷🇴', color: '#002B7F' },
    { id: 'se', name: 'Sweden', code: 'SE', revenue: 6.8, customers: 3200, productCount: 14, topBU: 'EG Healthcare', topBUPercent: 42, flag: '🇸🇪', color: '#006AA7' },
    { id: 'si', name: 'Slovenia', code: 'SI', revenue: 0.5, customers: 210, productCount: 2, topBU: 'EG Energy Management Systems', topBUPercent: 60, flag: '🇸🇮', color: '#003897' },
    { id: 'sj', name: 'Svalbard', code: 'SJ', revenue: 1.1, customers: 140, productCount: 4, topBU: 'EG Construction', topBUPercent: 80, flag: '🇸🇯', color: '#EF2B2D' },
    { id: 'sk', name: 'Slovakia', code: 'SK', revenue: 0.6, customers: 310, productCount: 2, topBU: 'EG Energy Management Systems', topBUPercent: 70, flag: '🇸🇰', color: '#0B4EA2' }
];

// --- Sparkline Component ---
const Sparkline = ({ trend }: { trend: 'up' | 'down' | 'stable' }) => {
    const points = useMemo(() => {
        const basePoints = Array.from({ length: 12 }).map((_, i) => {
            if (trend === 'up') return 50 - (i * 3) + Math.random() * 5;
            if (trend === 'down') return 20 + (i * 3) + Math.random() * 5;
            return 35 + Math.random() * 10;
        });
        return basePoints;
    }, [trend]);

    const pathD = `M 0 ${points[0]} ` + points.map((p, i) => `L ${(i / 11) * 100} ${p}`).join(' ');

    return (
        <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 100 60">
            <path
                d={pathD}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

// --- Donut Chart Component ---
const DonutChart = ({ onSelect }: { onSelect: (id: string | null) => void }) => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const sortedData = useMemo(() => {
        return [...COUNTRY_DATA].sort((a, b) => b.revenue - a.revenue);
    }, []);

    const totalRev = sortedData.reduce((acc, curr) => acc + curr.revenue, 0);

    const slices = useMemo(() => {
        let currentAngle = 0;
        return sortedData.map(c => {
            const angle = (c.revenue / totalRev) * 360;
            const slice = {
                id: c.id,
                name: c.name,
                flag: c.flag,
                start: currentAngle,
                angle: angle,
                color: `hsl(${220}, 70%, ${85 - (c.revenue / sortedData[0].revenue) * 50}%)`
            };
            currentAngle += angle;
            return slice;
        });
    }, [sortedData, totalRev]);

    const getArcPath = (startAngle: number, endAngle: number, radius: number, innerRadius: number) => {
        const startRad = (startAngle - 90) * Math.PI / 180;
        const endRad = (endAngle - 90) * Math.PI / 180;

        const x1 = 50 + radius * Math.cos(startRad);
        const y1 = 50 + radius * Math.sin(startRad);
        const x2 = 50 + radius * Math.cos(endRad);
        const y2 = 50 + radius * Math.sin(endRad);

        const ix1 = 50 + innerRadius * Math.cos(endRad);
        const iy1 = 50 + innerRadius * Math.sin(endRad);
        const ix2 = 50 + innerRadius * Math.cos(startRad);
        const iy2 = 50 + innerRadius * Math.sin(startRad);

        const largeArc = endAngle - startAngle <= 180 ? 0 : 1;

        return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2} Z`;
    };

    const activeCountry = sortedData.find(c => c.id === hoveredId);

    return (
        <div className="w-full h-full bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-lg flex flex-col relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4 shrink-0">
                <div>
                    <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 leading-none mb-2">Regional Distribution</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hover to explore territory revenue</p>
                </div>
                <PieChart size={20} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
            </div>

            <div className="flex-1 flex items-center justify-center relative">
                <svg viewBox="0 0 100 100" className="w-[380px] h-[380px] transition-transform duration-700 hover:scale-105">
                    {slices.map((s) => {
                        const isHovered = hoveredId === s.id;
                        return (
                            <path
                                key={s.id}
                                d={getArcPath(s.start, s.start + s.angle, isHovered ? 48 : 45, isHovered ? 27 : 30)}
                                fill={s.color}
                                className="cursor-pointer transition-all duration-300"
                                stroke="white"
                                strokeWidth={isHovered ? 0.8 : 0.2}
                                onMouseEnter={() => setHoveredId(s.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                onClick={() => onSelect(s.id)}
                            />
                        );
                    })}
                    <circle cx="50" cy="50" r="25" fill="white" className="pointer-events-none" />

                    {!activeCountry ? (
                        <>
                            <text x="50" y="48" textAnchor="middle" className="text-[5px] font-black text-slate-400 uppercase tracking-widest fill-current">Total ARR</text>
                            <text x="50" y="58" textAnchor="middle" className="text-[10px] font-black text-slate-900 fill-current">${totalRev.toFixed(1)}M</text>
                        </>
                    ) : (
                        <>
                            <text x="50" y="40" textAnchor="middle" className="text-[8px] animate-in fade-in zoom-in duration-300">{activeCountry.flag}</text>
                            <text x="50" y="48" textAnchor="middle" className="text-[7px] font-black uppercase text-indigo-600 tracking-tighter fill-indigo-600 animate-in fade-in zoom-in duration-300">{activeCountry.name}</text>
                            <text x="50" y="58" textAnchor="middle" className="text-[9px] font-black text-slate-900 fill-current animate-in fade-in slide-in-from-bottom-1 duration-300">${activeCountry.revenue.toFixed(1)}M</text>
                            <text x="50" y="66" textAnchor="middle" className="text-[4px] font-bold text-slate-400 uppercase tracking-widest fill-current">{((activeCountry.revenue / totalRev) * 100).toFixed(1)}% Share</text>
                        </>
                    )}
                </svg>
            </div>

            {/* Floating Info Panel - Interactive on hover */}
            {activeCountry && (
                <div className="absolute inset-x-8 bottom-8 animate-in slide-in-from-bottom-4 duration-500 pointer-events-none">
                    <div className="bg-white border border-indigo-100 rounded-2xl p-5 text-slate-900 shadow-2xl flex items-center justify-between border-b-4 border-indigo-500">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center text-2xl shadow-sm">
                                {activeCountry.flag}
                            </div>
                            <div>
                                <h3 className="text-base font-black uppercase tracking-tight leading-none mb-1 text-slate-900 flex items-center gap-2">
                                    {activeCountry.name}
                                    <span className="text-[10px] text-slate-400 font-mono tracking-normal">{activeCountry.code}</span>
                                </h3>
                                <div className="flex gap-3">
                                    <div className="flex items-center gap-1.5 text-slate-400">
                                        <Users size={10} />
                                        <span className="text-[9px] font-bold uppercase tracking-wider">{activeCountry.customers.toLocaleString()} Accounts</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-400">
                                        <Building2 size={10} />
                                        <span className="text-[9px] font-bold uppercase tracking-wider">{activeCountry.productCount} Products</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-xl font-black text-emerald-700 leading-none mb-1">${activeCountry.revenue.toFixed(1)}M</span>
                            <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">Market Density</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- BU Performance Card (Compact Version) ---
const BUCard = ({ bu, onClick, isFiltered }: { bu: BUData; onClick: () => void; isFiltered: boolean }) => {
    const healthStatus = bu.health >= 80 ? 'emerald' : bu.health >= 60 ? 'amber' : 'rose';
    const statusClasses = {
        emerald: 'bg-emerald-50 border-emerald-100 text-emerald-700 ring-emerald-50',
        amber: 'bg-amber-50 border-amber-100 text-amber-700 ring-amber-50',
        rose: 'bg-rose-50 border-rose-100 text-rose-700 ring-rose-50'
    };

    const growthColor = bu.growth > 0 ? 'text-emerald-700' : 'text-rose-700';
    const trendDirection = bu.growth > 5 ? 'up' : bu.growth < -2 ? 'down' : 'stable';

    return (
        <button
            onClick={onClick}
            disabled={isFiltered}
            className={`w-full text-left bg-white border rounded-xl p-4 transition-all hover:shadow-lg hover:border-indigo-200 group relative overflow-hidden ${isFiltered ? 'opacity-40 cursor-not-allowed' : 'border-slate-100'
                }`}
        >
            <div className="flex justify-between items-start mb-3">
                <div className="text-2xl">{bu.icon}</div>
                <div className={`w-2 h-2 rounded-full ${statusClasses[healthStatus].split(' ')[0]} border ${statusClasses[healthStatus].split(' ')[1]} animate-pulse`} />
            </div>

            <h3 className="text-xs font-black uppercase tracking-tight text-slate-900 mb-3 line-clamp-2 min-h-[2rem]">
                {bu.name}
            </h3>

            <div className="space-y-2 mb-3">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Revenue</span>
                    <span className="text-sm font-black text-slate-900">{bu.revenue}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Growth</span>
                    <span className={`text-xs font-black ${growthColor} flex items-center gap-1`}>
                        {bu.growth > 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                        {Math.abs(bu.growth).toFixed(1)}%
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Churn</span>
                    <span className="text-xs font-black text-slate-900">{bu.churn}%</span>
                </div>
            </div>

            <div className={`h-8 mb-2 ${statusClasses[healthStatus]} opacity-40`}>
                <Sparkline trend={trendDirection} />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Health Score</span>
                <div className="flex items-center gap-1.5">
                    <span className={`text-sm font-black ${statusClasses[healthStatus].split(' ')[2]}`}>{bu.health}</span>
                    <div className={`w-2.5 h-2.5 rounded-full ${statusClasses[healthStatus].split(' ')[0]} border ${statusClasses[healthStatus].split(' ')[1]}`} />
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-100 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
        </button>
    );
};

// --- Main Stage 0 Component ---
interface Stage0Props {
    onBUSelect: (buId: string) => void;
}

const Stage0: React.FC<Stage0Props> = ({ onBUSelect }) => {
    const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

    const handleBUClick = (buId: string) => {
        onBUSelect(buId);
    };

    const totalRevenue = BU_DATA.reduce((sum, bu) => sum + bu.revenueValue, 0);
    const totalCustomers = BU_DATA.reduce((sum, bu) => sum + bu.customers, 0);
    const avgGrowth = BU_DATA.reduce((sum, bu) => sum + bu.growth, 0) / BU_DATA.length;

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden animate-in fade-in duration-700">
            {/* Header Stats */}
            <div className="bg-white border-b-2 border-slate-200 px-10 py-6 shrink-0">
                <div className="max-w-[1800px] mx-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-2xl font-black uppercase tracking-tighter text-slate-900">Portfolio Operating System</h1>
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-[10px] font-black uppercase tracking-widest">
                            <Globe size={14} /> Stage 0: Global Distribution
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-6">
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 group hover:border-indigo-200 transition-colors">
                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Portfolio Revenue</div>
                            <div className="text-2xl font-black text-slate-900">${totalRevenue.toFixed(1)}M</div>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 group hover:border-indigo-200 transition-colors">
                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Accounts</div>
                            <div className="text-2xl font-black text-slate-900">{totalCustomers.toLocaleString()}</div>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 group hover:border-indigo-200 transition-colors">
                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Weighted Growth</div>
                            <div className={`text-2xl font-black ${avgGrowth > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {avgGrowth > 0 ? '+' : ''}{avgGrowth.toFixed(1)}%
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 group hover:border-indigo-200 transition-colors">
                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Strategic BUs</div>
                            <div className="text-2xl font-black text-slate-900">{BU_DATA.length} Units</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
                <div className="max-w-[1900px] mx-auto h-full">
                    <div className="grid grid-cols-12 gap-10 h-full">
                        <div className="col-span-6 flex flex-col h-full min-h-[600px]">
                            <DonutChart onSelect={setSelectedCountry} />
                        </div>

                        <div className="col-span-6 flex flex-col h-full min-h-[600px]">
                            <div className="w-full h-full bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-lg flex flex-col">
                                <div className="flex items-center justify-between mb-6 shrink-0">
                                    <div>
                                        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 leading-none mb-2">Operating Units</h2>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Unit to Initialize Diagnostic</p>
                                    </div>
                                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                                        <Building2 size={20} className="text-slate-400" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 content-start flex-1">
                                    {BU_DATA.map((bu) => (
                                        <BUCard
                                            key={bu.id}
                                            bu={bu}
                                            onClick={() => handleBUClick(bu.id)}
                                            isFiltered={false}
                                        />
                                    ))}
                                </div>

                                {/* Insight Overlay - integrated at bottom of card */}
                                <div className="mt-auto pt-6 border-t border-slate-100">
                                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Info size={12} className="text-indigo-500" />
                                            <span className="text-[9px] font-black text-indigo-500 uppercase tracking-widest">System Insight</span>
                                        </div>
                                        <p className="text-xs font-bold text-slate-600 leading-relaxed">
                                            {selectedCountry
                                                ? `Focusing on ${COUNTRY_DATA.find(c => c.id === selectedCountry)?.name}. Total revenue impact is $${COUNTRY_DATA.find(c => c.id === selectedCountry)?.revenue}M.`
                                                : "Global portfolio view active. Northern European markets represent 78% of total value."
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Stage0;
