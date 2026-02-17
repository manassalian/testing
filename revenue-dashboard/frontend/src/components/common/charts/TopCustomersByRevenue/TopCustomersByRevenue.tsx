import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTopCustomers } from '@/hooks/useTopCustomers';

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
    height = 300
}) => {
    // Use the existing useTopCustomers hook with appropriate filters
    const { data } = useTopCustomers({
        buId,
        productId: productName,
        subProductId: subProductName,
        itemId: itemProductName
    });

    // Transform data for chart - Take Top 6 for better straight label fit
    const chartData = data.slice(0, 6).map(customer => ({
        name: customer.name,
        revenue: customer.revenue,
        risk: customer.risk
    }));

    // Risk-based colors
    const getRiskColor = (risk: string) => {
        switch (risk) {
            case 'High': return '#ef4444';
            case 'Medium': return '#f59e0b';
            case 'Low': return '#10b981';
            default: return '#3b82f6';
        }
    };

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
                <div className="bg-white px-4 py-3 rounded-xl border-2 border-slate-200 shadow-xl">
                    <p className="text-sm font-bold text-slate-800 mb-1">{payload[0].payload.name}</p>
                    <p className="text-sm text-slate-600">
                        Revenue: <span className="font-bold">${payload[0].value}k</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        Risk: <span className={`font-bold ${payload[0].payload.risk === 'High' ? 'text-red-600' :
                            payload[0].payload.risk === 'Medium' ? 'text-amber-600' :
                                'text-green-600'
                            }`}>{payload[0].payload.risk}</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 10, bottom: 120 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                    dataKey="name"
                    height={70}
                    interval={0}
                    tick={<CustomXAxisTick />}
                    axisLine={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                    tickLine={false}
                />
                <YAxis
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }}
                    tickLine={false}
                    axisLine={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                    tickFormatter={(value) => `$${value}k`}
                    width={70}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
                <Bar
                    dataKey="revenue"
                    radius={[6, 6, 0, 0]}
                >
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getRiskColor(entry.risk)} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default TopCustomersByRevenue;
