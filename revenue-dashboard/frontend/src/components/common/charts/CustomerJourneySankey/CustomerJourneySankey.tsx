import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList
} from 'recharts';
import { useCustomerJourney } from '@/hooks/useCustomerJourney';

const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-xl text-xs space-y-1.5 min-w-[160px]">
            <div className="font-black text-slate-800 text-sm">{d.name}</div>
            <div className="flex justify-between text-slate-500">
                <span>Customers</span>
                <span className="font-bold text-slate-800">{d.value.toLocaleString()}</span>
            </div>
            {d.dropoff > 0 && (
                <>
                    <div className="h-px bg-slate-100 my-1" />
                    <div className="flex justify-between text-slate-500">
                        <span>Dropoff</span>
                        <span className="font-bold text-rose-500">-{d.dropoff.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                        <span>Dropoff Rate</span>
                        <span className="font-bold text-rose-500">{d.dropoffPct}</span>
                    </div>
                </>
            )}
        </div>
    );
};

const CustomerJourneySankey: React.FC = () => {
    const { stages, totalCustomers, overallRetention } = useCustomerJourney();

    return (
        <div className="h-full flex flex-col">
            {/* Summary strip */}
            <div className="flex items-center gap-6 px-3 py-2 mb-1">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        {totalCustomers.toLocaleString()} Onboarded
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-violet-400" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        {overallRetention} Full Conversion
                    </span>
                </div>
            </div>

            {/* Funnel Chart */}
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={stages}
                        margin={{ top: 12, right: 40, left: 8, bottom: 4 }}
                        barCategoryGap="22%"
                    >
                        <XAxis
                            dataKey="name"
                            tick={{ fontSize: 11, fontWeight: 700, fill: '#334155' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                            width={45}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(99, 102, 241, 0.06)' }}
                        />
                        <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={60}>
                            {stages.map((entry, i) => (
                                <Cell key={i} fill={entry.fill} fillOpacity={0.85} />
                            ))}
                            <LabelList
                                dataKey="value"
                                position="top"
                                formatter={(v: any) => Number(v).toLocaleString()}
                                style={{ fontSize: 11, fontWeight: 800, fill: '#334155' }}
                            />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Dropoff indicators */}
            <div className="flex justify-center gap-2 px-3 pb-2">
                {stages.slice(1).map((stage, i) => (
                    <div key={i} className="flex items-center gap-1 text-[9px] font-bold text-rose-400">
                        <span>↓ {stage.dropoffPct}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerJourneySankey;
