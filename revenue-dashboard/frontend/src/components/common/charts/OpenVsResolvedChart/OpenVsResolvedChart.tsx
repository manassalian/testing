import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { useOpenVsResolvedCases } from '@/hooks';

import { ChartLoader } from '@/components/common';

interface OpenVsResolvedChartProps {
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}

const OpenVsResolvedChart: React.FC<OpenVsResolvedChartProps> = ({
  buName,
  productName,
  subProductName,
  itemProductName
}) => {
  const { open, resolved, isLoading, error } = useOpenVsResolvedCases({
    buName,
    productName,
    subProductName,
    itemProductName
  });

  if (isLoading) {
    return <ChartLoader />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-sm text-red-500">Error loading data</div>
      </div>
    );
  }

  const chartData = [
    { status: 'Open', count: open, fill: '#03045e' },
    { status: 'Resolved', count: resolved, fill: '#00b4d8' }
  ];

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData}>
        <defs>
          <linearGradient id="openGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#03045e" />
            <stop offset="100%" stopColor="#023e8a" />
          </linearGradient>
          <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#48cae4" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis
          dataKey="status"
          tick={{ fontSize: 11, fontWeight: 600, fill: '#475569' }}
          stroke="#cbd5e1"
        />
        <YAxis
          tick={{ fontSize: 11, fontWeight: 600, fill: '#64748b' }}
          stroke="#cbd5e1"
          label={{
            value: 'Cases',
            angle: -90,
            position: 'insideLeft',
            style: { fontSize: 10, fontWeight: 700, fill: '#475569' }
          }}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '10px',
            border: 'none',
            boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)'
          }}
        />
        <Bar
          dataKey="count"
          radius={[8, 8, 0, 0]}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.status === 'Open' ? 'url(#openGrad)' : 'url(#resolvedGrad)'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default OpenVsResolvedChart;
