import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign, Users } from 'lucide-react';
import { useRevenueDrillDown } from '@/hooks/useRevenueDrillDown';

/**
 * RevenueDrillDownChart - Horizontal bar chart showing drill-down revenue
 * Shows products/sub-products ranked by revenue with customer count in tooltips
 *
 * Usage:
 * - BU level: drillDimension="product" to show products by revenue
 * - Product level: drillDimension="sub_product" to show sub-products
 * - Sub-product level: drillDimension="product_item" to show items
 */

interface RevenueDrillDownChartProps {
    level: 'overall' | 'bu' | 'product' | 'sub_product' | 'product_item';
    drillDimension: 'product' | 'sub_product' | 'product_item';
    filters?: any;
    height?: number | string;
    onItemClick?: (name: string) => void;
}

const RevenueDrillDownChart: React.FC<RevenueDrillDownChartProps> = ({
    level,
    drillDimension,
    filters,
    height = '100%',
    onItemClick
}) => {
    const { data, isLoading, error } = useRevenueDrillDown(level, drillDimension, filters);

    // Transform API data to chart format
    const chartData = React.useMemo(() => {
        if (!data || data.length === 0) return [];

        // Get the field name based on drill dimension
        const nameField = drillDimension === 'product' ? 'product'
            : drillDimension === 'sub_product' ? 'sub_product'
            : 'product_item';

        return data
            .filter(item => item[nameField]) // Filter out items without names
            .map(item => ({
                name: item[nameField] || 'Unknown',
                revenue: item.total_revenue || 0,
                customers: item.total_customer || 0,
                displayRevenue: `$${((item.total_revenue || 0) / 1000).toFixed(1)}K`
            }))
            .sort((a, b) => b.revenue - a.revenue) // Sort by revenue descending
            .slice(0, 10); // Show top 10
    }, [data, drillDimension]);

    // Generate gradient colors from highest to lowest revenue
    const getRevenueColor = (index: number) => {
        const colors = [
            '#1e40af', // Blue-800 - Highest
            '#3b82f6', // Blue-500
            '#60a5fa', // Blue-400
            '#93c5fd', // Blue-300
            '#bfdbfe', // Blue-200
            '#dbeafe', // Blue-100
            '#eff6ff', // Blue-50
            '#f1f5f9', // Slate-100
            '#f8fafc', // Slate-50
            '#ffffff', // White - Lowest
        ];
        return colors[index] || '#f8fafc';
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white px-4 py-3 rounded-xl border-2 border-slate-200 shadow-lg">
                    <p className="text-sm font-bold text-slate-800 mb-2">{data.name}</p>
                    <div className="flex items-center gap-2 mb-1">
                        <DollarSign size={14} className="text-emerald-600" />
                        <span className="text-sm font-bold text-emerald-700">{data.displayRevenue}</span>
                        <span className="text-xs text-slate-500">revenue</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Users size={14} className="text-indigo-600" />
                        <span className="text-sm font-bold text-indigo-700">{data.customers}</span>
                        <span className="text-xs text-slate-500">customers</span>
                    </div>
                </div>
            );
        }
        return null;
    };

    if (isLoading) {
        return (
            <div className="h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm text-rose-600 font-semibold">Error loading chart data</p>
            </div>
        );
    }

    if (chartData.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm text-slate-500 font-semibold">No data available</p>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Chart */}
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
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
                            label={{
                                value: 'Revenue ($K)',
                                angle: -90,
                                position: 'insideLeft',
                                style: { fill: '#64748b', fontSize: 14, fontWeight: 700 }
                            }}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            width={70}
                            tickFormatter={(value) => `${(value / 1000).toFixed(0)}`}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                        />
                        <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={getRevenueColor(index)}
                                    style={{ cursor: onItemClick ? 'pointer' : 'default' }}
                                    onClick={() => onItemClick?.(entry.name)}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-between gap-6 px-4 py-3 border-t border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-800" />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-300" />
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-200" />
                    </div>
                    <span className="text-xs font-bold text-slate-700">Revenue (Highest to Lowest)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Users size={12} />
                    <span className="font-semibold">Hover for customer count</span>
                </div>
            </div>
        </div>
    );
};

export default RevenueDrillDownChart;
