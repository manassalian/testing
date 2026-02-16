/**
 * CaseStatusWidget Component
 *
 * Displays case status breakdown with visual representation
 * Uses useCaseStatusBreakdown hook to fetch data from API
 */

import { useCaseStatusBreakdown } from '@/hooks/useCaseStatusBreakdown';

interface CaseStatusWidgetProps {
  buId?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}

export function CaseStatusWidget(props: CaseStatusWidgetProps) {
  const { data, totalTickets, isLoading, error } = useCaseStatusBreakdown(props);

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-sm font-bold text-slate-600 mb-4">Case Status Breakdown</h3>
        <div className="animate-pulse space-y-2">
          <div className="h-4 bg-slate-200 rounded w-3/4"></div>
          <div className="h-4 bg-slate-200 rounded w-1/2"></div>
          <div className="h-4 bg-slate-200 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-sm font-bold text-slate-600 mb-4">Case Status Breakdown</h3>
        <p className="text-red-500 text-sm">Error loading status data</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-sm font-bold text-slate-600 mb-4">Case Status Breakdown</h3>
        <p className="text-slate-500 text-sm">No data available</p>
      </div>
    );
  }

  // Color mapping for different statuses
  const getStatusColor = (status: string): string => {
    const statusLower = status.toLowerCase();
    if (statusLower.includes('closed') || statusLower.includes('resolved')) {
      return 'bg-green-500';
    } else if (statusLower.includes('open') || statusLower.includes('awaiting') || statusLower.includes('queued')) {
      return 'bg-blue-500';
    } else if (statusLower.includes('cancelled')) {
      return 'bg-red-500';
    } else {
      return 'bg-slate-400';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-600">Case Status Breakdown</h3>
        <span className="text-xs text-slate-500">Total: {totalTickets.toLocaleString()}</span>
      </div>

      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.status} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{item.status}</span>
              <div className="flex items-center gap-2">
                <span className="text-slate-900 font-bold">{item.tickets.toLocaleString()}</span>
                <span className="text-slate-500 text-xs">({item.percentage?.toFixed(1)}%)</span>
              </div>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full ${getStatusColor(item.status)} transition-all duration-300`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Summary stats */}
      <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-2 gap-2">
        <div className="text-center">
          <p className="text-xs text-slate-500">Open Cases</p>
          <p className="text-lg font-bold text-blue-600">
            {data
              .filter((item) =>
                ['Open', 'Queued', 'Awaiting'].includes(item.status)
              )
              .reduce((sum, item) => sum + item.tickets, 0)
              .toLocaleString()}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500">Closed Cases</p>
          <p className="text-lg font-bold text-green-600">
            {data
              .filter((item) =>
                ['Closed', 'Resolved'].includes(item.status)
              )
              .reduce((sum, item) => sum + item.tickets, 0)
              .toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
