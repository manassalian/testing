import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { useProductMonthlyRevenue } from '@/hooks/useProductMonthlyRevenue';
import { useSubProductMonthlyRevenue } from '@/hooks/useSubProductMonthlyRevenue';
import { useProductItemMonthlyRevenue } from '@/hooks/useProductItemMonthlyRevenue';
import { useBUMonthlyRevenue } from '@/hooks/useBUMonthlyRevenue';
import { useOverallMonthlyRevenue } from '@/hooks/useOverallMonthlyRevenue';
import { formatRevenue } from '@/utils/formatters';

/**
 * RevenueTrend - Monthly Revenue Trend for Overall, BU, and Product Levels
 *
 * DESIGN: Refined Editorial Analytics
 * - Clean trend line with subtle gradient
 * - Sophisticated blue theme
 * - Growth indicator
 * - Professional typography
 *
 * Uses real API data:
 * - Overall: POST /subscription_revenue/metrics?level=overall&extra_dimensions=month
 * - BU: POST /subscription_revenue/metrics?level=bu&extra_dimensions=month
 * - Product: POST /subscription_revenue/metrics?level=product&extra_dimensions=month
 */

interface RevenueTrendProps {
    buId?: string | null;
    productName?: string;
    subProductName?: string;
    itemProductName?: string;
    height?: number | string;
}

const RevenueTrend: React.FC<RevenueTrendProps> = ({ buId, productName, subProductName, itemProductName, height = 250 }) => {
    console.log('[RevenueTrend] 🚀 COMPONENT RENDERING');
    console.log('[RevenueTrend] Props received:', { buId, productName, subProductName, itemProductName, height });

    // Determine which level based on props (priority: item > sub > product > bu > overall)
    const isProductItem = !!itemProductName;
    const isSubProduct = !isProductItem && !!subProductName;
    const isProduct = !isProductItem && !isSubProduct && !!productName;
    const isBU = !isProductItem && !isSubProduct && !isProduct && !!buId;
    const isOverall = !isProductItem && !isSubProduct && !isProduct && !isBU;

    console.log('[RevenueTrend] 🎯 Level determination:', {
        isProductItem,
        isSubProduct,
        isProduct,
        isBU,
        isOverall,
        selectedLevel: isProductItem ? 'product_item' : (isSubProduct ? 'sub_product' : (isProduct ? 'product' : (isBU ? 'bu' : 'overall')))
    });

    // Fetch data from appropriate hook
    const { data: overallMonthlyData, isLoading: isOverallLoading } = useOverallMonthlyRevenue();
    const { data: buMonthlyData, isLoading: isBULoading } = useBUMonthlyRevenue(buId);
    const { data: productMonthlyData, isLoading: isProductLoading } = useProductMonthlyRevenue(productName);
    const { data: subProductMonthlyData, isLoading: isSubProductLoading } = useSubProductMonthlyRevenue(subProductName);
    const { data: productItemMonthlyData, isLoading: isProductItemLoading } = useProductItemMonthlyRevenue(itemProductName);

    // Select the appropriate data and loading state based on level
    const monthlyData = isProductItem ? productItemMonthlyData :
                       (isSubProduct ? subProductMonthlyData :
                       (isProduct ? productMonthlyData :
                       (isBU ? buMonthlyData : overallMonthlyData)));

    const isLoading = isProductItem ? isProductItemLoading :
                     (isSubProduct ? isSubProductLoading :
                     (isProduct ? isProductLoading :
                     (isBU ? isBULoading : isOverallLoading)));

    console.log('[RevenueTrend] 📊 Selected data:', {
        dataLength: monthlyData?.length || 0,
        isLoading,
        firstDataPoint: monthlyData?.[0],
        allDataSources: {
            productItem: { length: productItemMonthlyData?.length || 0, loading: isProductItemLoading },
            subProduct: { length: subProductMonthlyData?.length || 0, loading: isSubProductLoading },
            product: { length: productMonthlyData?.length || 0, loading: isProductLoading },
            bu: { length: buMonthlyData?.length || 0, loading: isBULoading },
            overall: { length: overallMonthlyData?.length || 0, loading: isOverallLoading }
        }
    });

    // Calculate growth and average revenue
    const { revenueTrendData, growth, avgRevenue } = useMemo(() => {
        if (!monthlyData || monthlyData.length === 0) {
            return { revenueTrendData: [], growth: 0, avgRevenue: 0 };
        }

        // Transform data for chart (convert to K for display)
        const chartData = monthlyData.map(item => ({
            month: item.formattedMonth || item.month,
            revenue: item.revenue / 1000,  // Convert to K
        }));

        // Calculate YoY growth (compare first and last month)
        const firstMonth = monthlyData[0];
        const lastMonth = monthlyData[monthlyData.length - 1];
        const growthRate = firstMonth.revenue > 0
            ? ((lastMonth.revenue - firstMonth.revenue) / firstMonth.revenue) * 100
            : 0;

        // Calculate average revenue
        const totalRevenue = monthlyData.reduce((sum, item) => sum + item.revenue, 0);
        const avgRev = (totalRevenue / monthlyData.length) / 1000;  // Convert to K

        return {
            revenueTrendData: chartData,
            growth: growthRate,
            avgRevenue: avgRev,
        };
    }, [monthlyData]);

    // Show loading state
    if (isLoading) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <div className="flex gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
            </div>
        );
    }

    // Show empty state
    if (revenueTrendData.length === 0) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p className="text-sm text-slate-400 font-semibold">No revenue trend data available</p>
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col">
            {/* Trend Indicator */}
            <div className="px-2 pb-3 flex items-center justify-end gap-2">
                <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-lg">
                    <TrendingUp size={16} className="text-emerald-600" />
                    <span className="text-sm font-black text-emerald-700">
                        +{growth.toFixed(1)}% YoY
                    </span>
                </div>
            </div>

            {/* Chart */}
            <div className="relative flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={revenueTrendData}
                        margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
                    >
                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            vertical={false}
                            strokeWidth={1}
                        />

                        {/* Average line */}
                        <ReferenceLine
                            y={avgRevenue}
                            stroke="#94a3b8"
                            strokeDasharray="4 4"
                            strokeWidth={1.5}
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            dy={10}
                        />

                        <YAxis
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
                            tickFormatter={(value) => `$${value}k`}
                            width={65}
                        />

                        <Tooltip
                            contentStyle={{
                                borderRadius: '12px',
                                border: '2px solid #e2e8f0',
                                boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                                padding: '10px 14px',
                                fontSize: '14px'
                            }}
                            formatter={(value: any) => [
                                <span className="font-bold text-slate-900 text-sm">${Number(value).toFixed(1)}k</span>,
                                <span className="text-slate-500 text-sm">Revenue</span>
                            ]}
                            labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            fill="url(#revenueGradient)"
                            dot={{
                                fill: '#3b82f6',
                                stroke: '#fff',
                                strokeWidth: 2.5,
                                r: 5
                            }}
                            activeDot={{
                                fill: '#1e40af',
                                stroke: '#fff',
                                strokeWidth: 3,
                                r: 7,
                                style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RevenueTrend;
