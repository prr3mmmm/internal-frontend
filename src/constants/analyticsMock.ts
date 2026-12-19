
export type ActivityRow = {
  date: string;
  influencer: string;
  clicks: number;
  vendors: number;
  income: number;
  commission: number;
  referralStatus: string;
  commissionStatus: string;
};

export const analyticsMock: ActivityRow[] = [
  {
    date: "2026-09-15",
    influencer: "Demo Influencer A",
    clicks: 1000,
    vendors: 40,
    income: 100000,
    commission: 10000,
    referralStatus: "Verified",
    commissionStatus: "Paid"
  },
  {
    date: "2026-09-25",
    influencer: "Demo Influencer B",
    clicks: 900,
    vendors: 35,
    income: 90000,
    commission: 9000,
    referralStatus: "Verified",
    commissionStatus: "Approved"
  },
  {
    date: "2026-10-12",
    influencer: "Demo Influencer A",
    clicks: 1200,
    vendors: 52,
    income: 120000,
    commission: 10000,
    referralStatus: "Verified",
    commissionStatus: "Paid"
  },
  {
    date: "2026-10-24",
    influencer: "Demo Influencer C",
    clicks: 1000,
    vendors: 45,
    income: 110000,
    commission: 18000,
    referralStatus: "Verified",
    commissionStatus: "Pending"
  },
  {
    date: "2026-11-10",
    influencer: "Demo Influencer B",
    clicks: 1300,
    vendors: 60,
    income: 150000,
    commission: 12000,
    referralStatus: "Verified",
    commissionStatus: "Paid"
  },
  {
    date: "2026-11-25",
    influencer: "Demo Influencer C",
    clicks: 1400,
    vendors: 65,
    income: 170000,
    commission: 16000,
    referralStatus: "Verified",
    commissionStatus: "Approved"
  },
  {
    date: "2026-12-10",
    influencer: "Demo Influencer A",
    clicks: 600,
    vendors: 45,
    income: 110000,
    commission: 10000,
    referralStatus: "Verified",
    commissionStatus: "Paid"
  },
  {
    date: "2026-12-12",
    influencer: "Demo Influencer B",
    clicks: 450,
    vendors: 0,
    income: 0,
    commission: 0,
    referralStatus: "Pending",
    commissionStatus: "None"
  },
  {
    date: "2026-12-15",
    influencer: "Demo Influencer C",
    clicks: 600,
    vendors: 0,
    income: 0,
    commission: 0,
    referralStatus: "Click Only",
    commissionStatus: "None"
  }
];

export const chartColors = [
  "#31081F",
  "#6B0F1A",
  "#808F85",
  "#595959",
  "#DCE0D9"
];

type SummaryRow = {
  name: string;
  clicks: number;
  vendors: number;
  income: number;
  commission: number;
};

export function groupActivity(
  rows: ActivityRow[],
  getKey: (row: ActivityRow) => string
) {
  const groups = new Map<string, SummaryRow>();

  rows.forEach((row) => {
    const key = getKey(row);

    const current = groups.get(key) || {
      name: key,
      clicks: 0,
      vendors: 0,
      income: 0,
      commission: 0
    };

    current.clicks += row.clicks;
    current.vendors += row.vendors;
    current.income += row.income;
    current.commission += row.commission;

    groups.set(key, current);
  });

  return Array.from(groups.values());
}
