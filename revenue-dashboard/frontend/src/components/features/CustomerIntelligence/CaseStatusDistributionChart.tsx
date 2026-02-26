import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CustomerCaseRow } from '@/services/customer';

interface CaseStatusDistributionChartProps {
  data: CustomerCaseRow[];
}

const CHART_COLORS = {
  colors: ['#03045e', '#0096c7', '#00d9ff', '#00b4d8', '#0077b6', '#03045e'],
};

export const CaseStatusDistributionChart: React.FC<CaseStatusDistributionChartProps> = ({ data }) => {
  // Compute statusMap ONCE at component level, outside of JSX props
  const chartData = useMemo(() => {
    const statusMap: { [key: string]: number } = {};

    // Group case counts by Status field
    data.forEach(item => {
      const status = item.Status || 'Unknown';
      statusMap[status] = (statusMap[status] || 0) + (item.case_count || 0);
    });

    // Transform to chart format
    return Object.entries(statusMap).map(([status, count]) => ({
      name: status,
      value: count,
    }));
  }, [data]);

  // Compute colors array from the same grouping (for Cell colors)
  const colorArray = useMemo(() => {
    return chartData.map((_, index) => CHART_COLORS.colors[index % CHART_COLORS.colors.length]);
  }, [chartData]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="45%"
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={2}
          minAngle={3}
          stroke="#fff"
          strokeWidth={1.5}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colorArray[index]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            borderRadius: '10px',
            border: 'none',
            boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)',
          }}
        />
        <Legend verticalAlign="bottom" height={36} />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CaseStatusDistributionChart;
