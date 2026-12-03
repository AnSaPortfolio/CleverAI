import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { SidebarOpen } from "lucide-react";
import { Sidebar } from "../Sidebar/Sidebar";
import s from "./ChatLayout.module.css";
import { useSidebarStore } from "../../zustand/sidebar";

export function ChatLayout() {
  const setIsSidebarOpen = useSidebarStore((state) => state.setIsSidebarOpen);
  const isSidebarOpen = useSidebarStore((state) => state.isSidebarOpen);

   useEffect(() => {
    if (typeof window === 'undefined') return;

    function handleResize() {
      setIsSidebarOpen(window.innerWidth > 767);
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsSidebarOpen]);

    return (
    <div className={s.layout}>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className={s.main}>
        {!isSidebarOpen && (
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-controls="sidebar"
            className={s.sidebarIcon}
          >
            <SidebarOpen color="black" />
          </button>
        )}

        <Outlet />
      </main>
    </div>
  );

}