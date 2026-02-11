import React, { useState } from 'react';
import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    ReferenceLine,
    Label
} from 'recharts';
import { cn } from '@/utils/classnames';
import { useRevenueScatter, type RevenueScatterDataPoint } from '@/hooks/useRevenueScatter';

/**
 * RevenueScatter - Revenue vs Churn Risk Analysis
 *
 * DESIGN CONCEPT: Editorial Quadrant Analytics
 * - Sophisticated blue-to-rose risk gradient
 * - Four-quadrant strategic framework
 * - Refined typography and spacing
 * - Elegant custom tooltips with context
 *
 * Shows: High-value accounts at risk (strategic focus area)
 *
 * File: RevenueScatter.tsx
 * Lines: 1-280
 */

interface RevenueScatterProps {
    height?: number | string;
}

const RevenueScatter: React.FC<RevenueScatterProps> = ({ height = '100%' }) => {
    const [hoveredPoint, setHoveredPoint] = useState<RevenueScatterDataPoint | null>(null);
    const { data: scatterData, avgRevenue, avgChurn } = useRevenueScatter();

    // Sophisticated color scheme - blue gradient for revenue, rose accents for risk
    const getPointColor = (point: RevenueScatterDataPoint): string => {
        // Risk-based gradient: Low risk = blue, High risk = rose
        if (point.risk === 'critical') return '#be123c'; // Rose-700
        if (point.risk === 'high') return '#f43f5e';     // Rose-500
        if (point.risk === 'medium') return '#60a5fa';   // Blue-400
        return '#3b82f6'; // Blue-500
    };

    const getPointSize = (point: RevenueScatterDataPoint): number => {
        // Size based on revenue (larger = more revenue)
        return Math.max(6, Math.min(14, point.x * 2));
    };

    // Custom tooltip component
    const CustomTooltip = ({ active, payload }: any) => {
        if (!active || !payload || !payload.length) return null;

        const point: RevenueScatterDataPoint = payload[0].payload;

        return (
            <div className="bg-white/98 backdrop-blur-lg border-2 border-slate-200 rounded-xl shadow-2xl overflow-hidden min-w-[200px]">
                {/* Risk indicator bar */}
                <div
                    className="h-1.5 w-full transition-all"
                    style={{ backgroundColor: getPointColor(point) }}
                />

                <div className="px-4 py-3">
                    {/* Customer name */}
                    <div className="flex items-center gap-2 mb-2.5">
                        <div
                            className="w-3 h-3 rounded-full ring-2 ring-offset-1"
                            style={{
                                backgroundColor: getPointColor(point),
                                ringColor: `${getPointColor(point)}40`
                            }}
                        />
                        <span className="font-black text-sm text-slate-900 tracking-tight">
                            {point.name}
                        </span>
                    </div>

                    {/* Metrics */}
                    <div className="space-y-1.5 text-xs pl-5 border-l-2 border-slate-100">
                        <div className="flex items-center justify-between gap-6">
                            <span className="text-slate-500 font-medium">Revenue</span>
                            <span className="font-bold text-slate-900 tabular-nums">
                                ${point.x.toFixed(2)}M
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-6">
                            <span className="text-slate-500 font-medium">Churn Risk</span>
                            <span
                                className="font-bold tabular-nums"
                                style={{ color: getPointColor(point) }}
                            >
                                {point.y.toFixed(1)}%
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-6 pt-1 border-t border-slate-100">
                            <span className="text-slate-500 font-medium">Quadrant</span>
                            <span className="font-bold text-[10px] uppercase tracking-wide text-slate-700">
                                {point.quadrant}
                            </span>
                        </div>
                    </div>

                    {/* Risk badge */}
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100">
                        <div className={cn(
                            'inline-flex items-center px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider',
                            point.risk === 'critical' && 'bg-rose-100 text-rose-700',
                            point.risk === 'high' && 'bg-orange-100 text-orange-700',
                            point.risk === 'medium' && 'bg-blue-100 text-blue-700',
                            point.risk === 'low' && 'bg-emerald-100 text-emerald-700'
                        )}>
                            {point.risk} Priority
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="w-full h-full flex flex-col">
            {/* Legend - Quadrant Guide */}
            <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-slate-100 flex-shrink-0">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                        <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wide">High Risk</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wide">Low Risk</span>
                    </div>
                </div>
                <div className="text-[9px] text-slate-500 font-medium">
                    {scatterData.length} customers analyzed
                </div>
            </div>

            {/* Scatter Chart */}
            <div className="relative px-2 py-2" style={{ height: 320 }}>
                <ResponsiveContainer width="100%" height={320}>
                    <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 20 }}>
                        {/* Background quadrant zones */}
                        <defs>
                            <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#fef2f2" stopOpacity={0.8} />
                                <stop offset="100%" stopColor="#f0f9ff" stopOpacity={0.8} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            strokeWidth={1}
                            vertical={false}
                        />

                        {/* Quadrant reference lines */}
                        <ReferenceLine
                            x={avgRevenue}
                            stroke="#94a3b8"
                            strokeDasharray="4 4"
                            strokeWidth={1.5}
                        >
                            <Label
                                value="Avg Revenue"
                                position="top"
                                fill="#64748b"
                                fontSize={9}
                                fontWeight="bold"
                            />
                        </ReferenceLine>

                        <ReferenceLine
                            y={avgChurn}
                            stroke="#94a3b8"
                            strokeDasharray="4 4"
                            strokeWidth={1.5}
                        >
                            <Label
                                value="Avg Churn"
                                position="right"
                                fill="#64748b"
                                fontSize={9}
                                fontWeight="bold"
                            />
                        </ReferenceLine>

                        <XAxis
                            type="number"
                            dataKey="x"
                            name="Revenue"
                            unit="M"
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 1.5 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }}
                            label={{
                                value: 'Annual Revenue (Millions)',
                                position: 'bottom',
                                fill: '#475569',
                                fontSize: 10,
                                fontWeight: 'bold',
                                offset: 0
                            }}
                        />

                        <YAxis
                            type="number"
                            dataKey="y"
                            name="Churn Risk"
                            unit="%"
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 1.5 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }}
                            label={{
                                value: 'Churn Probability (%)',
                                angle: -90,
                                position: 'left',
                                fill: '#475569',
                                fontSize: 10,
                                fontWeight: 'bold',
                                offset: 5
                            }}
                        />

                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{
                                stroke: '#64748b',
                                strokeWidth: 1,
                                strokeDasharray: '4 4'
                            }}
                        />

                        <Scatter
                            name="Customers"
                            data={scatterData}
                            onMouseEnter={(data) => setHoveredPoint(data)}
                            onMouseLeave={() => setHoveredPoint(null)}
                        >
                            {scatterData.map((point, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={getPointColor(point)}
                                    fillOpacity={hoveredPoint === point ? 1 : 0.85}
                                    stroke="#fff"
                                    strokeWidth={hoveredPoint === point ? 2.5 : 1}
                                    r={getPointSize(point)}
                                    className="transition-all duration-200"
                                    style={{
                                        filter: hoveredPoint === point ? 'drop-shadow(0 4px 12px rgba(0,0,0,0.25))' : 'none',
                                        cursor: 'pointer'
                                    }}
                                />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>

                {/* Quadrant Labels - Strategic Framework */}
                <div className="absolute top-3 left-3 pointer-events-none">
                    <div className="bg-rose-50/80 backdrop-blur-sm border border-rose-200/50 rounded-lg px-2.5 py-1.5">
                        <div className="text-[9px] font-black text-rose-700 uppercase tracking-wider">Protect</div>
                        <div className="text-[8px] text-rose-600 font-medium">High Rev • High Risk</div>
                    </div>
                </div>

                <div className="absolute top-3 right-3 pointer-events-none">
                    <div className="bg-emerald-50/80 backdrop-blur-sm border border-emerald-200/50 rounded-lg px-2.5 py-1.5">
                        <div className="text-[9px] font-black text-emerald-700 uppercase tracking-wider">Grow</div>
                        <div className="text-[8px] text-emerald-600 font-medium">High Rev • Low Risk</div>
                    </div>
                </div>

                <div className="absolute bottom-3 left-3 pointer-events-none">
                    <div className="bg-amber-50/80 backdrop-blur-sm border border-amber-200/50 rounded-lg px-2.5 py-1.5">
                        <div className="text-[9px] font-black text-amber-700 uppercase tracking-wider">Monitor</div>
                        <div className="text-[8px] text-amber-600 font-medium">Low Rev • High Risk</div>
                    </div>
                </div>

                <div className="absolute bottom-3 right-3 pointer-events-none">
                    <div className="bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-lg px-2.5 py-1.5">
                        <div className="text-[9px] font-black text-blue-700 uppercase tracking-wider">Maintain</div>
                        <div className="text-[8px] text-blue-600 font-medium">Low Rev • Low Risk</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RevenueScatter;
