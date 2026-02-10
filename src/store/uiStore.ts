// src/store/uiStore.ts (แนะนำให้แยกไฟล์ หรือรวมใน authStore ก็ได้)
import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: false, // Default ปิดบน Mobile, เปิดบน Desktop จะใช้ CSS คุม
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  closeSidebar: () => set({ isSidebarOpen: false }),
}));