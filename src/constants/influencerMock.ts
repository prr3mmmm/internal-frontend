
export type InfluencerStatus =
  | "Active"
  | "Pending"
  | "Inactive"
  | "Rejected";

export type Influencer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  platform: string;
  profile: string;
  referralCode: string | null;
  status: InfluencerStatus;
  createdAt: string;
  updatedAt: string;
};

export const influencerMock: Influencer[] = [
  {
    id: "DEMO001",
    name: "Aarav Sharma",
    email: "aarav@example.com",
    phone: "9000000001",
    platform: "Instagram",
    profile: "@demoaarav",
    referralCode: "DEMO-INF001",
    status: "Active",
    createdAt: "2026-12-01",
    updatedAt: "2026-12-01"
  },
  {
    id: "DEMO002",
    name: "Ananya Patil",
    email: "ananya@example.com",
    phone: "9000000002",
    platform: "YouTube",
    profile: "@demoananya",
    referralCode: null,
    status: "Pending",
    createdAt: "2026-12-04",
    updatedAt: "2026-12-04"
  },
  {
    id: "DEMO003",
    name: "Rohan Desai",
    email: "rohan@example.com",
    phone: "9000000003",
    platform: "Instagram",
    profile: "@demorohan",
    referralCode: "DEMO-INF003",
    status: "Inactive",
    createdAt: "2026-12-06",
    updatedAt: "2026-12-06"
  },
  {
    id: "DEMO004",
    name: "Meera Shah",
    email: "meera@example.com",
    phone: "9000000004",
    platform: "YouTube",
    profile: "@demomeera",
    referralCode: "DEMO-INF004",
    status: "Active",
    createdAt: "2026-12-08",
    updatedAt: "2026-12-08"
  }
];
