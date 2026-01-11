import { create } from 'zustand';
interface AppState {
  hasInteracted: boolean;
  setHasInteracted: (value: boolean) => void;
}
export const useAppStore = create<AppState>((set) => ({
  hasInteracted: false,
  setHasInteracted: (value) => set({ hasInteracted: value }),
}));