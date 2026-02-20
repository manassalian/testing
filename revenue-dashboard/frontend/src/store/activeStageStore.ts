/**
 * Active Stage Store
 *
 * Tracks which dashboard stage is currently active to prevent
 * unnecessary API calls from inactive stages
 */

import { create } from 'zustand';

type StageLevel = 'overall' | 'division' | 'bu' | 'product' | 'sub_product' | 'product_item';

interface ActiveStageState {
  activeStage: StageLevel | null;
  setActiveStage: (stage: StageLevel | null) => void;
}

export const useActiveStageStore = create<ActiveStageState>((set) => ({
  activeStage: null,
  setActiveStage: (stage) => {
    console.log('[ActiveStageStore] Setting active stage:', stage);
    set({ activeStage: stage });
  },
}));
