
import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  searchFilter: string;
  setSearchFilter: (q: string) => void;
}

export const useStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  searchFilter: '',
  setSearchFilter: (q) => set({ searchFilter: q }),
}));
