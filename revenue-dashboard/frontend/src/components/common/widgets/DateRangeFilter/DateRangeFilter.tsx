/**
 * DateRangeFilter Component
 *
 * Allows users to select a month range to filter all dashboard data
 * Uses the dates dimension endpoint to populate available months
 */

import React, { useEffect } from 'react';
import { useAuthenticatedQuery } from '@/hooks/useAuthenticatedQuery';
import { fetchDateDimensions } from '@/services/api/backendApi';
import { useDateRangeStore } from '@/store/dateRangeStore';
import Selector from '@/components/common/widgets/Selector/Selector';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Format YYYYMM to readable month string
 */
function formatMonth(monthKey: number): string {
  const monthStr = monthKey.toString();
  const year = monthStr.substring(0, 4);
  const month = monthStr.substring(4, 6);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIndex = parseInt(month) - 1;

  return `${monthNames[monthIndex]} ${year}`;
}

const DateRangeFilter: React.FC = () => {
  // ✅ Get authentication state
  const { isAuthenticated, localToken, loading: authLoading } = useAuth();

  // ✅ FIX: Use proper Zustand selectors for reactivity
  const dateRange = useDateRangeStore(state => state.dateRange);
  const setStartMonth = useDateRangeStore(state => state.setStartMonth);
  const setEndMonth = useDateRangeStore(state => state.setEndMonth);
  const setDateRange = useDateRangeStore(state => state.setDateRange);

  // ✅ FIX: Use useAuthenticatedQuery to ensure token is available
  const { data: dates, isLoading } = useAuthenticatedQuery({
    queryKey: ['date-dimensions'],
    queryFn: fetchDateDimensions,
    staleTime: 30 * 60 * 1000,  // Cache for 30 minutes
  });

  // Convert dates to selector options
  const monthOptions = dates
    ?.map(date => ({
      id: date.date_key.toString(),
      name: formatMonth(date.date_key)
    }))
    .sort((a, b) => parseInt(b.id) - parseInt(a.id)) || [];  // Most recent first

  // Set default date range to last 6 months on first load
  // FIX: Always reinitialize if date range is invalid or empty, not just on first load
  useEffect(() => {
    console.log('[DateRangeFilter] useEffect triggered:', {
      hasDates: !!dates,
      datesLength: dates?.length,
      startMonth: dateRange.startMonth,
      endMonth: dateRange.endMonth
    });

    // FIX: Reinitialize if dates are available AND date range is invalid/empty
    if (dates && dates.length > 0 && (!dateRange.startMonth || !dateRange.endMonth)) {
      const sortedDates = [...dates].sort((a, b) => b.date_key - a.date_key);

      // Default: Last 6 months
      const endMonth = sortedDates[0]?.date_key;  // Most recent
      const startMonth = sortedDates[Math.min(5, sortedDates.length - 1)]?.date_key;  // 6 months ago

      console.log('[DateRangeFilter] Setting default date range:', { startMonth, endMonth });

      if (startMonth && endMonth) {
        setDateRange({ startMonth, endMonth });
        console.log('[DateRangeFilter] ✅ Date range set! APIs should trigger now.');
      }
    }
  }, [dates, dateRange.startMonth, dateRange.endMonth, setDateRange]);

  // Show loading while auth is initializing or dates are loading
  if (authLoading || isLoading) {
    return (
      <div className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl">
        <div className="text-sm text-slate-500">
          {authLoading ? 'Authenticating...' : 'Loading date options...'}
        </div>
      </div>
    );
  }

  // Show error if not authenticated
  if (!isAuthenticated || !localToken) {
    return (
      <div className="flex items-center gap-4 p-4 bg-white border border-red-200 rounded-xl">
        <div className="text-sm text-red-500">Please log in to access date filters</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl mb-6">
      <div className="flex-1 min-w-[200px]">
        <Selector
          label="From Month"
          value={dateRange.startMonth?.toString() || null}
          options={monthOptions}
          onChange={(val) => setStartMonth(parseInt(val))}
        />
      </div>

      <div className="flex-1 min-w-[200px]">
        <Selector
          label="To Month"
          value={dateRange.endMonth?.toString() || null}
          options={monthOptions}
          onChange={(val) => setEndMonth(parseInt(val))}
        />
      </div>

      <div className="flex flex-col gap-2">
        <button
          onClick={() => {
            // Reset to last 6 months
            if (dates && dates.length > 0) {
              const sortedDates = [...dates].sort((a, b) => b.date_key - a.date_key);
              const endMonth = sortedDates[0]?.date_key;
              const startMonth = sortedDates[Math.min(5, sortedDates.length - 1)]?.date_key;
              if (startMonth && endMonth) {
                setDateRange({ startMonth, endMonth });
              }
            }
          }}
          className="px-4 py-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 border border-indigo-200 rounded-lg transition-colors whitespace-nowrap"
        >
          Reset to Last 6 Months
        </button>

        <div className="text-xs text-slate-600 text-center">
          {dateRange.startMonth && dateRange.endMonth
            ? `${formatMonth(dateRange.startMonth)} - ${formatMonth(dateRange.endMonth)}`
            : 'Loading...'}
        </div>
      </div>
    </div>
  );
};

export default DateRangeFilter;
