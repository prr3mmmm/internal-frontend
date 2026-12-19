
export type ReferralLinkStatus =
  | "Active"
  | "Inactive";

export type ReferralLink = {
  id: string;
  influencerId: string;
  influencerName: string;
  referralCode: string;
  referralUrl: string;
  clicks: number;
  referredVendors: number;
  createdAt: string;
  status: ReferralLinkStatus;
};

export const referralLinksMock: ReferralLink[] = [
  {
    id: "DEMO-LINK001",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    referralCode: "DEMO-INF001",
    referralUrl:
      "https://example.com/r/DEMO-INF001",
    clicks: 2800,
    referredVendors: 137,
    createdAt: "2026-12-01",
    status: "Active"
  },
  {
    id: "DEMO-LINK003",
    influencerId: "DEMO003",
    influencerName: "Rohan Desai",
    referralCode: "DEMO-INF003",
    referralUrl:
      "https://example.com/r/DEMO-INF003",
    clicks: 1800,
    referredVendors: 80,
    createdAt: "2026-12-06",
    status: "Inactive"
  }
];

// Simulated backend response for demonstration only.

export const previewResponses:
  Partial<Record<string, ReferralLink>> = {
    DEMO004: {
      id: "DEMO-LINK004",
      influencerId: "DEMO004",
      influencerName: "Meera Shah",
      referralCode: "DEMO-INF004",
      referralUrl:
        "https://example.com/r/DEMO-INF004",
      clicks: 0,
      referredVendors: 0,
      createdAt: "2026-12-17",
      status: "Active"
    }
  };
