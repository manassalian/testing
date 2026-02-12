import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useChurnTimeline } from '@/hooks/useChurnTimeline';

interface MonthlyChurnRateProps {
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemProductName?: string | null;
  height?: string | number;
}

const MonthlyChurnRate: React.FC<MonthlyChurnRateProps> = ({
  buId,
  productId,
  subProductId,
  itemProductName,
  height = 300
}) => {
  const { data } = useChurnTimeline({ buId, productId, subProductId, itemProductName });

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <p>No churn data available</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 14, fill: '#64748b', fontWeight: 600 }}
          tickLine={false}
          axisLine={{ stroke: '#e2e8f0', strokeWidth: 2 }}
        />
        <YAxis
          tick={{ fontSize: 14, fill: '#64748b', fontWeight: 600 }}
          tickLine={false}
          axisLine={{ stroke: '#e2e8f0', strokeWidth: 2 }}
          tickFormatter={(value) => `${value}%`}
          width={60}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: 'none',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            fontSize: '14px',
            padding: '12px 16px'
          }}
          formatter={(value: number) => [`${value}%`, 'Churn Rate']}
          cursor={{ stroke: '#e11d48', strokeWidth: 2, strokeDasharray: '5 5' }}
        />
        <Line
          type="monotone"
          dataKey="churnRate"
          stroke="#e11d48"
          strokeWidth={3.5}
          dot={{ fill: '#e11d48', r: 5 }}
          activeDot={{ r: 7, fill: '#be123c' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default MonthlyChurnRate;
