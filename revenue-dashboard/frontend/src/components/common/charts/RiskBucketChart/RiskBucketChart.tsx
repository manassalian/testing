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
    <div className="relative w-full h-full flex flex-col">
      {/* Total indicator */}
      <div className="px-2 pb-3 flex items-center justify-end gap-2">
        <div className="flex items-center gap-2 bg-brand-50/50 px-3 py-1.5 rounded-lg border border-brand-100">
          <span className="text-sm font-black text-brand-900">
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
              stroke="#f8fafc"
              vertical={false}
              strokeWidth={1}
            />

            <XAxis
              dataKey="category"
              axisLine={{ stroke: '#ade8f4', strokeWidth: 2 }}
              tickLine={false}
              tick={{ fill: '#03045e', fontSize: 13, fontWeight: 800 }}
              dy={10}
            />

            <YAxis
              axisLine={{ stroke: '#ade8f4', strokeWidth: 2 }}
              tickLine={false}
              tick={{ fill: '#03045e', fontSize: 12, fontWeight: 700 }}
              label={{
                value: 'Customers',
                angle: -90,
                position: 'insideLeft',
                style: { fontSize: 11, fontWeight: 800, fill: '#0077b6' }
              }}
              width={70}
            />

            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '2px solid #ade8f4',
                boxShadow: '0 8px 16px -4px rgb(3 4 94 / 0.1)',
                padding: '10px 14px',
                fontSize: '14px'
              }}
              formatter={(value: any, name?: string, props?: any) => [
                <div key="tooltip" className="flex flex-col gap-1">
                  <span className="font-black text-brand-900 text-sm">
                    {Number(value).toLocaleString()} customers
                  </span>
                  <span className="text-slate-500 text-xs">
                    {props.payload.percentage.toFixed(1)}% of total
                  </span>
                </div>,
                ''
              ]}
              labelStyle={{ fontWeight: 900, color: '#03045e', fontSize: '14px' }}
            />

            <Bar dataKey="customerCount" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Footer */}
      <div className="flex items-center justify-center gap-6 px-4 py-3 border-t border-brand-100 bg-brand-50/10 mt-4">
        <div className="flex items-center gap-4">
          {data.map((bucket, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full shadow-sm"
                style={{ backgroundColor: bucket.color }}
              />
              <span className="text-[10px] font-black text-brand-900 uppercase tracking-widest">
                {bucket.category}: {bucket.customerCount}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 uppercase tracking-widest font-black border-l border-brand-100 pl-6">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span>Live Risk Analysis</span>
        </div>
      </div>
    </div>
  );
};

export default RiskBucketChart;
