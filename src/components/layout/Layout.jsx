
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import ThemeController from "./ThemeController";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((previous) => !previous);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      <ThemeController />

      <div className="flex min-h-screen flex-col bg-[#F7F4ED] text-[#26382E] transition-colors duration-300 dark:bg-[#17211D] dark:text-[#F1E9DA]">
        <Header
          sidebarOpen={sidebarOpen}
          onToggleSidebar={toggleSidebar}
        />

        <div className="relative flex flex-1">
          <Sidebar
            isOpen={sidebarOpen}
            onClose={closeSidebar}
          />

          <main className="min-h-[calc(100vh-4rem)] min-w-0 flex-1 bg-[#F7F4ED] text-[#26382E] transition-colors duration-300 dark:bg-[#17211D] dark:text-[#F1E9DA]">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
