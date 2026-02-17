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
  buId?: string | null;            // Optional BU ID for BU-level filtering
  productName?: string | null;     // Optional Product Name for product-level filtering
  subProductName?: string | null;  // Optional Sub-Product Name
  productItemName?: string | null; // Optional Product Item Name
}

const ChurnDistribution: React.FC<ChurnDistributionProps> = ({ buId, productName, subProductName, productItemName }) => {
  // ✅ OPTIMIZED: Single API call shared with churn rate KPI
  const { distributionData: data, totalCustomers, isLoading, error } = useChurnData({ buId, productName, subProductName, productItemName });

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

  return (
    <div className="flex flex-col h-full justify-center items-center">
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            dataKey="customers"
            nameKey="status"
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={4}
            stroke="#fff"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex gap-4 mt-2 flex-wrap justify-center">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs font-semibold text-slate-700">
              {item.status} ({item.customers.toLocaleString()})
            </span>
          </div>
        ))}
      </div>

      {/* Total customers label */}
      <div className="mt-2 text-[10px] text-slate-500 font-medium">
        Total Customers: {totalCustomers.toLocaleString()}
      </div>
    </div>
  );
};

export default ChurnDistribution;
