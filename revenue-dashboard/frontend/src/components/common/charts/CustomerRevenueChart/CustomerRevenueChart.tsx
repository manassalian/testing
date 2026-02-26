/**
 * CustomerRevenueChart - Customer Monthly Revenue Trend
 *
 * Displays customer-level monthly revenue with brand palette styling
 */

import React, { useMemo } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useCustomerMonthlyRevenue } from '@/hooks/useCustomerDetail';
import { useDateRangeStore } from '@/store/dateRangeStore';

interface CustomerRevenueChartProps {
  customerId: string;
  height?: number | string;
  productItem?: string | null;
}

const CHART_COLORS = {
  primary: '#03045e',
  primaryLight: '#023e8a',
  gridStroke: '#e2e8f0',
  gridColor: '#cbd5e1',
  axisColor: '#64748b',
};

export const CustomerRevenueChart: React.FC<CustomerRevenueChartProps> = ({ customerId, height = 300, productItem }) => {
  const dateRange = useDateRangeStore(state => state.dateRange);
  const { data: monthlyRevenueData } = useCustomerMonthlyRevenue(
    customerId,
    dateRange.startMonth,
    dateRange.endMonth,
    null,  // bu
    null,  // product
    productItem  // ✅ Now passes productItem filter
  );

  const chartData = useMemo(() => {
    if (!monthlyRevenueData?.data) return [];
    return monthlyRevenueData.data.map(row => {
      const monthStr = String(row.month);
      const year = monthStr.substring(0, 4);
      const month = monthStr.substring(4, 6);
      const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleString('default', { month: 'short' });
      return {
        name: `${monthName} ${year}`,
        revenue: parseFloat(row.total_revenue.toFixed(2))
      };
    });
  }, [monthlyRevenueData]);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
        <defs>
          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHART_COLORS.primary} stopOpacity={0.2} />
            <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={CHART_COLORS.gridStroke}
          vertical={false}
          strokeWidth={1}
        />
        <XAxis
          dataKey="name"
          axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
          tickLine={false}
          tick={{ fill: CHART_COLORS.axisColor, fontSize: 14, fontWeight: 600 }}
          dy={10}
        />
        <YAxis
          axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
          tickLine={false}
          tick={{ fill: CHART_COLORS.axisColor, fontSize: 14, fontWeight: 600 }}
          width={65}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: `2px solid ${CHART_COLORS.gridStroke}`,
            boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
            padding: '10px 14px',
            fontSize: '14px'
          }}
          formatter={(value: any) => [
            <span className="font-bold text-slate-900 text-sm">${Number(value).toFixed(2)}</span>,
            <span className="text-slate-500 text-sm">Revenue</span>
          ]}
          labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke={CHART_COLORS.primary}
          strokeWidth={3}
          fill="url(#revenueGradient)"
          dot={{
            fill: CHART_COLORS.primary,
            stroke: '#fff',
            strokeWidth: 2.5,
            r: 5
          }}
          activeDot={{
            fill: CHART_COLORS.primaryLight,
            stroke: '#fff',
            strokeWidth: 3,
            r: 7,
            style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default CustomerRevenueChart;
