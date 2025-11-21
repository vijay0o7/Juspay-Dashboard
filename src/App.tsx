import { useState } from "react";
import Sidebar from "./components/Sidebar";
import type { PageKey } from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "orders":
        return <Orders />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 antialiased">
      <Sidebar activePage={activePage} onChangePage={setActivePage} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar activePage={activePage} />
        <main className="flex-1 overflow-y-auto px-4 md:px-6 py-6 bg-neutral-50 dark:bg-neutral-900 custom-scrollbar">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
