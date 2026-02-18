import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle, TrendingUp } from 'lucide-react';

/**
 * SubProductsByChurnRisk - Bar chart showing subproducts ranked by churn risk
 * Displays risk levels with color coding and percentages
 */

interface SubProductChurnData {
    name: string;
    churnRate: number;
    riskLevel: 'high' | 'medium' | 'low';
}

interface SubProductsByChurnRiskProps {
    height?: number | string;
}

const SubProductsByChurnRisk: React.FC<SubProductsByChurnRiskProps> = ({ height = '100%' }) => {
    // TODO: Replace with actual API call
    const data: SubProductChurnData[] = [
        { name: 'Starter Pack', churnRate: 12.4, riskLevel: 'high' },
        { name: 'Business Analytics Plus', churnRate: 7.8, riskLevel: 'medium' },
        { name: 'Standard Edition', churnRate: 5.1, riskLevel: 'low' },
        { name: 'Enterprise Suite Pro', churnRate: 4.2, riskLevel: 'low' },
    ];

    const getRiskColor = (risk: string) => {
        switch (risk) {
            case 'high':
                return '#03045e'; // brand-900
            case 'medium':
                return '#0077b6'; // brand-700
            case 'low':
                return '#48cae4'; // brand-400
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
                        margin={{ top: 10, right: 30, left: 20, bottom: 40 }}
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
                            height={80}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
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
                            cursor={{ fill: 'rgba(3, 4, 94, 0.1)' }}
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
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-900" />
                    <span className="text-xs font-bold text-slate-700">High Risk (&gt;10%)</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-700" />
                    <span className="text-xs font-bold text-slate-700">Medium Risk (5-10%)</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-400" />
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

export default SubProductsByChurnRisk;
