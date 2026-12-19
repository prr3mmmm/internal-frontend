
import { Menu, X } from "lucide-react";
import { useState,Suspense } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
  <div className="min-h-screen bg-[#DCE0D9] lg:flex">

    <div className="flex items-center justify-between bg-[#31081F] p-4 text-white lg:hidden">
      <h1 className="font-semibold">
        HarEvent Internal
      </h1>

      <button
        aria-label="Toggle menu"
        aria-expanded={sidebarOpen}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </div>

    <div
      className={`${
        sidebarOpen ? "block" : "hidden"
      } lg:block lg:w-64 lg:shrink-0`}
    >
      <Sidebar />
    </div>

    <div className="min-w-0 flex-1">
      <Navbar
  menuOpen={sidebarOpen}
  onMenuToggle={() => setSidebarOpen((prev) => !prev)}
/>

      <main className="min-w-0 p-3 sm:p-5 lg:p-6">
        <Suspense fallback={<div>Loading page...</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>

  </div>
);
}
