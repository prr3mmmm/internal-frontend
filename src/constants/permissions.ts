
import type { InternalRole } from "@/types/roles";

export type Permission =
  | "full"
  | "manage"
  | "view"
  | "limited"
  | "restricted"
  | "authorized"
  | "none";

type RolePermissions = Record<InternalRole, Permission>;

export const permissions = {
  dashboard: {
    "Super Admin": "full",
    "Influencer Manager": "view",
    "Finance Manager": "view",
    "Viewer": "view"
  },

  influencers: {
    "Super Admin": "full",
    "Influencer Manager": "manage",
    "Finance Manager": "limited",
    "Viewer": "none"
  },

  referralLinks: {
    "Super Admin": "full",
    "Influencer Manager": "manage",
    "Finance Manager": "limited",
    "Viewer": "none"
  },

  referrals: {
    "Super Admin": "full",
    "Influencer Manager": "manage",
    "Finance Manager": "view",
    "Viewer": "none"
  },

  vendorIncome: {
    "Super Admin": "full",
    "Influencer Manager": "restricted",
    "Finance Manager": "view",
    "Viewer": "none"
  },

  commissionRules: {
    "Super Admin": "full",
    "Influencer Manager": "none",
    "Finance Manager": "none",
    "Viewer": "none"
  },

  commissions: {
    "Super Admin": "full",
    "Influencer Manager": "restricted",
    "Finance Manager": "manage",
    "Viewer": "none"
  },

  payouts: {
    "Super Admin": "full",
    "Influencer Manager": "none",
    "Finance Manager": "manage",
    "Viewer": "none"
  },

  reports: {
    "Super Admin": "full",
    "Influencer Manager": "authorized",
    "Finance Manager": "authorized",
    "Viewer": "view"
  },

  users: {
    "Super Admin": "full",
    "Influencer Manager": "none",
    "Finance Manager": "none",
    "Viewer": "none"
  }
} satisfies Record<string, RolePermissions>;

export type ModuleName = keyof typeof permissions;

export function canAccess(
  role: InternalRole,
  module: ModuleName
): boolean {
  const permission = permissions[module][role];

  return (
    permission === "full" ||
    permission === "manage" ||
    permission === "view"
  );
}

export function canManage(
  role: InternalRole,
  module: ModuleName
): boolean {
  const permission = permissions[module][role];

  return (
    permission === "full" ||
    permission === "manage"
  );
}
