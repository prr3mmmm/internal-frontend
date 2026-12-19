
export type RuleStatus = "Active" | "Inactive";

export type CommissionRule = {
  id: string;
  name: string;
  influencerId: string;
  percentage: number;
  effectiveFrom: string;
  effectiveTo: string;
  status: RuleStatus;
};

export const commissionRulesMock: CommissionRule[] = [
  {
    id: "DEMO-CR001",
    name: "General Commission Rule",
    influencerId: "All",
    percentage: 10,
    effectiveFrom: "2026-12-01",
    effectiveTo: "",
    status: "Active"
  },
  {
    id: "DEMO-CR002",
    name: "Aarav Commission Rule",
    influencerId: "DEMO001",
    percentage: 12,
    effectiveFrom: "2026-12-05",
    effectiveTo: "",
    status: "Active"
  },
  {
    id: "DEMO-CR003",
    name: "Rohan Commission Rule",
    influencerId: "DEMO003",
    percentage: 8,
    effectiveFrom: "2026-12-01",
    effectiveTo: "2026-12-31",
    status: "Inactive"
  }
];
