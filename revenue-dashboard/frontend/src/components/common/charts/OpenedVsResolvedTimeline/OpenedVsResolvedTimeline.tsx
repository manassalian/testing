import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useOpenedVsResolvedTimeline } from '@/hooks';
import { ChartLoader } from '@/components/common';

/**
 * OpenedVsResolvedTimeline - Opened vs Resolved Cases by Month Area Chart
 *
 * Displays two area series:
 * - Opened cases (teal/cyan)
 * - Resolved cases (purple/violet)
 *
 * Uses real API data:
 * - POST /support_case/metric-report?level={level}&metric_name=opened_yyyymm
 * - POST /support_case/metric-report?level={level}&metric_name=resolved_yyyymm
 * - Merges both results by month
 */

interface OpenedVsResolvedTimelineProps {
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
  height?: number | string;
}

const OpenedVsResolvedTimeline: React.FC<OpenedVsResolvedTimelineProps> = ({
  buName,
  productName,
  subProductName,
  itemProductName,
  height = 250
}) => {
  const { data, isLoading, error } = useOpenedVsResolvedTimeline({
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
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-sm text-red-500 font-semibold">Error loading timeline data</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-sm text-slate-400 font-semibold">No timeline data available</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      {/* Chart */}
      <div className="relative flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
          >
            <defs>
              {/* Gradient for Opened (Teal/Cyan) */}
              <linearGradient id="openedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
              {/* Gradient for Resolved (Purple/Violet) */}
              <linearGradient id="resolvedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
              vertical={false}
              strokeWidth={1}
            />

            <XAxis
              dataKey="monthLabel"
              axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
              dy={10}
            />

            <YAxis
              axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
              width={50}
            />

            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '2px solid #e2e8f0',
                boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
                padding: '10px 14px',
                fontSize: '13px'
              }}
              labelStyle={{ fontWeight: 'bold', color: '#1e293b', fontSize: '13px', marginBottom: '4px' }}
            />

            <Legend
              wrapperStyle={{ fontSize: '12px', fontWeight: 600 }}
              iconType="circle"
              iconSize={10}
            />

            {/* Resolved Area (bottom layer - purple) */}
            <Area
              type="monotone"
              dataKey="resolved"
              name="Resolved"
              stroke="#8b5cf6"
              strokeWidth={2.5}
              fill="url(#resolvedGradient)"
              dot={{
                fill: '#8b5cf6',
                stroke: '#fff',
                strokeWidth: 2,
                r: 4
              }}
              activeDot={{
                fill: '#7c3aed',
                stroke: '#fff',
                strokeWidth: 2.5,
                r: 6,
                style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }
              }}
            />

            {/* Opened Area (top layer - teal) */}
            <Area
              type="monotone"
              dataKey="opened"
              name="Opened"
              stroke="#14b8a6"
              strokeWidth={2.5}
              fill="url(#openedGradient)"
              dot={{
                fill: '#14b8a6',
                stroke: '#fff',
                strokeWidth: 2,
                r: 4
              }}
              activeDot={{
                fill: '#0d9488',
                stroke: '#fff',
                strokeWidth: 2.5,
                r: 6,
                style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OpenedVsResolvedTimeline;
