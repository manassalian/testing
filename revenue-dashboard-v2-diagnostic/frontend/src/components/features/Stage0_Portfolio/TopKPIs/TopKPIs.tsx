import React, { useState } from 'react';
import { DollarSign, BarChart3, CheckCircle2, AlertOctagon } from 'lucide-react';
import {
    Area,
    AreaChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    BarChart,
    Bar,
    LineChart,
    Line
} from 'recharts';

interface TopKPIsProps { }

const TopKPIs: React.FC<TopKPIsProps> = () => {
    const [expandedCard, setExpandedCard] = useState<number | null>(null);

    const toggleCard = (id: number) => {
        setExpandedCard(prev => prev === id ? null : id);
    };

    // --- Mock Data for Charts ---
    const revenueData = [
        { month: 'Jan', value: 420 }, { month: 'Feb', value: 450 }, { month: 'Mar', value: 430 },
        { month: 'Apr', value: 480 }, { month: 'May', value: 510 }, { month: 'Jun', value: 530 },
        { month: 'Jul', value: 550 }, { month: 'Aug', value: 540 }, { month: 'Sep', value: 580 },
        { month: 'Oct', value: 600 }, { month: 'Nov', value: 620 }, { month: 'Dec', value: 650 },
    ];

    const churnData = [
        { month: 'Jan', rate: 2.1 }, { month: 'Feb', rate: 2.3 }, { month: 'Mar', rate: 2.0 },
        { month: 'Apr', rate: 2.5 }, { month: 'May', rate: 2.2 }, { month: 'Jun', rate: 2.1 },
        { month: 'Jul', rate: 1.9 }, { month: 'Aug', rate: 1.8 }, { month: 'Sep', rate: 1.7 },
        { month: 'Oct', rate: 1.6 }, { month: 'Nov', rate: 1.5 }, { month: 'Dec', rate: 1.4 },
    ];

    const ticketData = [
        { month: 'W1', open: 120, closed: 110 }, { month: 'W2', open: 130, closed: 125 },
        { month: 'W3', open: 115, closed: 115 }, { month: 'W4', open: 140, closed: 138 },
    ];

    const avgRevenueData = [
        { quarter: 'Q1', value: 12500 }, { quarter: 'Q2', value: 12800 },
        { quarter: 'Q3', value: 13200 }, { quarter: 'Q4', value: 13500 },
    ];


    const KPIs = [
        {
            id: 1,
            label: 'Total Revenue',
            value: '$15.2M',
            trend: '+12.5%',
            trendUp: true,
            icon: DollarSign,
            color: 'emerald',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <YAxis hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 2,
            label: 'Average Revenue',
            value: '$13.5k',
            trend: '+4.2%',
            trendUp: true,
            icon: BarChart3,
            color: 'indigo',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={avgRevenueData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="quarter" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                        <Tooltip
                            cursor={{ fill: '#f1f5f9' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 3,
            label: 'Ticket Resolution',
            value: '94.2%',
            trend: '+1.5%',
            trendUp: true,
            icon: CheckCircle2,
            color: 'blue',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ticketData}>
                        <defs>
                            <linearGradient id="colorTickets" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="step" dataKey="closed" stroke="#3b82f6" strokeWidth={3} fill="url(#colorTickets)" />
                        <Area type="step" dataKey="open" stroke="#94a3b8" strokeWidth={2} strokeDasharray="4 4" fill="none" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 4,
            label: 'Overall Churn Rate',
            value: '1.4%',
            trend: '-0.8%',
            trendUp: true, // actually good that it's down, visually green
            icon: AlertOctagon,
            color: 'rose', // keeping red theme for churn context, but trend indicates improvement
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={churnData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Line type="monotone" dataKey="rate" stroke="#e11d48" strokeWidth={3} dot={{ r: 3, fill: '#e11d48' }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            )
        }
    ];

    return (
        <div className="flex gap-6 w-full mb-8">
            {KPIs.map((kpi) => {
                const isExpanded = expandedCard === kpi.id;
                const Icon = kpi.icon;

                // Dynamic coloring based on prop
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
                        className={`
                            relative flex-1 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] overflow-hidden group
                            ${isExpanded ? 'flex-[3] ring-4 ring-offset-2 ' + baseColor.split(' ')[3] : 'hover:-translate-y-1 hover:shadow-md'}
                        `}
                    >
                        {/* Header Content */}
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{kpi.label}</span>
                                    <div className="flex items-baseline gap-3">
                                        <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{kpi.value}</h3>
                                        <div className={`flex items-center gap-1 text-[11px] font-black ${kpi.trendUp ? 'text-emerald-600' : 'text-rose-600'} bg-slate-50 px-2 py-1 rounded-full border border-slate-100`}>
                                            {kpi.trendUp ? '↑' : '↓'} {kpi.trend}
                                        </div>
                                    </div>
                                </div>
                                <div className={`p-3 rounded-2xl ${baseColor.split(' ').slice(1, 3).join(' ')}`}>
                                    <Icon size={20} className={baseColor.split(' ')[0]} />
                                </div>
                            </div>

                            {/* Expanded Graph Area */}
                            {isExpanded && (
                                <div className="mt-8 h-48 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Historical Performance (12M)</h4>
                                    {kpi.chart}
                                </div>
                            )}

                            {/* Collapsed Hint */}
                            {!isExpanded && (
                                <div className="mt-6 flex items-center gap-2 text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                    View Details <span className="text-slate-300">→</span>
                                </div>
                            )}
                        </div>

                        {/* Decorative Background Blob */}
                        {isExpanded && (
                            <div className={`absolute -bottom-12 -right-12 w-48 h-48 rounded-full opacity-10 blur-3xl pointer-events-none ${baseColor.split(' ')[1]}`} />
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default TopKPIs;
