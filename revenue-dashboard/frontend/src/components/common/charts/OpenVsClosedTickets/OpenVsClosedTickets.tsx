import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useOpenVsClosedTickets } from '@/hooks/useOpenVsClosedTickets';

interface OpenVsClosedTicketsProps {
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemProductName?: string | null;
  height?: string | number;
}

const OpenVsClosedTickets: React.FC<OpenVsClosedTicketsProps> = ({
  buId,
  productId,
  subProductId,
  itemProductName,
  height = 300
}) => {
  const { data } = useOpenVsClosedTickets({ buId, productId, subProductId, itemProductName });

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <p>No ticket data available</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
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
          cursor={{ fill: 'rgba(203, 213, 225, 0.3)' }}
        />
        <Legend
          wrapperStyle={{ fontSize: '14px', paddingTop: '15px', fontWeight: 600 }}
          iconType="circle"
          iconSize={10}
        />
        <Bar
          dataKey="open"
          name="Open Tickets"
          fill="#f59e0b"
          radius={[6, 6, 0, 0]}
          maxBarSize={50}
        />
        <Bar
          dataKey="closed"
          name="Closed Tickets"
          fill="#10b981"
          radius={[6, 6, 0, 0]}
          maxBarSize={50}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default OpenVsClosedTickets;
