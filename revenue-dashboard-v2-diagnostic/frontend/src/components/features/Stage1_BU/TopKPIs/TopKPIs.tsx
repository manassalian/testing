import React, { useState } from 'react';
import { TrendingUp, Users, AlertTriangle, Target } from 'lucide-react';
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
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const TopKPIs: React.FC = () => {
    const [expandedCard, setExpandedCard] = useState<number | null>(null);

    const toggleCard = (id: number) => {
        setExpandedCard(prev => prev === id ? null : id);
    };

    // --- Mock Data ---
    const revenueData = [
        { month: 'Jan', value: 3.2 }, { month: 'Feb', value: 3.4 }, { month: 'Mar', value: 3.3 },
        { month: 'Apr', value: 3.6 }, { month: 'May', value: 3.8 }, { month: 'Jun', value: 3.7 },
        { month: 'Jul', value: 4.0 }, { month: 'Aug', value: 4.1 }, { month: 'Sep', value: 3.9 },
        { month: 'Oct', value: 4.2 }, { month: 'Nov', value: 4.1 }, { month: 'Dec', value: 4.3 },
    ];

    const churnData = [
        { name: 'Healthy', value: 6845 },
        { name: 'At Risk', value: 242 },
        { name: 'Churned', value: 120 },
    ];

    const riskHistoryData = [
        { month: 'Q1', risk: 650 }, { month: 'Q2', risk: 720 },
        { month: 'Q3', risk: 580 }, { month: 'Q4', risk: 850 },
    ];

    const concentrationData = [
        { name: 'P1', value: 40 },
        { name: 'P2', value: 30 },
        { name: 'P3', value: 20 },
        { name: 'Others', value: 10 },
    ];

    const COLORS = ['#6366f1', '#a5b4fc', '#e0e7ff', '#f1f5f9'];


    const KPIs = [
        {
            id: 1,
            label: 'Revenue Performance',
            value: '$4.2M',
            trend: '+12.3%',
            trendUp: true,
            icon: TrendingUp,
            color: 'emerald',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                        <defs>
                            <linearGradient id="colorRevBU" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevBU)" />
                    </AreaChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 2,
            label: 'Retention & Churn',
            value: '3.5%',
            subValue: 'Churn Rate',
            trend: '96.5% Rec',
            trendUp: false, // Churn is bad? but here trend is Rec which is good. Let's say neutral/bad context.
            trendColorOverride: 'text-indigo-600',
            icon: Users,
            color: 'indigo',
            chart: (
                <div className="flex items-center justify-between h-full w-full">
                    <ResponsiveContainer width="50%" height="100%">
                        <PieChart>
                            <Pie
                                data={churnData}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={60}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                <Cell fill="#10b981" />
                                <Cell fill="#fbbf24" />
                                <Cell fill="#e11d48" />
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="w-[45%] space-y-2 text-[10px]">
                        <div className="flex justify-between"><span className="text-slate-400">Healthy</span><span className="font-bold text-emerald-600">6,845</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">At Risk</span><span className="font-bold text-amber-500">242</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">Churned</span><span className="font-bold text-rose-600">120</span></div>
                    </div>
                </div>
            )
        },
        {
            id: 3,
            label: 'Revenue at Risk',
            value: '$850k',
            trend: '20.2%',
            trendUp: false, // Risk up is bad
            icon: AlertTriangle,
            color: 'rose',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={riskHistoryData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="month" hide />
                        <Tooltip cursor={{ fill: '#fff1f2' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
                        <Bar dataKey="risk" fill="#e11d48" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )
        },
        {
            id: 4,
            label: 'Concentration Risk',
            value: '42%',
            subValue: 'Top 3 Products',
            trend: 'Increasing',
            trendUp: false,
            icon: Target,
            color: 'indigo',
            chart: (
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={concentrationData}
                            cx="50%"
                            cy="50%"
                            startAngle={180}
                            endAngle={0}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {concentrationData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                    </PieChart>
                </ResponsiveContainer>
            )
        }
    ];

    return (
        <div className="flex gap-6 w-full mb-8">
            {KPIs.map((kpi) => {
                const isExpanded = expandedCard === kpi.id;
                const Icon = kpi.icon;

                // Styles
                const colorMap: Record<string, string> = {
                    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100 ring-emerald-50',
                    indigo: 'text-indigo-600 bg-indigo-50 border-indigo-100 ring-indigo-50',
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
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{kpi.label}</span>
                                    <div className="flex items-baseline gap-3">
                                        <h3 className="text-3xl font-black text-slate-800 tracking-tighter">{kpi.value}</h3>
                                        <div className={`flex items-center gap-1 text-[11px] font-black bg-slate-50 px-2 py-1 rounded-full border border-slate-100 ${kpi.trendColorOverride || (kpi.trendUp ? 'text-emerald-600' : 'text-rose-600')}`}>
                                            {kpi.trend}
                                        </div>
                                    </div>
                                    {kpi.subValue && !isExpanded && (
                                        <span className="text-[10px] font-bold text-slate-400 mt-1 block">{kpi.subValue}</span>
                                    )}
                                </div>
                                <div className={`p-3 rounded-2xl ${baseColor.split(' ').slice(1, 3).join(' ')}`}>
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
