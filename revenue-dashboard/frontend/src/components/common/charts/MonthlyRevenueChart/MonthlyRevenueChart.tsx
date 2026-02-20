/**
 * MonthlyRevenueChart - Monthly Revenue Trend Line Chart
 *
 * Displays division revenue trends over time with:
 * - Total Revenue line (primary)
 * - Average Revenue line (secondary)
 * - Responsive line chart with interactive tooltip
 *
 * API: POST /subscription_revenue/metrics?level=division&extra_dimensions=month
 */

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ComposedChart
} from 'recharts';
import { useDivisionMonthlyRevenue } from '@/hooks/revenue/useDivisionMonthlyRevenue';
import { ChartLoader } from '@/components/common';

interface MonthlyRevenueChartProps {
  divisionName: string | null;
  height?: number | string;
}

/**
 * Format numbers for display
 */
const formatCurrency = (value: number): string => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value.toFixed(0)}`;
};

/**
 * Custom tooltip showing detailed information
 */
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
        <p className="text-sm font-semibold text-slate-900">Month: {data.month}</p>
        {payload.map((entry: any, idx: number) => (
          <p key={idx} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

/**
 * Monthly Revenue Chart Component
 */
const MonthlyRevenueChart: React.FC<MonthlyRevenueChartProps> = ({
  divisionName,
  height = 300
}) => {
  const { data, isLoading, error } = useDivisionMonthlyRevenue(divisionName);

  if (isLoading) {
    return <ChartLoader />;
  }

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-sm text-red-500 font-semibold">Error loading revenue data</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-sm text-slate-400 font-semibold">No revenue data available</p>
      </div>
    );
  }

  // Format data for display
  const chartData = data.map(item => ({
    ...item,
    monthLabel: `${item.month}`,
    month: item.month,
    revenue: Math.round(item.revenue),
    averageRevenue: Math.round(item.averageRevenue)
  }));

  return (
    <div className="w-full h-full flex items-center justify-center">
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="monthLabel"
            stroke="#64748b"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#64748b"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => formatCurrency(value)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            textStyle={{ fontSize: '12px', color: '#475569' }}
          />

          {/* Total Revenue Line */}
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 4 }}
            activeDot={{ r: 6 }}
            name="Total Revenue"
            isAnimationActive={true}
          />

          {/* Average Revenue Line */}
          <Line
            type="monotone"
            dataKey="averageRevenue"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={{ fill: '#8b5cf6', r: 4 }}
            activeDot={{ r: 6 }}
            name="Average Revenue"
            isAnimationActive={true}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyRevenueChart;
