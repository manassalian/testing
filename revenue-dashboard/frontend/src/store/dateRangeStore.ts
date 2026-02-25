/**
 * Date Range Filter Store
 *
 * Global state management for date range filter across all dashboards
 * Used to filter revenue, support case, and churn data
 */

import { create } from 'zustand';

export interface DateRange {
  startMonth: number | null;  // YYYYMM format (e.g., 202401)
  endMonth: number | null;    // YYYYMM format (e.g., 202412)
}

interface DateRangeStore {
  // State
  dateRange: DateRange;

  // Actions
  setDateRange: (range: DateRange) => void;
  setStartMonth: (month: number) => void;
  setEndMonth: (month: number) => void;
  clearDateRange: () => void;

  // Helpers
  getMonthArray: () => number[];  // Returns array of months between start and end
}

/**
 * Generate array of months between start and end (inclusive)
 */
function generateMonthArray(start: number, end: number): number[] {
  const months: number[] = [];
  let current = start;

  while (current <= end) {
    months.push(current);

    // Increment month
    const year = Math.floor(current / 100);
    const month = current % 100;

    if (month === 12) {
      current = (year + 1) * 100 + 1;  // Next year, January
    } else {
      current = year * 100 + (month + 1);  // Same year, next month
    }
  }

  return months;
}

export const useDateRangeStore = create<DateRangeStore>((set, get) => ({
  // Initial state - default to last 12 months
  dateRange: {
    startMonth: null,  // Will be set by component
    endMonth: null
  },

  setDateRange: (range: DateRange) =>
    set({ dateRange: range }),

  setStartMonth: (month: number) =>
    set((state) => ({
      dateRange: { ...state.dateRange, startMonth: month }
    })),

  setEndMonth: (month: number) =>
    set((state) => ({
      dateRange: { ...state.dateRange, endMonth: month }
    })),

  clearDateRange: () =>
    set({ dateRange: { startMonth: null, endMonth: null } }),

  getMonthArray: () => {
    const { startMonth, endMonth } = get().dateRange;

    if (!startMonth || !endMonth) {
      return [];
    }

    return generateMonthArray(startMonth, endMonth);
  }
}));
