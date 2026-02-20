/**
 * Selected Division Store
 *
 * Global state management for the currently selected division in drill-down navigation
 * Used to filter all drill-down data (revenue, support cases, churn) by selected division
 */

import { create } from 'zustand';

interface SelectedDivisionStore {
  // State
  selectedDivisionId: string | null;
  selectedDivisionName: string | null;

  // Actions
  setSelectedDivision: (divisionId: string, divisionName: string) => void;
  clearSelectedDivision: () => void;
}

export const useSelectedDivisionStore = create<SelectedDivisionStore>((set) => ({
  // Initial state - no division selected
  selectedDivisionId: null,
  selectedDivisionName: null,

  // Set the selected division
  setSelectedDivision: (divisionId: string, divisionName: string) => {
    console.log('[selectedDivisionStore] 🔵 Setting selected division:', { divisionId, divisionName });
    set({ selectedDivisionId: divisionId, selectedDivisionName: divisionName });
  },

  // Clear selected division (return to division selection view)
  clearSelectedDivision: () => {
    console.log('[selectedDivisionStore] Clearing selected division');
    set({ selectedDivisionId: null, selectedDivisionName: null });
  }
}));
