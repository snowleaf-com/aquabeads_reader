import { create } from 'zustand';
import { Bead, GridState } from '../types';
import { DEFAULT_COLOR_ID } from '../constants/colors';

interface BeadStore extends GridState {
  // Actions
  setBead: (hexId: string, bead: Bead) => void;
  removeBead: (hexId: string) => void;
  clearAll: () => void;
  setSelectedColor: (colorId: string) => void;
  setGridSize: (size: number) => void;
}

export const useBeadStore = create<BeadStore>((set) => ({
  beads: new Map(),
  selectedColorId: DEFAULT_COLOR_ID,
  gridSize: 10,

  setBead: (hexId, bead) =>
    set((state) => {
      const newBeads = new Map(state.beads);
      newBeads.set(hexId, bead);
      return { beads: newBeads };
    }),

  removeBead: (hexId) =>
    set((state) => {
      const newBeads = new Map(state.beads);
      newBeads.delete(hexId);
      return { beads: newBeads };
    }),

  clearAll: () =>
    set({
      beads: new Map(),
    }),

  setSelectedColor: (colorId) =>
    set({
      selectedColorId: colorId,
    }),

  setGridSize: (size) =>
    set({
      gridSize: size,
    }),
}));


