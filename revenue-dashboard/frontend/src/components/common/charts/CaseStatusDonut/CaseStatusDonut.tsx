import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useCaseStatusBreakdown } from '@/hooks';

import { ChartLoader } from '@/components/common';

interface CaseStatusDonutProps {
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}

// Status colors using the new brand palette gradient
const STATUS_COLORS: Record<string, string> = {
  'Open': '#03045e',        // brand-900 (High importance)
  'Escalated': '#023e8a',   // brand-800
  'In Progress': '#0077b6', // brand-700
  'Pending': '#0096c7',     // brand-600
  'On Hold': '#00b4d8',     // brand-500
  'Resolved': '#48cae4',    // brand-400
  'Closed': '#90e0ef',      // brand-300
};

const getStatusColor = (status: string): string => {
  return STATUS_COLORS[status] || '#ade8f4'; // brand-200 fallback
};

const CaseStatusDonut: React.FC<CaseStatusDonutProps> = ({
  buName,
  productName,
  subProductName,
  itemProductName
}) => {
  const { data, isLoading, error } = useCaseStatusBreakdown({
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

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-sm text-slate-500">No data available</div>
      </div>
    );
  }

  // Transform data for pie chart
  const chartData = data.map(item => ({
    name: item.status,
    value: item.tickets,  // Use 'tickets' from hook
    color: getStatusColor(item.status)
  }));

  return (
    <div className="flex flex-col h-full justify-center items-center">
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={75}
            paddingAngle={4}
            stroke="#fff"
            strokeWidth={2}
          >
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: '10px',
              border: 'none',
              boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-4 mt-2 justify-center">
        {chartData.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs font-semibold text-slate-700">
              {item.name} ({item.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseStatusDonut;
