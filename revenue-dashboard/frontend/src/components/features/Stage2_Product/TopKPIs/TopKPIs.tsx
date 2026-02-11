import React, { useState } from 'react';
import { TrendingUp, Users, AlertTriangle, Blocks } from 'lucide-react';
import {
    Area,
    AreaChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    CartesianGrid,
    BarChart,
    Bar,
    LineChart,
    Line,
    RadarChart,
    Radar,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    YAxis
} from 'recharts';
import { cn } from '@/utils/classnames';

const TopKPIs: React.FC = () => {
    const [expandedCard, setExpandedCard] = useState<number | null>(null);

    const toggleCard = (id: number) => {
        setExpandedCard(prev => prev === id ? null : id);
    };

    // --- Mock Data ---
    const revenueData = [
        { month: 'Jan', value: 850 }, { month: 'Feb', value: 920 }, { month: 'Mar', value: 890 },
        { month: 'Apr', value: 950 }, { month: 'May', value: 980 }, { month: 'Jun', value: 1100 },
        { month: 'Jul', value: 1050 }, { month: 'Aug', value: 1150 }, { month: 'Sep', value: 1200 },
        { month: 'Oct', value: 1180 }, { month: 'Nov', value: 1250 }, { month: 'Dec', value: 1300 },
    ];

    const churnData = [
        { month: 'Q1', retention: 98 }, { month: 'Q2', retention: 97.5 },
        { month: 'Q3', retention: 96.2 }, { month: 'Q4', retention: 96.5 },
    ];

    const riskData = [
        { subject: 'Usage', A: 120, fullMark: 150 },
        { subject: 'Support', A: 98, fullMark: 150 },
        { subject: 'Contract', A: 86, fullMark: 150 },
        { subject: 'Tech', A: 99, fullMark: 150 },
        { subject: 'Comp', A: 85, fullMark: 150 },
        { subject: 'Macro', A: 65, fullMark: 150 },
    ];

    const adoptionData = [
        { name: 'Mod A', users: 400 },
        { name: 'Mod B', users: 300 },
        { name: 'Mod C', users: 300 },
        { name: 'Mod D', users: 200 },
    ];

    const KPIs = [
        {
            id: 1,
            label: 'Product Revenue',
            value: '$1.3M',
            trend: '+8.4%',
            trendUp: true,
            icon: TrendingUp,
            color: 'emerald',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                        <defs>
                            <linearGradient id="colorRevProd" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevProd)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 2,
            label: 'Net Retention',
            value: '96.5%',
            subValue: 'Base: 240 Customers',
            trend: '-1.2%',
            trendUp: false,
            trendColorOverride: 'text-amber-600',
            icon: Users,
            color: 'indigo',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={churnData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Line type="monotone" dataKey="retention" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 3,
            label: 'Risk Profile',
            value: 'Medium',
            subValue: 'Score: 42/100',
            trend: 'Stable',
            trendUp: true,
            trendColorOverride: 'text-slate-500',
            icon: AlertTriangle,
            color: 'rose',
            chart: (
                <div className="w-full h-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={riskData}>
                            <PolarGrid stroke="#f1f5f9" />
                            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 8, fill: '#94a3b8' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 150]} hide />
                            <Radar name="Risk" dataKey="A" stroke="#e11d48" fill="#e11d48" fillOpacity={0.3} />
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            )
        },
        {
            id: 4,
            label: 'Module Adoption',
            value: '3.2',
            subValue: 'Avg Modules / Cust',
            trend: '+0.4',
            trendUp: true,
            icon: Blocks,
            color: 'blue',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={adoptionData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={40} tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{ fill: '#f0f9ff' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Bar dataKey="users" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={12} />
                    </BarChart>
                </ResponsiveContainer>
            )
        }
    ];

    return (
        <div className="flex gap-6 w-full mb-8">
            {KPIs.map((kpi) => {
                const isExpanded = expandedCard === kpi.id;
                const Icon = kpi.icon;

                const colorMap: Record<string, string> = {
                    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100 ring-emerald-50',
                    indigo: 'text-indigo-600 bg-indigo-50 border-indigo-100 ring-indigo-50',
                    rose: 'text-rose-600 bg-rose-50 border-rose-100 ring-rose-50',
                    blue: 'text-blue-600 bg-blue-50 border-blue-100 ring-blue-50',
                };
                const baseColor = colorMap[kpi.color];

                return (
                    <div
                        key={kpi.id}
                        onClick={() => toggleCard(kpi.id)}
                        className={cn(
                            'relative flex-1 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] overflow-hidden group',
                            isExpanded ? 'flex-[3] ring-4 ring-offset-2 ' + baseColor.split(' ')[3] : 'hover:-translate-y-1 hover:shadow-md'
                        )}
                    >
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{kpi.label}</span>
                                    <div className="flex items-baseline gap-3">
                                        <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{kpi.value}</h3>
                                        <div className={cn('flex items-center gap-1 text-[11px] font-black bg-slate-50 px-2 py-1 rounded-full border border-slate-100', kpi.trendColorOverride || (kpi.trendUp ? 'text-emerald-600' : 'text-rose-600'))}>
                                            {kpi.trend}
                                        </div>
                                    </div>
                                    {kpi.subValue && !isExpanded && (
                                        <span className="text-[10px] font-bold text-slate-400 mt-1 block">{kpi.subValue}</span>
                                    )}
                                </div>
                                <div className={cn('p-3 rounded-2xl', baseColor.split(' ').slice(1, 3).join(' '))}>
                                    <Icon size={20} className={baseColor.split(' ')[0]} />
                                </div>
                            </div>

                            {/* Chart Area */}
                            {isExpanded && (
                                <div className="mt-8 h-40 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Deep Dive Analytics</h4>
                                    {kpi.chart}
                                </div>
                            )}

                            {!isExpanded && (
                                <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Expand <span className="text-slate-300">→</span>
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default TopKPIs;
