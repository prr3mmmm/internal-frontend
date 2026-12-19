
export type PaymentStatus =
  | "Successful"
  | "Pending"
  | "Failed"
  | "Refunded";

export type VendorIncomeRecord = {
  transactionId: string;
  vendorId: string;
  vendorName: string;
  influencerId: string;
  influencerName: string;
  transactionAmount: number;
  eligibleAmount: number;
  transactionDate: string;
  paymentStatus: PaymentStatus;
};

export const vendorIncomeMock: VendorIncomeRecord[] = [
  {
    transactionId: "DEMO-TXN001",
    vendorId: "DEMO-V001",
    vendorName: "Bliss Events",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    transactionAmount: 100000,
    eligibleAmount: 90000,
    transactionDate: "2026-12-05",
    paymentStatus: "Successful"
  },
  {
    transactionId: "DEMO-TXN002",
    vendorId: "DEMO-V002",
    vendorName: "Royal Decor",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    transactionAmount: 65000,
    eligibleAmount: 60000,
    transactionDate: "2026-12-09",
    paymentStatus: "Successful"
  },
  {
    transactionId: "DEMO-TXN003",
    vendorId: "DEMO-V003",
    vendorName: "Dream Studios",
    influencerId: "DEMO003",
    influencerName: "Rohan Desai",
    transactionAmount: 45000,
    eligibleAmount: 0,
    transactionDate: "2026-12-10",
    paymentStatus: "Pending"
  },
  {
    transactionId: "DEMO-TXN004",
    vendorId: "DEMO-V001",
    vendorName: "Bliss Events",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    transactionAmount: 20000,
    eligibleAmount: 0,
    transactionDate: "2026-12-13",
    paymentStatus: "Failed"
  },
  {
    transactionId: "DEMO-TXN005",
    vendorId: "DEMO-V002",
    vendorName: "Royal Decor",
    influencerId: "DEMO001",
    influencerName: "Aarav Sharma",
    transactionAmount: 30000,
    eligibleAmount: 0,
    transactionDate: "2026-12-14",
    paymentStatus: "Refunded"
  }
];
