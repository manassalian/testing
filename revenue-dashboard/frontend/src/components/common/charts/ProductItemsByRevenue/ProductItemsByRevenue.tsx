import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign } from 'lucide-react';
import { formatRevenue } from '@/utils/formatters';
import { useProductItemRevenue } from '@/hooks/useProductItemRevenueInSubProduct';
import { useProductItemChurnRates } from '@/hooks/churn/useProductItemChurnRates';
import { ChartLoader } from '@/components/common';

/**
 * ProductItemsByRevenue - Bar chart showing product items ranked by revenue
 * Displays Top 6 product items with revenue from subscription API + customer counts from churn API
 *
 * Uses real API data from:
 * - Revenue: POST /subscription_revenue/metrics?level=product_item
 * - Customers: POST /analytics/churn?level=product_item (for accurate customer counts)
 */

interface ProductItemRevenueData {
    name: string;
    revenue: number;
    displayRevenue: string;
}

interface ProductItemsByRevenueProps {
    subProductName?: string | null;  // Sub-Product Name index filter
    productName?: string | null;     // Main product name filter
    height?: number | string;
    onProductItemClick?: (name: string) => void;
}

const ProductItemsByRevenue: React.FC<ProductItemsByRevenueProps> = ({ subProductName, productName, height = '100%', onProductItemClick }) => {
    console.log('[ProductItemsByRevenue] Rendered with filters:', { subProductName, productName });

    // Custom X-Axis Tick component for wrapping long product item names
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

    // Fetch product items revenue from Revenue API
    const { productItems: revenueItems, isLoading: revenueLoading } = useProductItemRevenue(subProductName, productName);

    // Fetch product items customer counts from Churn API (product_item level)
    // NOTE: Stage 2 skips sub_product and goes directly to product_item level
    const { productItems: churnItems, isLoading: churnLoading } = useProductItemChurnRates(productName, null);  // Pass productName, null for buId (gets from store)

    console.log('[ProductItemsByRevenue] Product Items from hooks:', {
        revenueCount: revenueItems?.length,
        churnCount: churnItems?.length,
        isLoading: revenueLoading || churnLoading,
        firstProductItem: revenueItems?.[0]?.productItemName,
        firstRevenue: revenueItems?.[0]?.revenue
    });

    // Transform and merge API data - Take Top 6 by revenue
    const data: ProductItemRevenueData[] = useMemo(() => {
        if (!revenueItems || revenueItems.length === 0) {
            console.log('[ProductItemsByRevenue] No product items to display');
            return [];
        }

        // Create a map of churn data for quick lookup
        const churnMap = new Map(
            churnItems.map(item => [
                item.productItemName,
                { totalCustomers: item.totalCustomers }
            ])
        );

        // Take top 6 product items by revenue (with merged churn data for reference)
        const chartData = revenueItems.slice(0, 6).map(item => {
            const churnData = churnMap.get(item.productItemName);
            return {
                name: item.productItemName,
                revenue: item.revenue / 1000, // Convert to thousands for chart Y-axis
                displayRevenue: formatRevenue(item.revenue), // Format with K/M suffix
                // customers: churnData?.totalCustomers || 0, // Store customer count for reference
            };
        });

        console.log('[ProductItemsByRevenue] Chart data:', {
            count: chartData.length,
            data: chartData
        });

        return chartData;
    }, [revenueItems, churnItems]);

    // Show loading state
    if (revenueLoading || churnLoading) {
        return <ChartLoader />;
    }

    // Show empty state if no data
    if (data.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm font-semibold text-slate-400">No product item data available</p>
            </div>
        );
    }

    // Generate gradient colors from highest to lowest revenue - Enhanced contrast
    const getRevenueColor = (index: number) => {
        const colors = [
            '#03045e', // brand-900
            '#023e8a', // brand-800
            '#0077b6', // brand-700
            '#0096c7', // brand-600
            '#00b4d8', // brand-500
            '#48cae4', // brand-400
        ];
        return colors[index] || '#90e0ef';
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
                        margin={{ top: 20, right: 30, left: 30, bottom: 80 }}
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
                                    style={{ cursor: onProductItemClick ? 'pointer' : 'default' }}
                                    onClick={() => onProductItemClick?.(entry.name)}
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

export default ProductItemsByRevenue;
