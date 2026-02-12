import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle, DollarSign } from 'lucide-react';

/**
 * SubProductsByRevenue - Bar chart showing subproducts ranked by revenue
 * Displays revenue with gradient color coding
 */

interface SubProductRevenueData {
    name: string;
    revenue: number;
    displayRevenue: string;
}

interface SubProductsByRevenueProps {
    height?: number | string;
    onSubProductClick?: (id: string) => void;
}

const SubProductsByRevenue: React.FC<SubProductsByRevenueProps> = ({ height = '100%', onSubProductClick }) => {
    // TODO: Replace with actual API call
    const data: SubProductRevenueData[] = [
        { name: 'Enterprise Suite Pro', revenue: 842, displayRevenue: '$842K' },
        { name: 'Business Analytics Plus', revenue: 624, displayRevenue: '$624K' },
        { name: 'Standard Edition', revenue: 518, displayRevenue: '$518K' },
        { name: 'Starter Pack', revenue: 416, displayRevenue: '$416K' },
    ];

    // Generate gradient colors from highest to lowest revenue
    const getRevenueColor = (index: number) => {
        const colors = [
            '#1e40af', // Blue-800 - Highest
            '#3b82f6', // Blue-500
            '#60a5fa', // Blue-400
            '#93c5fd', // Blue-300 - Lowest
        ];
        return colors[index] || '#93c5fd';
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white px-4 py-3 rounded-xl border-2 border-slate-200 shadow-lg">
                    <p className="text-sm font-bold text-slate-800 mb-1">{data.name}</p>
                    <div className="flex items-center gap-2">
                        <DollarSign size={14} className="text-blue-600" />
                        <span className="text-sm font-bold text-blue-700">{data.displayRevenue}</span>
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
                            label={{ value: 'Revenue ($K)', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: 14, fontWeight: 700 } }}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            width={70}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                        />
                        <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={getRevenueColor(index)}
                                    style={{ cursor: onSubProductClick ? 'pointer' : 'default' }}
                                    onClick={() => onSubProductClick?.(entry.name)}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 px-4 py-3 border-t border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-800" />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-300" />
                    </div>
                    <span className="text-xs font-bold text-slate-700">Revenue (Highest to Lowest)</span>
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

export default SubProductsByRevenue;
