import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMonthlyChurnRate } from '@/hooks/useMonthlyChurnRate';
import { useSelectedBuStore } from '@/store/selectedBuStore';
import { ChartLoader } from '@/components/common';

interface MonthlyChurnRateProps {
  divisionName?: string | null;
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
  height?: string | number;
}

const MonthlyChurnRate: React.FC<MonthlyChurnRateProps> = ({
  divisionName,
  buId,
  productName,
  subProductName,
  itemProductName,
  height = 300
}) => {
  // Convert buId to buName using store (hook expects buName)
  const selectedBuName = useSelectedBuStore(state => state.selectedBuName);
  const buName = buId ? selectedBuName : null;

  const { data, isLoading, error } = useMonthlyChurnRate(buName, productName, subProductName, itemProductName, divisionName);

  if (isLoading) {
    return <ChartLoader />;
  }

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center text-rose-500">
        <p>Error loading churn data</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <p>No churn data available</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis
          dataKey="monthLabel"
          tick={{ fontSize: 14, fill: '#64748b', fontWeight: 600 }}
          tickLine={false}
          axisLine={{ stroke: '#e2e8f0', strokeWidth: 2 }}
          dy={10}
        />
        <YAxis
          tick={{ fontSize: 14, fill: '#64748b', fontWeight: 600 }}
          tickLine={false}
          axisLine={{ stroke: '#e2e8f0', strokeWidth: 2 }}
          tickFormatter={(value) => `${value}%`}
          width={60}
          dx={-10}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: 'none',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            fontSize: '14px',
            padding: '12px 16px'
          }}
          formatter={(value: any) => [`${Number(value).toFixed(2)}%`, 'Churn Rate']}
          labelFormatter={(label) => `Month: ${label}`}
          cursor={{ stroke: '#03045e', strokeWidth: 2, strokeDasharray: '5 5' }}
        />
        <Line
          type="monotone"
          dataKey="churnRatePercent"
          stroke="#03045e"
          strokeWidth={3.5}
          dot={{ fill: '#03045e', r: 5 }}
          activeDot={{ r: 7, fill: '#023e8a' }}
        />
      </LineChart>
    </ResponsiveContainer>
    </div>
  );
};

export default MonthlyChurnRate;
