import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useChurnRisk } from '@/hooks/kpi/useChurnRisk';

/**
 * ChurnRisk - Risk Distribution Donut Chart
 *
 * DESIGN: Editorial Analytics with Sophisticated Gradients
 * - Blue-to-rose risk gradient (matches dashboard theme)
 * - Modern donut chart with center metric
 * - Elegant legend with counts
 * - Clean typography
 *
 * File: ChurnRisk.tsx
 * Lines: 1-180
 */

interface ChurnRiskProps {
    height?: number | string;
}

const ChurnRisk: React.FC<ChurnRiskProps> = ({ height = 220 }) => {
    const { data: churnRiskData, totalCustomers, highRiskCount } = useChurnRisk();

    const CustomTooltip = ({ active, payload }: any) => {
        if (!active || !payload || !payload.length) return null;

        const data = payload[0].payload;
        const percentage = ((data.value / totalCustomers) * 100).toFixed(1);

        return (
            <div className="bg-white/98 backdrop-blur-lg border-2 border-slate-200 rounded-xl shadow-2xl overflow-hidden">
                <div
                    className="h-1 w-full"
                    style={{ backgroundColor: data.color }}
                />
                <div className="px-3 py-2.5">
                    <div className="flex items-center gap-2 mb-1.5">
                        <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: data.color }}
                        />
                        <span className="font-black text-sm text-slate-900">
                            {data.label}
                        </span>
                    </div>
                    <div className="text-xs pl-4 space-y-1">
                        <div className="flex justify-between gap-4">
                            <span className="text-slate-500 font-medium">Count</span>
                            <span className="font-bold text-slate-900 tabular-nums">
                                {data.value}
                            </span>
                        </div>
                        <div className="flex justify-between gap-4">
                            <span className="text-slate-500 font-medium">Share</span>
                            <span className="font-bold tabular-nums" style={{ color: data.color }}>
                                {percentage}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="w-full h-full flex flex-col">
            {/* Chart with Center Metric */}
            <div className="relative flex items-center justify-center" style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                        <Pie
                            data={churnRiskData}
                            cx="50%"
                            cy="50%"
                            innerRadius="60%"
                            outerRadius="85%"
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {churnRiskData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.color}
                                    stroke="#fff"
                                    strokeWidth={2}
                                    style={{
                                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                                        transition: 'all 0.3s ease'
                                    }}
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Metric */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <div className="text-2xl font-black text-slate-900 tabular-nums">
                        {highRiskCount}
                    </div>
                    <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                        High Risk
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 px-2 pt-2">
                {churnRiskData.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                        <div
                            className="w-2.5 h-2.5 rounded-full ring-2 ring-offset-1"
                            style={{
                                backgroundColor: item.color,
                                '--tw-ring-color': `${item.color}30`
                            } as React.CSSProperties}
                        />
                        <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wide">
                            {item.name}
                        </span>
                        <span className="text-[9px] font-black text-slate-400 tabular-nums">
                            {item.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChurnRisk;
