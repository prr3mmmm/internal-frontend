
export const dashboardMock = {
  totalInfluencers: 128,
  activeInfluencers: 108,
  pendingInfluencers: 12,

  totalReferralClicks: 8450,
  referredVendors: 342,

  eligibleVendorIncome: 850000,

  totalCommission: 85000,
  pendingCommission: 18000,
  approvedCommission: 25000,
  paidCommission: 42000,

  pendingPayouts: 15000
};

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN")
    .format(value);
}
