import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import { useChurnTimeline } from '@/hooks/useChurnTimeline';

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[150px]">
            <div className="font-black text-slate-800 text-sm">{label}</div>
            <div className="flex justify-between text-slate-500">
                <span>Churned</span>
                <span className="font-bold text-rose-500">{d.churned}</span>
            </div>
            <div className="flex justify-between text-slate-500">
                <span>Retained</span>
                <span className="font-bold text-emerald-600">{d.retained}</span>
            </div>
            <div className="h-px bg-slate-100 my-1" />
            <div className="flex justify-between text-slate-500">
                <span>Churn Rate</span>
                <span className="font-bold text-rose-500">{d.churnRate}%</span>
            </div>
        </div>
    );
};

const CustomerChurnTimeline: React.FC = () => {
    const { data, avgChurnRate } = useChurnTimeline();

    return (
        <div className="h-full flex flex-col">
            {/* Summary strip */}
            <div className="flex items-center gap-4 px-3 py-1.5">
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        Avg {avgChurnRate}% / mo
                    </span>
                </div>
            </div>

            {/* Chart */}
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 4, right: 12, left: -4, bottom: 4 }}>
                        <defs>
                            <linearGradient id="churnFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                                <stop offset="100%" stopColor="#ef4444" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis
                            dataKey="month"
                            tick={{ fontSize: 9, fontWeight: 600, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            interval={1}
                        />
                        <YAxis
                            tick={{ fontSize: 9, fontWeight: 600, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            width={30}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="churned"
                            stroke="#ef4444"
                            strokeWidth={2.5}
                            fill="url(#churnFill)"
                            dot={{ fill: '#ef4444', r: 3, strokeWidth: 2, stroke: '#fff' }}
                            activeDot={{ r: 5, fill: '#ef4444', stroke: '#fff', strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default CustomerChurnTimeline;
