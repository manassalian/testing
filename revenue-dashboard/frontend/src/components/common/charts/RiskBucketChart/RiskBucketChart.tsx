import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useRiskBucketDistribution } from '@/hooks';
import { ChartLoader } from '@/components/common';

/**
 * RiskBucketChart - Customer Risk Distribution (High/Medium/Low)
 *
 * Displays risk bucket aggregation at product item level
 * Uses POST /risk-analysis/risk-bucket
 *
 * Shows:
 * - High Risk (Red)
 * - Medium Risk (Amber)
 * - Low Risk (Green)
 */

interface RiskBucketChartProps {
  itemProductName: string | null | undefined;
  height?: number | string;
}

const RiskBucketChart: React.FC<RiskBucketChartProps> = ({
  itemProductName,
  height = 250
}) => {
  const { data, isLoading, error, totalCustomers } = useRiskBucketDistribution(itemProductName);

  if (isLoading) {
    return <ChartLoader />;
  }

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-sm text-red-500 font-semibold">Error loading risk data</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-sm text-slate-400 font-semibold">No risk data available</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      {/* Total indicator */}
      <div className="px-2 pb-3 flex items-center justify-end gap-2">
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg">
          <span className="text-sm font-black text-slate-700">
            Total: {totalCustomers.toLocaleString()} customers
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="relative flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
              vertical={false}
              strokeWidth={1}
            />

            <XAxis
              dataKey="category"
              axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
              dy={10}
            />

            <YAxis
              axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 14, fontWeight: 600 }}
              label={{
                value: 'Customers',
                angle: -90,
                position: 'insideLeft',
                style: { fontSize: 12, fontWeight: 700, fill: '#475569' }
              }}
              width={70}
            />

            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                padding: '10px 14px',
                fontSize: '14px'
              }}
              formatter={(value: any, name: string, props: any) => [
                <div key="tooltip" className="flex flex-col gap-1">
                  <span className="font-bold text-slate-900 text-sm">
                    {Number(value).toLocaleString()} customers
                  </span>
                  <span className="text-slate-500 text-xs">
                    {props.payload.percentage.toFixed(1)}% of total
                  </span>
                </div>,
                ''
              ]}
              labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '14px' }}
            />

            <Bar dataKey="customerCount" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-2 px-2">
        {data.map((bucket, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded"
              style={{ backgroundColor: bucket.color }}
            />
            <span className="text-xs font-semibold text-slate-700">
              {bucket.category}: {bucket.customerCount.toLocaleString()} ({bucket.percentage.toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RiskBucketChart;
