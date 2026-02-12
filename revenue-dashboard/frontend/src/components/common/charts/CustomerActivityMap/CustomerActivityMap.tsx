import React, { useMemo } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { useCustomerActivityMap } from '@/hooks/useCustomerActivityMap';

const RISK_COLORS = {
    low: '#10b981',    // emerald-500
    medium: '#f59e0b', // amber-500
    high: '#ef4444',   // red-500
};

const getRiskColor = (avgRisk: number) => {
    if (avgRisk < 35) return RISK_COLORS.low;
    if (avgRisk < 65) return RISK_COLORS.medium;
    return RISK_COLORS.high;
};

const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[180px]">
            <div className="font-black text-slate-800 text-sm">{d.name}</div>
            <div className="flex justify-between text-slate-500">
                <span>Customers</span>
                <span className="font-bold text-slate-800">{d.customers.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-500">
                <span>Revenue</span>
                <span className="font-bold text-slate-800">${d.revenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-500">
                <span>Avg Risk</span>
                <span className="font-bold" style={{ color: getRiskColor(d.avgRisk) }}>{d.avgRisk}</span>
            </div>
            <div className="h-px bg-slate-100 my-1" />
            <div className="flex gap-3 text-[10px]">
                <span className="text-emerald-600">● {d.healthyCount} healthy</span>
                <span className="text-amber-500">● {d.atRiskCount} at-risk</span>
                <span className="text-red-500">● {d.criticalCount} critical</span>
            </div>
        </div>
    );
};

const CustomerActivityMap: React.FC = () => {
    const { countries, totalCountries, totalRevenue } = useCustomerActivityMap();

    // Take top 12 countries for visibility
    const displayData = useMemo(() =>
        countries.slice(0, 12).map(c => ({
            ...c,
            shortName: c.code,
        })),
        [countries]
    );

    return (
        <div className="h-full flex flex-col">
            {/* Summary strip */}
            <div className="flex items-center gap-6 px-3 py-2 mb-2">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        {totalCountries} Countries
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        ${totalRevenue.toLocaleString()} Total Revenue
                    </span>
                </div>
                <div className="ml-auto flex gap-3 text-[9px] font-bold uppercase tracking-wider">
                    <span className="text-emerald-500">● Low</span>
                    <span className="text-amber-500">● Med</span>
                    <span className="text-red-500">● High</span>
                    <span className="text-slate-400 ml-1">Risk</span>
                </div>
            </div>

            {/* Chart */}
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={displayData}
                        layout="vertical"
                        margin={{ top: 4, right: 30, left: 8, bottom: 4 }}
                        barCategoryGap="18%"
                    >
                        <XAxis
                            type="number"
                            tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }}
                            tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            dataKey="shortName"
                            type="category"
                            width={36}
                            tick={{ fontSize: 11, fontWeight: 700, fill: '#334155' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(99, 102, 241, 0.06)' }}
                        />
                        <Bar dataKey="revenue" radius={[0, 6, 6, 0]} maxBarSize={22}>
                            {displayData.map((entry, i) => (
                                <Cell key={i} fill={getRiskColor(entry.avgRisk)} fillOpacity={0.85} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default CustomerActivityMap;
