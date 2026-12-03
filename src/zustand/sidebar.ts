import { create } from "zustand";

export type SidebarState = {
  isSidebarOpen: boolean;

  setIsSidebarOpen: (isOpen: boolean) => void;
  toggleSidebar: () => void;
};

export const useSidebarStore = create<SidebarState>((set) => ({
  isSidebarOpen:
    typeof window !== "undefined" ? window.innerWidth > 767 : false,

  setIsSidebarOpen: (isOpen) => {
    set({
      isSidebarOpen: isOpen,
    });
  },
  toggleSidebar: () => {
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
  },
}));
