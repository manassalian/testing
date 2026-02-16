import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useChurnRisk } from '@/hooks/useChurnRisk';

/**
 * ChurnRisk - Risk Distribution Donut Chart
 *
 * DESIGN: Editorial Analytics with Sophisticated Gradients
 * - Blue-to-rose risk gradient (matches dashboard theme)
 * - Modern donut chart with center metric
 * - Elegant legend with counts
 * - Clean typography
 * - Supports BU-level filtering (when API integrated)
 *
 * File: ChurnRisk.tsx
 * Lines: 1-180
 */

interface ChurnRiskProps {
    buId?: string | null;
    height?: number | string;
}

const ChurnRisk: React.FC<ChurnRiskProps> = ({ buId, height = 220 }) => {
    const { data: churnRiskData, totalCustomers, highRiskCount } = useChurnRisk({ buId });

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
                <div className="px-4 py-3">
                    <div className="flex items-center gap-2 mb-2">
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: data.color }}
                        />
                        <span className="font-black text-base text-slate-900">
                            {data.label}
                        </span>
                    </div>
                    <div className="text-sm pl-5 space-y-1">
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
            <div className="relative flex items-center justify-center flex-1">
                <ResponsiveContainer width="100%" height="100%">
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
                    <div className="text-4xl lg:text-5xl font-black text-slate-900 tabular-nums">
                        {highRiskCount}
                    </div>
                    <div className="text-xs lg:text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">
                        High Risk
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 px-2 pt-4">
                {churnRiskData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                        <div
                            className="w-3 h-3 lg:w-3.5 lg:h-3.5 rounded-full ring-2 ring-offset-1"
                            style={{
                                backgroundColor: item.color,
                                ringColor: `${item.color}30`
                            }}
                        />
                        <span className="text-xs lg:text-sm font-bold text-slate-600 uppercase tracking-wide">
                            {item.name}
                        </span>
                        <span className="text-xs lg:text-sm font-black text-slate-400 tabular-nums">
                            {item.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChurnRisk;
