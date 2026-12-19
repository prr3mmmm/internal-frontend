export const internalRoles = [
  "Super Admin",
  "Influencer Manager",
  "Finance Manager",
  "Viewer",
] as const;

export type InternalRole =
  (typeof internalRoles)[number];

export type UserStatus = "Active" | "Inactive";

export interface InternalUser {
  id: string;
  name: string;
  email: string;
  role: InternalRole;
  status: UserStatus;
}

export const usersMock: InternalUser[] = [
  {
    id: "DEMO-USER001",
    name: "Demo Admin",
    email: "admin@example.com",
    role: "Super Admin",
    status: "Active",
  },
  {
    id: "DEMO-USER002",
    name: "Neha Sharma",
    email: "neha@example.com",
    role: "Influencer Manager",
    status: "Active",
  },
  {
    id: "DEMO-USER003",
    name: "Rahul Patil",
    email: "rahul@example.com",
    role: "Finance Manager",
    status: "Active",
  },
  {
    id: "DEMO-USER004",
    name: "Priya Shah",
    email: "priya@example.com",
    role: "Viewer",
    status: "Inactive",
  },
];