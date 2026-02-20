import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useCaseStatusBreakdown } from '@/hooks';

import { ChartLoader } from '@/components/common';

interface CaseStatusDonutProps {
  divisionName?: string | null;
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}

// Status colors using the brand palette gradient
const STATUS_COLORS: Record<string, string> = {
  'Open': '#03045e',        // brand-900
  'Awaiting': '#023e8a',    // brand-800
  'Queued': '#0077b6',      // brand-700
  'Resolved': '#0096c7',    // brand-600
  'Closed': '#00b4d8',      // brand-500
  'Cancelled': '#48cae4',   // brand-400
  'Pending': '#90e0ef',     // brand-300
  'On Hold': '#ade8f4',      // brand-200
  'In Progress': '#caf0f8', // brand-100
};

const getStatusColor = (status: string): string => {
  return STATUS_COLORS[status] || '#e3f2fd'; // brand-50 fallback
};

const CaseStatusDonut: React.FC<CaseStatusDonutProps> = ({
  divisionName,
  buName,
  productName,
  subProductName,
  itemProductName
}) => {
  const { data, isLoading, error } = useCaseStatusBreakdown({
    divisionName,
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

  // Transform data for pie chart and filter out zeros to keep Legend synced with visible slices
  const chartData = data
    .map(item => ({
      name: item.status,
      value: item.tickets,
      color: getStatusColor(item.status)
    }))
    .filter(item => item.value > 0);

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
              {entry.value} ({entry.payload.value})
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2">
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
          <Legend content={<CustomLegend />} verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CaseStatusDonut;
