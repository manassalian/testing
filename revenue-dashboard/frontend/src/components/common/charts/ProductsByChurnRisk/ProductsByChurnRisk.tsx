import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useProductChurnRisk } from '@/hooks/useProductChurnRisk';
import { ChartLoader } from '@/components/common';

/**
 * ProductsByChurnRisk - Bar chart showing products ranked by churn risk
 * PRD Section 5.2 - BU Dashboard Chart #3
 *
 * Data Source: POST /analytics/churn?level=main_product
 * Filters by: Business Unit and Date Range
 */

interface ProductChurnData {
    name: string;
    churnRate: number;
    riskLevel: 'high' | 'medium' | 'low';
}

interface ProductsByChurnRiskProps {
    buId?: string | null;
    height?: number | string;
}

const CustomXAxisTick = (props: any) => {
    const { x, y, payload } = props;
    const value = payload.value;

    const midPoint = Math.floor(value.length / 2);
    const spaceIndex = value.lastIndexOf(' ', midPoint + 5);
    const splitIndex = spaceIndex !== -1 ? spaceIndex : midPoint;

    const line1 = value.length > 12 ? value.substring(0, splitIndex) : value;
    const line2 = value.length > 12 ? value.substring(splitIndex).trim() : '';

    return (
        <g transform={`translate(${x},${y})`}>
            <text x={0} y={15} dy={0} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight={600}>
                {line1.length > 15 ? `${line1.slice(0, 12)}...` : line1}
            </text>
            {line2 && (
                <text x={0} y={28} dy={0} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight={600}>
                    {line2.length > 15 ? `${line2.slice(0, 12)}...` : line2}
                </text>
            )}
        </g>
    );
};

const ProductsByChurnRisk: React.FC<ProductsByChurnRiskProps> = ({ buId, height = '100%' }) => {
    const { products, isLoading, error } = useProductChurnRisk(buId);

    // Transform data - Take top 6 for layout
    const data: ProductChurnData[] = (products || []).slice(0, 6);

    const getRiskColor = (risk: string) => {
        switch (risk) {
            case 'high':
                return '#f43f5e'; // Rose
            case 'medium':
                return '#f59e0b'; // Amber
            case 'low':
                return '#10b981'; // Emerald
            default:
                return '#64748b'; // Slate
        }
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white px-4 py-3 rounded-xl border-2 border-slate-200 shadow-lg">
                    <p className="text-sm font-bold text-slate-800 mb-1">{data.name}</p>
                    <p className="text-xs text-slate-600">
                        Churn Rate: <span className="font-bold">{data.churnRate}%</span>
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                        <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: getRiskColor(data.riskLevel) }}
                        />
                        <span className="text-xs font-semibold capitalize" style={{ color: getRiskColor(data.riskLevel) }}>
                            {data.riskLevel} Risk
                        </span>
                    </div>
                </div>
            );
        }
        return null;
    };

    // Loading state
    if (isLoading) {
        return <ChartLoader />;
    }

    // Error state
    if (error) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <p className="text-sm font-bold text-slate-800 mb-1">Failed to load data</p>
                    <p className="text-xs text-slate-500">Please try again later</p>
                </div>
            </div>
        );
    }

    // Empty state
    if (!products || products.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </div>
                    <p className="text-sm font-bold text-slate-800 mb-1">No product data</p>
                    <p className="text-xs text-slate-500">No products found for the selected filters</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Chart */}
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 10, right: 30, left: 20, bottom: -20 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            vertical={false}
                            strokeWidth={1}
                        />
                        <XAxis
                            dataKey="name"
                            height={70}
                            interval={0}
                            tick={<CustomXAxisTick />}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                        />
                        <YAxis
                            label={{ value: 'Churn Rate (%)', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: 14, fontWeight: 700 } }}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            tickFormatter={(value) => `${value}%`}
                            width={60}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(225, 29, 72, 0.1)' }}
                        />
                        <Bar dataKey="churnRate" radius={[6, 6, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={getRiskColor(entry.riskLevel)} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 px-4 py-3 border-t border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="text-xs font-bold text-slate-700">High Risk (&gt;10%)</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="text-xs font-bold text-slate-700">Medium Risk (5-10%)</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-slate-700">Low Risk (&lt;5%)</span>
                </div>
            </div>
        </div>
    );
};

export default ProductsByChurnRisk;
