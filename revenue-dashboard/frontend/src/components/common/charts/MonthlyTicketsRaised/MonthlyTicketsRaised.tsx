import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTicketTrends } from '@/hooks/useTicketTrends';
import { ChartLoader } from '@/components/common';

interface MonthlyTicketsRaisedProps {
  divisionName?: string | null;
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemProductName?: string | null;
  height?: string | number;
}

const MonthlyTicketsRaised: React.FC<MonthlyTicketsRaisedProps> = ({
  divisionName,
  buId,
  productId,
  subProductId,
  itemProductName,
  height = 300
}) => {
  const { data, isLoading } = useTicketTrends({ divisionName, buId, productId, subProductId, itemProductName });

  if (isLoading) {
    return <ChartLoader />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <p>No ticket data available</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
      >
        <defs>
          <linearGradient id="ticketsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0077b6" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#0077b6" stopOpacity={0.3} />
          </linearGradient>
        </defs>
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
          formatter={(value: number | undefined) => [value || 0, 'Tickets Raised']}
          cursor={{ fill: 'rgba(0, 119, 182, 0.1)' }}
        />
        <Bar
          dataKey="tickets"
          fill="url(#ticketsGradient)"
          radius={[8, 8, 0, 0]}
          maxBarSize={55}
        />
      </BarChart>
    </ResponsiveContainer>
    </div>
  );
};

export default MonthlyTicketsRaised;
