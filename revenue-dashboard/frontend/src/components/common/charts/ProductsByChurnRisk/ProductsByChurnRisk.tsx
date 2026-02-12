import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle } from 'lucide-react';

/**
 * ProductsByChurnRisk - Bar chart showing products ranked by churn risk
 * PRD Section 5.2 - BU Dashboard Chart #3
 */

interface ProductChurnData {
    name: string;
    churnRate: number;
    riskLevel: 'high' | 'medium' | 'low';
}

interface ProductsByChurnRiskProps {
    height?: number | string;
}

const ProductsByChurnRisk: React.FC<ProductsByChurnRiskProps> = ({ height = '100%' }) => {
    // TODO: Replace with actual API call
    const data: ProductChurnData[] = [
        { name: 'DevOps Automation Suite', churnRate: 11.2, riskLevel: 'high' },
        { name: 'Security & Compliance Tools', churnRate: 7.5, riskLevel: 'medium' },
        { name: 'Data Analytics Platform', churnRate: 5.2, riskLevel: 'low' },
        { name: 'API Management Gateway', churnRate: 4.1, riskLevel: 'low' },
        { name: 'Cloud Infrastructure Suite', churnRate: 3.8, riskLevel: 'low' },
    ];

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

            {/* Data Pending Badge */}
            <div className="px-4 py-2 border-t border-slate-200 bg-amber-50/50">
                <div className="flex items-center gap-2 text-xs text-amber-700">
                    <AlertCircle size={14} />
                    <span className="font-semibold">Data Pending Integration</span>
                </div>
            </div>
        </div>
    );
};

export default ProductsByChurnRisk;
