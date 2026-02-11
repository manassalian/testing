import React, { useState } from 'react';
import { DollarSign, BarChart3, Activity, Users } from 'lucide-react';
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
        { month: 'Jan', value: 320 }, { month: 'Feb', value: 340 }, { month: 'Mar', value: 330 },
        { month: 'Apr', value: 360 }, { month: 'May', value: 380 }, { month: 'Jun', value: 410 },
        { month: 'Jul', value: 390 }, { month: 'Aug', value: 420 }, { month: 'Sep', value: 440 },
        { month: 'Oct', value: 430 }, { month: 'Nov', value: 460 }, { month: 'Dec', value: 480 },
    ];

    const adoptionTrend = [
        { week: 'W1', users: 1200 }, { week: 'W2', users: 1250 },
        { week: 'W3', users: 1300 }, { week: 'W4', users: 1280 },
    ];

    const ticketResolution = [
        { cat: 'Tech', open: 12, resolved: 45 },
        { cat: 'Billing', open: 5, resolved: 28 },
        { cat: 'Feat', open: 22, resolved: 15 },
    ];

    // Stacked bar data needs transformation for "open" and "resolved" series

    const churnRisk = [
        { day: 'Mon', score: 24 }, { day: 'Tue', score: 22 },
        { day: 'Wed', score: 28 }, { day: 'Thu', score: 25 },
        { day: 'Fri', score: 21 },
    ];

    const KPIs = [
        {
            id: 1,
            label: 'Module Revenue',
            value: '$480k',
            trend: '+5.2%',
            trendUp: true,
            icon: DollarSign,
            color: 'emerald',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                        <defs>
                            <linearGradient id="colorRevMod" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevMod)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 2,
            label: 'Active Users',
            value: '1,280',
            subValue: '78% of Licenses',
            trend: '+12.5%',
            trendUp: true,
            icon: Users,
            color: 'indigo',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={adoptionTrend}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="week" hide />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Line type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 3,
            label: 'Support Load',
            value: '39 Open',
            subValue: 'Avg Res Time: 4h',
            trend: '-5 Tickets',
            trendUp: true, // fewer tickets is good
            icon: Activity,
            color: 'blue',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ticketResolution} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="cat" type="category" width={40} tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{ fill: '#f0f9ff' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        {/* We use a stacked bar concept visually or just side-by-side */}
                        <Bar dataKey="resolved" stackId="a" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={12} />
                        <Bar dataKey="open" stackId="a" fill="#93c5fd" radius={[0, 4, 4, 0]} barSize={12} />
                    </BarChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 4,
            label: 'Churn Risk',
            value: 'Low',
            subValue: 'Score: 24/100',
            trend: '-2 pts',
            trendUp: true, // risk down is good
            icon: BarChart3,
            color: 'emerald',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={churnRisk}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 9 }} />
                        <Tooltip cursor={{ fill: '#f0fdf4' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Bar dataKey="score" fill="#10b981" radius={[4, 4, 0, 0]} />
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
                    blue: 'text-blue-600 bg-blue-50 border-blue-100 ring-blue-50',
                    rose: 'text-rose-600 bg-rose-50 border-rose-100 ring-rose-50',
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
                                        <div className={cn('flex items-center gap-1 text-[11px] font-black bg-slate-50 px-2 py-1 rounded-full border border-slate-100', kpi.trendUp ? 'text-emerald-600' : 'text-rose-600')}>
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
