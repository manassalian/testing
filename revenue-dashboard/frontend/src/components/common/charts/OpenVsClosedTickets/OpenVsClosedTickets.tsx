
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMonthlyTicketVolume } from '@/hooks/useMonthlyTicketVolume';

interface OpenVsClosedTicketsProps {
  buId?: string | null;
  productId?: string | null;
  subProductId?: string | null;
  itemProductName?: string | null;
  height?: string | number;
}

// Color mapping for different statuses
const STATUS_COLORS: Record<string, string> = {
  closed: '#10b981',     // Green
  resolved: '#059669',   // Dark green
  open: '#f59e0b',       // Orange
  queued: '#eab308',     // Yellow
  awaiting: '#f97316',   // Orange-red
  cancelled: '#ef4444',  // Red
  'in progress': '#3b82f6',  // Blue
  pending: '#8b5cf6',    // Purple
};

// Custom tooltip that only shows non-zero statuses
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;

  // Filter out statuses with 0 values
  const nonZeroItems = payload.filter((item: any) => item.value > 0);

  if (nonZeroItems.length === 0) return null;

  return (
    <div className="bg-white/98 backdrop-blur-sm border border-slate-200 rounded-xl shadow-xl p-3">
      <p className="font-bold text-sm text-slate-900 mb-2">{label}</p>
      <div className="space-y-1">
        {nonZeroItems.map((item: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-700 font-medium">{item.name}</span>
            </div>
            <span className="font-bold text-slate-900 tabular-nums">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const OpenVsClosedTickets: React.FC<OpenVsClosedTicketsProps> = ({
  buId,
  productId,
  subProductId,
  itemProductName,
  height = 300
}) => {
  const { data, isLoading } = useMonthlyTicketVolume({
    buId,
    productName: productId,
    subProductName: subProductId,
    itemProductName
  });

  // Extract only statuses that have non-zero values
  const statuses = useMemo(() => {
    if (!data || data.length === 0) return [];

    const statusSet = new Set<string>();
    data.forEach(item => {
      Object.keys(item).forEach(key => {
        if (!['month', 'monthKey', 'tickets'].includes(key) && typeof item[key] === 'number') {
          // Only include status if it has at least one non-zero value
          if ((item[key] as number) > 0) {
            statusSet.add(key);
          }
        }
      });
    });

    return Array.from(statusSet).sort();
  }, [data]);

  // Transform data for chart display
  const chartData = useMemo(() => {
    if (!data || data.length === 0) return [];

    return data.map(item => ({
      month: item.month.split(' ')[0],  // Extract "Jan" from "Jan 2026"
      ...statuses.reduce((acc, status) => ({
        ...acc,
        [status]: (item[status] as number) || 0
      }), {})
    }));
  }, [data, statuses]);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <p>Loading ticket data...</p>
      </div>
    );
  }

  if (!chartData || chartData.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <p>No ticket data available</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={chartData}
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
          content={<CustomTooltip />}
          cursor={{ fill: 'rgba(203, 213, 225, 0.3)' }}
        />
        <Legend
          wrapperStyle={{ fontSize: '14px', paddingTop: '15px', fontWeight: 600 }}
          iconType="circle"
          iconSize={10}
        />
        {statuses.map(status => (
          <Bar
            key={status}
            dataKey={status}
            name={status.charAt(0).toUpperCase() + status.slice(1)}
            fill={STATUS_COLORS[status.toLowerCase()] || '#94a3b8'}
            radius={[6, 6, 0, 0]}
            maxBarSize={40}
            stackId="a"
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
};

export default OpenVsClosedTickets;
