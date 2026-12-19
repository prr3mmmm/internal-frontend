
import {
  LayoutDashboard,
  Users,
  Link2,
  Activity,
  Store,
  Wallet,
  Percent,
  Banknote,
  CreditCard,
  BarChart3,
  UserCog,
  UserRound,
  Settings,
  LogOut,
  Network
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { canAccess } from "@/constants/permissions";
import type { ModuleName } from "@/constants/permissions";

type MenuItem = {
  name: string;
  path: string;
  icon: LucideIcon;
  module?: ModuleName;
};

type MenuGroup = {
  title: string;
  items: MenuItem[];
};

const menuGroups: MenuGroup[] = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
        module: "dashboard"
      }
    ]
  },
  {
    title: "REFERRAL MANAGEMENT",
    items: [
      {
        name: "Influencers",
        path: "/influencers",
        icon: Users,
        module: "influencers"
      },
      {
        name: "Referral Links",
        path: "/referral-links",
        icon: Link2,
        module: "referralLinks"
      },
      {
        name: "Referral Tracking",
        path: "/referral-tracking",
        icon: Activity,
        module: "referralLinks"
      },
      {
        name: "Referred Vendors",
        path: "/referrals",
        icon: Store,
        module: "referrals"
      }
    ]
  },
  {
    title: "FINANCE",
    items: [
      {
        name: "Vendor Income",
        path: "/vendor-income",
        icon: Wallet,
        module: "vendorIncome"
      },
      {
        name: "Commission Rules",
        path: "/commission-rules",
        icon: Percent,
        module: "commissionRules"
      },
      {
        name: "Commissions",
        path: "/commissions",
        icon: Banknote,
        module: "commissions"
      },
      {
        name: "Payouts",
        path: "/payouts",
        icon: CreditCard,
        module: "payouts"
      }
    ]
  },
  {
    title: "ADMINISTRATION",
    items: [
      {
        name: "Reports",
        path: "/reports",
        icon: BarChart3,
        module: "reports"
      },
      {
        name: "Users",
        path: "/users",
        icon: UserCog,
        module: "users"
      },
      {
        name: "Profile",
        path: "/profile",
        icon: UserRound
      },
      {
        name: "Settings",
        path: "/settings",
        icon: Settings,
        module: "users"
      }
    ]
  }
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <aside className="w-full lg:w-64 lg:sticky lg:top-0 lg:h-screen overflow-y-auto bg-[#31081F] text-white">

      {/* Brand section */}
      <div className="flex items-center gap-3
        border-b border-white/10 px-5 py-6">

        <div className="flex h-11 w-11
          items-center justify-center
          rounded-xl bg-[#6B0F1A]">

          <Network size={24} />

        </div>

        <div>
          <h2 className="text-lg font-semibold">
            HarEvent Internal
          </h2>

          <p className="text-xs text-[#DCE0D9]">
            Management Portal
          </p>
        </div>

      </div>

      {/* Navigation section */}
      <nav
        aria-label="Main navigation"
        className="flex-1 space-y-6 px-4 py-6"
      >

        {menuGroups.map((group) => {
          const visibleItems = group.items.filter(
            (item) =>
              !item.module ||
              canAccess(user.role, item.module)
          );

          if (!visibleItems.length) return null;

          return (
            <div key={group.title}>

              <p className="mb-3 px-3 text-[11px]
                font-semibold tracking-wider
                text-[#DCE0D9]">

                {group.title}

              </p>

              <div className="space-y-1">

                {visibleItems.map((item) => {
                  const Icon = item.icon;

                  if (
  ![
    "/dashboard",
    "/influencers",
    "/referral-links",
    "/referral-tracking",
    "/referrals",
    "/vendor-income",
    "/commission-rules",
    "/commissions",
    "/payouts",
    "/reports",
    "/users",
    "/profile",
    "/settings",
  ].includes(item.path)
) {
                    return (
                      <button
                        key={item.path}
                        type="button"
                        disabled
                        title="Module under development"
                        className="flex w-full items-center
                          gap-3 rounded-lg px-3 py-2.5
                          text-left text-sm text-white/65
                          disabled:cursor-not-allowed"
                      >
                        <Icon size={19} />
                        {item.name}
                      </button>
                    );
                  }

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3
                        rounded-lg px-3 py-2.5
                        text-sm transition-colors ${
                          isActive
                            ? "bg-[#6B0F1A] text-white"
                            : "text-[#DCE0D9] hover:bg-white/10"
                        }`
                      }
                    >
                      <Icon size={19} />
                      {item.name}
                    </NavLink>
                  );
                })}

              </div>

            </div>
          );
        })}

      </nav>

      {/* Employee information */}
      <div className="border-t border-white/10 p-4">

        <div className="mb-4 flex items-center gap-3">

          <div className="flex h-10 w-10
            items-center justify-center
            rounded-full bg-[#808F85]
            font-semibold text-[#31081F]">

            {user.name.charAt(0)}

          </div>

          <div>
            <p className="text-sm font-medium">
              {user.name}
            </p>

            <p className="text-xs text-[#DCE0D9]">
              {user.role}
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center
            justify-center gap-3 rounded-lg
            bg-[#6B0F1A] px-4 py-3
            text-sm font-medium
            transition-colors hover:bg-white/10"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </aside>
  );
}
