export interface ReportRecord {
  date: string;
  influencerId: string;
  influencerName: string;
  clicks: number;
  verifiedVendors: number;
  vendorIncome: number;
  eligibleIncome: number;
  commission: number;
}

export const reportsMock: ReportRecord[] = [
  {
    date: "2026-12-05",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    clicks: 1000,
    verifiedVendors: 50,
    vendorIncome: 100000,
    eligibleIncome: 90000,
    commission: 10800,
  },
  {
    date: "2026-12-09",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    clicks: 1800,
    verifiedVendors: 87,
    vendorIncome: 65000,
    eligibleIncome: 60000,
    commission: 7200,
  },
  {
    date: "2026-12-10",
    influencerId: "DEMO003",
    influencerName: "Rohan Desai",
    clicks: 1800,
    verifiedVendors: 80,
    vendorIncome: 0,
    eligibleIncome: 0,
    commission: 0,
  },
];