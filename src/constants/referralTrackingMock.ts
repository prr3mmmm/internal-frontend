
export type ReferralActivity = {
  id: string;
  date: string;
  influencerName: string;
  referralCode: string;
  clicks: number;
  vendors: number;
};

export const referralTrackingMock: ReferralActivity[] = [
  {
    id: "RT001",
    date: "2026-12-03",
    influencerName: "Aarav Sharma",
    referralCode: "DEMO-INF001",
    clicks: 1000,
    vendors: 40
  },
  {
    id: "RT002",
    date: "2026-12-07",
    influencerName: "Aarav Sharma",
    referralCode: "DEMO-INF001",
    clicks: 1200,
    vendors: 52
  },
  {
    id: "RT003",
    date: "2026-12-08",
    influencerName: "Rohan Desai",
    referralCode: "DEMO-INF003",
    clicks: 700,
    vendors: 30
  },
  {
    id: "RT004",
    date: "2026-12-10",
    influencerName: "Rohan Desai",
    referralCode: "DEMO-INF003",
    clicks: 800,
    vendors: 35
  },
  {
    id: "RT005",
    date: "2026-12-12",
    influencerName: "Rohan Desai",
    referralCode: "DEMO-INF003",
    clicks: 300,
    vendors: 15
  },
  {
    id: "RT006",
    date: "2026-12-14",
    influencerName: "Aarav Sharma",
    referralCode: "DEMO-INF001",
    clicks: 600,
    vendors: 45
  }
];

export function conversionRate(
  clicks: number,
  vendors: number
) {
  if (clicks === 0) return "N/A";

  return ((vendors / clicks) * 100)
    .toFixed(2) + "%";
}

export function groupReferrals(
  records: ReferralActivity[],
  key: "date" | "influencerName"
) {
  const groups = new Map<
    string,
    {
      name: string;
      clicks: number;
      vendors: number;
    }
  >();

  records.forEach((record) => {
    const name = record[key];

    const current = groups.get(name) || {
      name,
      clicks: 0,
      vendors: 0
    };

    current.clicks += record.clicks;
    current.vendors += record.vendors;

    groups.set(name, current);
  });

  return Array.from(groups.values());
}
