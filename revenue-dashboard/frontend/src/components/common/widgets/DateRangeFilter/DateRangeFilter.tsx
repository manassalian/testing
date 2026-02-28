/**
 * DateRangeFilter Component
 *
 * Allows users to select a month range to filter all dashboard data
 * Uses the dates dimension endpoint to populate available months
 *
 * Features:
 * - Temporary date selection (doesn't trigger APIs immediately)
 * - Apply button to commit changes and trigger API refetch
 * - Cancel button to revert to current applied dates
 */

import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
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
  // Get authentication state
  const { isAuthenticated, localToken, loading: authLoading } = useAuth();

  // ✅ Get applied date range from store (currently active)
  const appliedDateRange = useDateRangeStore(state => state.dateRange);
  const setDateRange = useDateRangeStore(state => state.setDateRange);

  // Local state for temporary date selection (not applied yet)
  const [tempStartMonth, setTempStartMonth] = useState<number | null>(null);
  const [tempEndMonth, setTempEndMonth] = useState<number | null>(null);

  // Sync temp state with applied state when applied dates change
  useEffect(() => {
    setTempStartMonth(appliedDateRange.startMonth);
    setTempEndMonth(appliedDateRange.endMonth);
  }, [appliedDateRange.startMonth, appliedDateRange.endMonth]);

  // Check if dates have changed (pending apply)
  const hasPendingChanges =
    tempStartMonth !== appliedDateRange.startMonth ||
    tempEndMonth !== appliedDateRange.endMonth;

  // Apply button handler - commits temp dates to store
  const handleApply = () => {
    if (tempStartMonth && tempEndMonth) {
      setDateRange({ startMonth: tempStartMonth, endMonth: tempEndMonth });
      console.log('[DateRangeFilter] ✅ Applied new date range:', { tempStartMonth, tempEndMonth });
    }
  };

  // Cancel button handler - reverts to applied dates
  const handleCancel = () => {
    setTempStartMonth(appliedDateRange.startMonth);
    setTempEndMonth(appliedDateRange.endMonth);
    console.log('[DateRangeFilter] ❌ Cancelled changes, reverted to applied dates');
  };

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
  useEffect(() => {
    console.log('[DateRangeFilter] useEffect triggered:', {
      hasDates: !!dates,
      datesLength: dates?.length,
      startMonth: appliedDateRange.startMonth,
      endMonth: appliedDateRange.endMonth
    });

    // Initialize if dates are available AND date range is invalid/empty
    if (dates && dates.length > 0 && (!appliedDateRange.startMonth || !appliedDateRange.endMonth)) {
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
  }, [dates, appliedDateRange.startMonth, appliedDateRange.endMonth, setDateRange]);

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
    <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 p-4 bg-white border border-brand-100/60 rounded-xl mb-6 shadow-sm">
      {/* Date Selectors */}
      <div className="flex-1 min-w-[200px]">
        <Selector
          label="From Month"
          value={tempStartMonth?.toString() || null}
          options={monthOptions}
          onChange={(val) => setTempStartMonth(parseInt(val))}
          disableTooltip={true}
        />
      </div>

      <div className="flex-1 min-w-[200px]">
        <Selector
          label="To Month"
          value={tempEndMonth?.toString() || null}
          options={monthOptions}
          onChange={(val) => setTempEndMonth(parseInt(val))}
          disableTooltip={true}
        />
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 ml-auto">
        {/* Current Applied Range Display */}
        <div className="flex flex-col items-start sm:items-end gap-1.5">
          {hasPendingChanges && (
            <span className="w-full text-center py-1 bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-widest rounded-md border border-amber-200 leading-none">
              Pending
            </span>
          )}
          <div className="text-sm font-semibold text-slate-700 whitespace-nowrap leading-none">
            {tempStartMonth && tempEndMonth
              ? `${formatMonth(tempStartMonth)} - ${formatMonth(tempEndMonth)}`
              : 'Loading...'}
          </div>
        </div>

        {/* Action Buttons */}
        {hasPendingChanges ? (
          <div className="flex gap-2">
            <button
              onClick={handleApply}
              disabled={!tempStartMonth || !tempEndMonth}
              className="flex items-center gap-2 px-4 h-14 text-sm font-bold uppercase tracking-tight text-white bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl transition-all whitespace-nowrap shadow-sm hover:shadow-md"
              title="Apply date range and refresh data"
            >
              <Check size={18} />
              Apply
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 h-14 text-sm font-bold uppercase tracking-tight text-brand-600 hover:text-brand-700 hover:bg-brand-50 border-2 border-brand-200 rounded-xl transition-all whitespace-nowrap"
              title="Cancel changes"
            >
              <X size={18} />
              Cancel
            </button>
          </div>
        ) : (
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
            className="px-5 h-14 text-sm font-bold uppercase tracking-tight text-brand-600 hover:text-brand-700 bg-white border-2 border-brand-200 hover:bg-brand-50 rounded-xl transition-all whitespace-nowrap shadow-sm hover:shadow-md"
          >
            Reset to Last 6 Months
          </button>
        )}
      </div>
    </div>
  );
};

export default DateRangeFilter;
