/**
 * Selected Business Unit Store
 *
 * Global state management for the currently selected business unit in drill-down navigation
 * Used to filter all drill-down data (revenue, support cases, churn) by selected BU
 */

import { create } from 'zustand';

interface SelectedBuStore {
  // State
  selectedBuId: string | null;
  selectedBuName: string | null;

  // Actions
  setSelectedBu: (buId: string, buName: string) => void;
  clearSelectedBu: () => void;
}

export const useSelectedBuStore = create<SelectedBuStore>((set) => ({
  // Initial state - no BU selected
  selectedBuId: null,
  selectedBuName: null,

  // Set the selected BU
  setSelectedBu: (buId: string, buName: string) => {
    console.log('[selectedBuStore] 🔵 Setting selected BU:', { buId, buName });
    console.trace('[selectedBuStore] Stack trace:'); // Shows where this was called from
    set({ selectedBuId: buId, selectedBuName: buName });
  },

  // Clear selected BU (return to BU selection view)
  clearSelectedBu: () => {
    console.log('[selectedBuStore] Clearing selected BU');
    set({ selectedBuId: null, selectedBuName: null });
  }
}));
