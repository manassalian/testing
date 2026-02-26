/**
 * CustomerChurnRisk - Customer Churn Risk Analysis
 *
 * Displays customer-level churn data in table and bar chart format
 */

import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useCustomerChurnPredictions } from '@/hooks/useCustomerDetail';

interface CustomerChurnRiskProps {
  customerId: string;
  height?: number | string;
}

const CHART_COLORS = {
  primary: '#03045e',
  gridStroke: '#e2e8f0',
  gridColor: '#cbd5e1',
  axisColor: '#64748b',
};

export const CustomerChurnRisk: React.FC<CustomerChurnRiskProps> = ({ customerId, height = 250 }) => {
  const { data: churnData } = useCustomerChurnPredictions(customerId);

  const chartData = useMemo(() => {
    if (!churnData?.records) return [];
    return churnData.records.map(record => ({
      ...record,
      churnProbability: (record.churn_probability * 100).toFixed(1),
      totalRevenueFormatted: record.total_revenue.toFixed(2)
    }));
  }, [churnData]);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={CHART_COLORS.gridStroke}
          vertical={false}
          strokeWidth={1}
        />
        <XAxis
          dataKey="product_item_name"
          axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
          tickLine={false}
          tick={{ fill: CHART_COLORS.axisColor, fontSize: 12, fontWeight: 600 }}
          angle={-45}
          textAnchor="end"
          height={100}
        />
        <YAxis
          axisLine={{ stroke: CHART_COLORS.gridColor, strokeWidth: 2 }}
          tickLine={false}
          tick={{ fill: CHART_COLORS.axisColor, fontSize: 12, fontWeight: 600 }}
          width={65}
          label={{ value: 'Churn %', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: `2px solid ${CHART_COLORS.gridStroke}`,
            boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
            padding: '10px 14px',
            fontSize: '14px'
          }}
          formatter={(value) => [
            <span className="font-bold text-slate-900 text-sm">{Number(value).toFixed(1)}%</span>,
            <span className="text-slate-500 text-sm">Probability</span>
          ]}
          labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
        />
        <Bar
          dataKey="churnProbability"
          fill={CHART_COLORS.primary}
          radius={[8, 8, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CustomerChurnRisk;
