
import {
  Menu,
  X,
  ChevronDown,
  UserRound,
  LogOut
} from "lucide-react";

import { useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

type NavbarProps = {
  menuOpen: boolean;
  onMenuToggle: () => void;
};

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/influencers": "Influencers",
  "/referral-links": "Referral Links",
  "/referral-tracking": "Referral Tracking",
  "/referrals": "Referred Vendors",
  "/vendor-income": "Vendor Income",
  "/commission-rules": "Commission Rules",
  "/commissions": "Commissions",
  "/payouts": "Payouts",
  "/reports": "Reports",
  "/users": "User Management",
  "/profile": "My Profile",
  "/settings": "Settings"
};

export default function Navbar({
  menuOpen,
  onMenuToggle
}: NavbarProps) {

  const { user, logout } = useAuth();
  const location = useLocation();

  const pageTitle =
    pageTitles[location.pathname] || "HarEvent Internal";

  return (
    <header className="flex min-h-[76px]
      items-center justify-between gap-3
      border-b border-[#808F85]/30
      bg-white px-4 py-4 md:px-8">

      {/* Page title */}
      <div className="flex items-center gap-3">

        <button
          type="button"
          onClick={onMenuToggle}
          aria-label={
            menuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-sidebar"
          className="rounded-lg p-2
            text-[#31081F]
            hover:bg-[#DCE0D9] md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div>
          <h2 className="text-lg font-semibold
            text-[#31081F] md:text-xl">
            {pageTitle}
          </h2>

          <p className="text-xs text-[#595959]">
            HarEvent Internal
          </p>
        </div>

      </div>

      {/* Employee profile */}
      <details className="relative">

        <summary className="flex cursor-pointer
          list-none items-center gap-3
          rounded-lg p-2
          hover:bg-[#DCE0D9]">

          <div className="flex h-10 w-10
            shrink-0 items-center justify-center
            rounded-full bg-[#DCE0D9]
            font-semibold text-[#31081F]">

            {user?.name.charAt(0) || "U"}

          </div>

          <div className="hidden text-left sm:block">

            <p className="text-sm font-semibold
              text-[#31081F]">
              {user?.name}
            </p>

            <p className="text-xs text-[#595959]">
              {user?.role}
            </p>

          </div>

          <ChevronDown
            size={17}
            className="text-[#595959]"
          />

        </summary>

        {/* Profile dropdown */}
        <div className="absolute right-0 top-full
          z-50 mt-2 w-64 rounded-xl
          border border-[#DCE0D9]
          bg-white p-2 shadow-lg">

          <div className="border-b
            border-[#DCE0D9] p-3">

            <p className="font-semibold
              text-[#31081F]">
              {user?.name}
            </p>

            <p className="break-all text-xs
              text-[#595959]">
              {user?.email}
            </p>

            <p className="mt-2 text-xs
              font-medium text-[#6B0F1A]">
              {user?.role}
            </p>

          </div>

          <button
            type="button"
            disabled
            title="Profile page under development"
            className="flex w-full items-center
              gap-3 rounded-lg p-3 text-sm
              text-[#595959]
              disabled:cursor-not-allowed"
          >
            <UserRound size={18} />
            My Profile (Coming soon)
          </button>

          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center
              gap-3 rounded-lg p-3 text-sm
              font-medium text-[#6B0F1A]
              hover:bg-[#DCE0D9]"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </details>

    </header>
  );
}
