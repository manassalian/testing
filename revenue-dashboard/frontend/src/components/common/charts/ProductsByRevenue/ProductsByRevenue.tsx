import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign } from 'lucide-react';
import { formatRevenue } from '@/utils/formatters';
import { useProductRevenueInBU } from '@/hooks/useProductRevenueInBU';
import { ChartLoader } from '@/components/common';

/**
 * ProductsByRevenue - Bar chart showing products ranked by revenue
 * PRD Section 5.2 - BU Dashboard Chart #2
 *
 * Uses real API data from:
 * POST /subscription_revenue/metrics?level=product
 * Body: { "bu_id": ["BU_300210"] }
 */

interface ProductRevenueData {
    name: string;
    revenue: number;
    displayRevenue: string;
}

interface ProductsByRevenueProps {
    buId?: string | null;  // BU ID to filter products
    height?: number | string;
    onProductClick?: (id: string) => void;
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
            <text x={0} y={15} dy={0} textAnchor="middle" fill="#475569" fontSize={10} fontWeight={600}>
                {line1.length > 15 ? `${line1.slice(0, 12)}...` : line1}
            </text>
            {line2 && (
                <text x={0} y={28} dy={0} textAnchor="middle" fill="#475569" fontSize={10} fontWeight={600}>
                    {line2.length > 15 ? `${line2.slice(0, 12)}...` : line2}
                </text>
            )}
        </g>
    );
};

const ProductsByRevenue: React.FC<ProductsByRevenueProps> = ({ buId, height = '100%', onProductClick }) => {
    console.log('[ProductsByRevenue] Rendered with buId:', buId);

    // ✅ Fetch products for this BU from API
    // Returns separate loading states:
    // - isLoading: Revenue API (chart displays when this is false)
    // - churnLoading: Churn API (customer counts load independently)
    const { products, isLoading } = useProductRevenueInBU(buId);

    console.log('[ProductsByRevenue] Products from hook:', {
        count: products?.length,
        isLoading,
        firstProduct: products?.[0]?.productName,
        firstRevenue: products?.[0]?.revenue
    });

    // Transform API data to chart format
    const data: ProductRevenueData[] = useMemo(() => {
        if (!products || products.length === 0) {
            console.log('[ProductsByRevenue] No products to display');
            return [];
        }

        // Take top 10 products by revenue
        const chartData = products.slice(0, 8).map(product => ({
            name: product.productName,
            revenue: product.revenue / 1000, // Convert to thousands for chart Y-axis
            displayRevenue: formatRevenue(product.revenue), // Format with K/M suffix
        }));

        console.log('[ProductsByRevenue] Chart data:', {
            count: chartData.length,
            data: chartData
        });

        return chartData;
    }, [products]);

    // Show loading state
    if (isLoading) {
        return <ChartLoader />;
    }

    // Show empty state if no data
    if (data.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm font-semibold text-slate-400">No product data available</p>
            </div>
        );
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

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white px-4 py-3 rounded-xl border-2 border-slate-200 shadow-lg">
                    <p className="text-sm font-bold text-slate-800 mb-1">{data.name}</p>
                    <div className="flex items-center gap-2">
                        <DollarSign size={14} className="text-brand-600" />
                        <span className="text-sm font-bold text-brand-700">{data.displayRevenue}</span>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="h-full flex flex-col">
            {/* Chart Container - Increased height, reduced white space */}
            <div className="flex-1 min-h-[480px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 30, left: 30, bottom: 90 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            vertical={false}
                            strokeWidth={1}
                        />
                        <XAxis
                            dataKey="name"
                            height={60}
                            interval={0}
                            tick={<CustomXAxisTick />}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                        />
                        <YAxis
                            label={{ value: 'Revenue ($K)', angle: -90, position: 'center', dx: -55, style: { fill: '#475569', fontSize: 13, fontWeight: 700 } }}
                            tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            tickFormatter={(value) => `${value}k`}
                            width={80}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(0, 150, 199, 0.1)' }}
                        />
                        <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={getRevenueColor(index)}
                                    style={{ cursor: onProductClick ? 'pointer' : 'default' }}
                                    onClick={() => onProductClick?.(entry.name)}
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
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-900" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-700" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-300" />
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-100" />
                    </div>
                    <span className="text-xs font-bold text-slate-700">Revenue (Highest to Lowest)</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-emerald-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="font-semibold">Live Data</span>
                </div>
            </div>
        </div>
    );
};

export default ProductsByRevenue;
