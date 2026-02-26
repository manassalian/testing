import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTopCustomers } from '@/hooks/useTopCustomers';
import { ChartLoader } from '@/components/common';

/**
 * TopCustomersByRevenue - Bar chart showing top customers by revenue
 * Supports filtering by BU, Product, Sub-Product, and Product Item
 *
 * Used in Stage 4 (Product Item level) - Row 1, Right panel
 */

interface TopCustomersByRevenueProps {
    buId?: string | null;
    productName?: string | null;
    subProductName?: string | null;
    itemProductName?: string | null;
    height?: string | number;
    onCustomerSelect?: (customerId: string) => void;
}

const CustomXAxisTick = (props: any) => {
    const { x, y, payload } = props;
    const value = payload.value;

    // Split value into lines if it's too long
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

const TopCustomersByRevenue: React.FC<TopCustomersByRevenueProps> = ({
    buId,
    productName,
    subProductName,
    itemProductName,
    height = 580,
    onCustomerSelect
}) => {
    // Use the existing useTopCustomers hook with appropriate filters
    const { data, isLoading } = useTopCustomers({
        buId,
        productId: productName,
        subProductId: subProductName,
        itemId: itemProductName
    });

    if (isLoading) {
        return <ChartLoader />;
    }

    // Generate gradient colors using the new brand palette
    const getRevenueColor = (index: number) => {
        const colors = [
            '#03045e', // brand-900
            '#023e8a', // brand-800
            '#0077b6', // brand-700
            '#0096c7', // brand-600
            '#00b4d8', // brand-500
            '#48cae4', // brand-400
            '#90e0ef', // brand-300
            '#ade8f4', // brand-200
        ];
        return colors[index] || '#caf0f8';
    };

    // Transform data for chart - Take Top 6 for better straight label fit
    // Preserve customerId for drill-down capability
    const chartData = (data || []).slice(0, 6).map(customer => ({
        id: customer.id,
        name: customer.name,
        revenue: customer.revenue
    }));

    if (!data || data.length === 0) {
        return (
            <div className="w-full h-full flex items-center justify-center text-slate-400">
                <p>No customer data available</p>
            </div>
        );
    }

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white px-4 py-3 rounded-xl border-2 border-brand-100 shadow-xl">
                    <p className="text-sm font-black text-brand-900 mb-1">{payload[0].payload.name}</p>
                    <p className="text-sm font-bold text-slate-500">
                        Revenue: <span className="font-black text-brand-700">${payload[0].value}k</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    const handleBarClick = (data: any) => {
        if (onCustomerSelect && data.id) {
            console.log('[TopCustomersByRevenue] 🔗 Bar clicked for customer:', data.id);
            onCustomerSelect(data.id);
        }
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex-1 min-h-[480px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{ top: 20, right: 30, left: 10, bottom: 90 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f8fafc" vertical={false} />
                        <XAxis
                            dataKey="name"
                            height={70}
                            interval={0}
                            tick={<CustomXAxisTick />}
                            axisLine={{ stroke: '#ade8f4', strokeWidth: 2 }}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 11, fontWeight: 700, fill: '#0077b6' }}
                            tickLine={false}
                            axisLine={{ stroke: '#ade8f4', strokeWidth: 2 }}
                            tickFormatter={(value) => `$${value}k`}
                            width={70}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 180, 216, 0.05)', cursor: 'pointer' }} />
                        <Bar
                            dataKey="revenue"
                            radius={[6, 6, 0, 0]}
                            fill="#0096c7"
                            isAnimationActive={true}
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={getRevenueColor(index)}
                                    onClick={() => handleBarClick(entry)}
                                    style={{ cursor: onCustomerSelect ? 'pointer' : 'default' }}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 px-4 py-3 border-t border-brand-100 bg-brand-50/10">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-900" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-300" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-100" />
                    </div>
                    <span className="text-[10px] font-bold text-brand-900 uppercase tracking-widest">Revenue (Highest to Lowest)</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 uppercase tracking-widest font-black">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span>Live Data Feed</span>
                </div>
            </div>
        </div>
    );
};

export default TopCustomersByRevenue;
