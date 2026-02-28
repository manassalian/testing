import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useChurnData } from '@/hooks/useChurnData';
import { ChartLoader } from '@/components/common';

/**
 * ChurnDistribution - Pie chart showing distribution of churned vs active customers
 *
 * Displays:
 * - Churned customers (red)
 * - Active customers (green)
 * - Unknown status (gray)
 *
 * Data source: POST /analytics/churn?level=overall or level=business_unit
 * Supports both overall and BU-level filtering
 *
 * ✅ OPTIMIZED: Uses unified useChurnData hook (shared with KPI)
 */

interface ChurnDistributionProps {
  divisionName?: string | null;    // Optional Division Name for division-level filtering
  buId?: string | null;            // Optional BU ID for BU-level filtering
  productName?: string | null;     // Optional Product Name for product-level filtering
  subProductName?: string | null;  // Optional Sub-Product Name
  productItemName?: string | null; // Optional Product Item Name
}

const ChurnDistribution: React.FC<ChurnDistributionProps> = ({ divisionName, buId, productName, subProductName, productItemName }) => {
  // ✅ OPTIMIZED: Single API call shared with churn rate KPI
  const { distributionData, totalCustomers, isLoading, error } = useChurnData({ divisionName, buId, productName, subProductName, productItemName });

  // Filter out status with 0 customers to keep Legend synced with Pie
  const data = (distributionData || []).filter(item => item.customers > 0);

  if (isLoading) {
    return <ChartLoader />;
  }

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center text-rose-500">
        <p>Error loading churn distribution</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-slate-400">
        <p>No churn distribution data available</p>
      </div>
    );
  }

  // Custom tooltip content
  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;

    const item = payload[0].payload;
    return (
      <div
        className="bg-white/98 backdrop-blur-lg border border-slate-300 rounded-xl shadow-2xl p-3"
        style={{ borderLeftColor: item.color, borderLeftWidth: '4px' }}
      >
        <div className="font-bold text-sm text-slate-900 mb-1">
          {item.status}
        </div>
        <div className="text-xs text-slate-600 space-y-1">
          <div>Customers: <span className="font-bold text-slate-900">{item.customers.toLocaleString()}</span></div>
          <div>Percentage: <span className="font-bold" style={{ color: item.color }}>{Number(item.percentage).toFixed(1)}%</span></div>
        </div>
      </div>
    );
  };

  // Custom legend content
  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        {payload.map((entry: any, index: number) => (
          <div key={`legend-${index}`} className="flex items-center gap-1.5">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: entry.payload.color }}
            />
            <span className="text-xs font-semibold text-slate-700">
              {entry.value} ({entry.payload.customers.toLocaleString()})
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-2">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="customers"
            nameKey="status"
            cx="50%"
            cy="45%"
            innerRadius="55%"
            outerRadius="80%"
            paddingAngle={4}
            stroke="#fff"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChurnDistribution;
