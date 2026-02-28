import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle } from 'lucide-react';
import { useProductItemChurnRates } from '@/hooks/useProductItemChurnRates';
import { ChartLoader } from '@/components/common';

/**
 * ProductItemsByChurnRisk - Bar chart showing product items ranked by churn rate
 * Stage 2 - Main Product Dashboard - Churn Risk Analysis Tab
 *
 * Uses real API data from:
 * POST /analytics/churn?level=product_item&extra_dimensions=product_item
 * Body: { "Main_Product_Name": ["Product A"], "Churn_Month": [202501, 202512] }
 */

interface ProductItemChurnData {
    name: string;
    churnRate: number;
    displayChurnRate: string;
    totalCustomers: number;
}

interface ProductItemsByChurnRiskProps {
    productName?: string | null;     // Main product name filter
    buId?: string | null;            // Business Unit filter
    height?: number | string;
    onProductItemClick?: (name: string) => void;
}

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

const ProductItemsByChurnRisk: React.FC<ProductItemsByChurnRiskProps> = ({
    productName,
    buId,
    height = '100%',
    onProductItemClick
}) => {
    console.log('[ProductItemsByChurnRisk] Rendered with:', { productName, buId });

    // Fetch product items from API
    const { productItems, isLoading } = useProductItemChurnRates(productName, buId);

    console.log('[ProductItemsByChurnRisk] Product Items from hook:', {
        count: productItems?.length,
        isLoading,
        firstProductItem: productItems?.[0]?.productItemName,
        firstChurnRate: productItems?.[0]?.churnRatePercent
    });

    // Transform API data to chart format
    const data: ProductItemChurnData[] = useMemo(() => {
        if (!productItems || productItems.length === 0) {
            console.log('[ProductItemsByChurnRisk] No product items to display');
            return [];
        }

        // Take top 10 product items by churn rate
        const chartData = productItems.slice(0, 10).map(productItem => ({
            name: productItem.productItemName,
            churnRate: productItem.churnRatePercent,
            displayChurnRate: `${productItem.churnRatePercent.toFixed(1)}%`,
            totalCustomers: productItem.totalCustomers,
        }));

        console.log('[ProductItemsByChurnRisk] Chart data:', {
            count: chartData.length,
            data: chartData
        });

        return chartData;
    }, [productItems]);

    // Show loading state
    if (isLoading) {
        return <ChartLoader />;
    }

    // Show empty state if no data
    if (data.length === 0) {
        return (
            <div className="h-full flex items-center justify-center">
                <p className="text-sm font-semibold text-slate-400">No churn data available</p>
            </div>
        );
    }

    // Generate gradient colors from highest to lowest churn rate - Brand blue gradient (Insights palette)
    const getChurnRiskColor = (index: number) => {
        const colors = [
            '#03045e', // brand-900 - Highest risk (darkest)
            '#023e8a', // brand-800
            '#0077b6', // brand-700
            '#0096c7', // brand-600
            '#00b4d8', // brand-500
            '#48cae4', // brand-400
            '#90e0ef', // brand-300
            '#ade8f4', // brand-200
            '#caf0f8', // brand-100
            '#e0f7fa', // brand-50 - Lowest risk
        ];
        return colors[index] || '#e0f7fa';
    };

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white px-4 py-3 rounded-xl border-2 border-slate-200 shadow-lg">
                    <p className="text-sm font-bold text-slate-800 mb-2">{data.name}</p>
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <AlertTriangle size={14} className="text-brand-600" />
                            <span className="text-sm font-bold text-brand-700">
                                Churn Rate: {data.displayChurnRate}
                            </span>
                        </div>
                        <div className="text-xs text-slate-600">
                            Total Customers: {data.totalCustomers.toLocaleString()}
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="relative h-full flex flex-col">
            {/* Chart Container */}
            <div className="flex-1 min-h-[480px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        layout="horizontal"
                        margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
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
                            label={{
                                value: 'Churn Rate (%)',
                                angle: -90,
                                position: 'insideLeft',
                                style: { fill: '#475569', fontSize: 13, fontWeight: 700 }
                            }}
                            tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickLine={false}
                            width={70}
                            domain={[0, 100]}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{ fill: 'rgba(0, 150, 199, 0.1)' }}
                        />
                        <Bar dataKey="churnRate" radius={[8, 8, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={getChurnRiskColor(index)}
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
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-100" />
                    </div>
                    <span className="text-xs font-bold text-slate-700">Churn Risk (Highest to Lowest)</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-emerald-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="font-semibold">Live Data</span>
                </div>
            </div>
        </div>
    );
};

export default ProductItemsByChurnRisk;
