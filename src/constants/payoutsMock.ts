export type PayoutStatus =
  | "Requested"
  | "Under Review"
  | "Approved"
  | "Processing"
  | "Paid"
  | "Failed"
  | "Rejected";

export interface Payout {
  id: string;
  commissionId: string;
  influencerId: string;
  influencerName: string;
  amount: number;
  status: PayoutStatus;
  requestDate: string;
  paymentDate: string;
  reference: string;
}

export const payoutsMock: Payout[] = [
  {
    id: "DEMO-PAY001",
    commissionId: "DEMO-COM002",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    amount: 7200,
    status: "Requested",
    requestDate: "2026-12-17",
    paymentDate: "",
    reference: "",
  },
];

export const eligibleCommissionsMock = [
  {
    id: "DEMO-COM001",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    amount: 10800,
  },
];