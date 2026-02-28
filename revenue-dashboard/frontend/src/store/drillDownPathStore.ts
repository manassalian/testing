/**
 * Drill-Down Path Store
 *
 * Persists the last visited drill-down URL path so that navigating
 * away (e.g. to Customer Intelligence) and returning restores the
 * user's exact drill-down position without re-selecting filters.
 *
 * Uses Zustand persist middleware → saved to localStorage.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DrillDownPathState {
  lastPath: string;
  setLastPath: (path: string) => void;
}

export const useDrillDownPathStore = create<DrillDownPathState>()(
  persist(
    (set) => ({
      lastPath: '/drill-down',
      setLastPath: (path) => set({ lastPath: path }),
    }),
    {
      name: 'drill-down-last-path',
    }
  )
);
