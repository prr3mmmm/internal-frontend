
export type ReferralStatus =
  | "Verified"
  | "Pending"
  | "Rejected";

export type ReferredVendor = {
  vendorId: string;
  vendorName: string;
  category: string;
  influencerId: string;
  influencerName: string;
  referralCode: string;
  registrationDate: string;
  status: ReferralStatus;
};

export const referredVendorsMock: ReferredVendor[] = [
  {
    vendorId: "DEMO-V001",
    vendorName: "Bliss Events",
    category: "Event Planning",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    referralCode: "DEMO-INF001",
    registrationDate: "2026-12-03",
    status: "Verified"
  },
  {
    vendorId: "DEMO-V002",
    vendorName: "Royal Decor",
    category: "Decoration",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    referralCode: "DEMO-INF001",
    registrationDate: "2026-12-07",
    status: "Verified"
  },
  {
    vendorId: "DEMO-V003",
    vendorName: "Dream Studios",
    category: "Photography",
    influencerId: "DEMO003",
    influencerName: "Rohan Desai",
    referralCode: "DEMO-INF003",
    registrationDate: "2026-12-08",
    status: "Verified"
  },
  {
    vendorId: "DEMO-V004",
    vendorName: "Celebration Hub",
    category: "Event Planning",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    referralCode: "DEMO-INF001",
    registrationDate: "2026-12-14",
    status: "Pending"
  },
  {
    vendorId: "DEMO-V005",
    vendorName: "Elite Catering",
    category: "Catering",
    influencerId: "DEMO003",
    influencerName: "Rohan Desai",
    referralCode: "DEMO-INF003",
    registrationDate: "2026-12-12",
    status: "Rejected"
  }
];
