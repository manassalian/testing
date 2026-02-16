import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useProductChurnRisk } from '@/hooks/useProductChurnRisk';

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

const ProductsByChurnRisk: React.FC<ProductsByChurnRiskProps> = ({ buId, height = '100%' }) => {
    const { products, isLoading, error } = useProductChurnRisk(buId);
    const data: ProductChurnData[] = products;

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
        return (
            <div className="h-full flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-sm font-semibold text-slate-600">Loading product churn data...</p>
                </div>
            </div>
        );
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
    if (!data || data.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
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
                        layout="horizontal"
                        margin={{ top: 10, right: 30, left: 20, bottom: 60 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            vertical={false}
                            strokeWidth={1}
                        />
                        <XAxis
                            dataKey="name"
                            angle={-45}
                            textAnchor="end"
                            height={100}
                            tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                        />
                        <YAxis
                            label={{ value: 'Churn Rate (%)', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: 14, fontWeight: 700 } }}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            width={70}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(225, 29, 72, 0.1)' }}
                        />
                        <Bar dataKey="churnRate" radius={[8, 8, 0, 0]}>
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
