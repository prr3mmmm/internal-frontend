export type CommissionStatus =
  | "Pending"
  | "Under Review"
  | "Approved"
  | "Rejected"
  | "Paid"
  | "Reversed";

export interface Commission {
  id: string;
  influencerId: string;
  influencerName: string;
  vendorId: string;
  vendorName: string;
  transactionId: string;
  eligibleIncome: number;
  rate: number;
  amount: number;
  status: CommissionStatus;
  date: string;
}

export const commissionsMock: Commission[] = [
  {
    id: "DEMO-COM001",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    vendorId: "DEMO-V001",
    vendorName: "Bliss Events",
    transactionId: "DEMO-TXN001",
    eligibleIncome: 90000,
    rate: 12,
    amount: 10800,
    status: "Pending",
    date: "2026-12-05",
  },
  {
    id: "DEMO-COM002",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    vendorId: "DEMO-V002",
    vendorName: "Royal Decor",
    transactionId: "DEMO-TXN002",
    eligibleIncome: 60000,
    rate: 12,
    amount: 7200,
    status: "Under Review",
    date: "2026-12-09",
  },
];