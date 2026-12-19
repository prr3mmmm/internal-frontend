import DashboardAnalytics from "@/components/charts/DashboardAnalytics";
import {
  Users,
  UserCheck,
  UserRound,
  MousePointerClick,
  Store,
  Wallet,
  Banknote,
  Clock,
  CircleCheck,
  CreditCard,
  Info
} from "lucide-react";

import DashboardCard from "@/components/common/DashboardCard";

import { useAuth } from "@/context/AuthContext";

import {
  dashboardMock,
  formatCurrency,
  formatNumber
} from "@/constants/dashboardMock";

export default function Dashboard() {

  const { user } = useAuth();

  const data = dashboardMock;

  // Conservative preview permissions.
  // Final financial permissions require backend approval.
  const showFinancialData =
    user?.role === "Super Admin";

  const referralCards = [
    {
      title: "Total Influencers",
      value: formatNumber(data.totalInfluencers),
      icon: Users,
      description: "Total registered influencers"
    },
    {
      title: "Active Influencers",
      value: formatNumber(data.activeInfluencers),
      icon: UserCheck,
      description: "Currently active influencers"
    },
    {
      title: "Pending Influencers",
      value: formatNumber(data.pendingInfluencers),
      icon: UserRound,
      description: "Awaiting administrative approval"
    },
    {
      title: "Total Referral Clicks",
      value: formatNumber(data.totalReferralClicks),
      icon: MousePointerClick,
      description: "Recorded referral link visits"
    },
    {
      title: "Referred Vendors",
      value: formatNumber(data.referredVendors),
      icon: Store,
      description: "Successfully attributed vendors"
    }
  ];

  const financialCards = [
    {
      title: "Eligible Vendor Income",
      value: formatCurrency(data.eligibleVendorIncome),
      icon: Wallet,
      description: "Income eligible for commission"
    },
    {
      title: "Total Commission",
      value: formatCurrency(data.totalCommission),
      icon: Banknote,
      description: "Total generated commission"
    },
    {
      title: "Pending Commission",
      value: formatCurrency(data.pendingCommission),
      icon: Clock,
      description: "Commission awaiting approval"
    },
    {
      title: "Approved Commission",
      value: formatCurrency(data.approvedCommission),
      icon: CircleCheck,
      description: "Approved commission amount"
    },
    {
      title: "Paid Commission",
      value: formatCurrency(data.paidCommission),
      icon: Banknote,
      description: "Completed commission payments"
    },
    {
      title: "Pending Payouts",
      value: formatCurrency(data.pendingPayouts),
      icon: CreditCard,
      description: "Payouts awaiting processing"
    }
  ];

  return (
    <div className="space-y-8">

      {/* Welcome section */}

      <section>

        <p className="mb-2 text-xs font-semibold
          tracking-wider text-[#595959]">
          PERFORMANCE OVERVIEW
        </p>

        <h1 className="text-2xl font-bold
          text-[#31081F] md:text-3xl">

          Dashboard Overview

        </h1>

        <p className="mt-2 text-sm text-[#595959]">

          Welcome, {user?.name}. Monitor your
          influencer referral and commission activities.

        </p>

      </section>

      {/* Mock data notice */}

      <div className="flex items-center gap-3
        rounded-xl border border-[#808F85]/30
        bg-white/70 p-4 text-sm text-[#31081F]">

        <Info
          size={20}
          className="shrink-0 text-[#6B0F1A]"
        />

        <p>
          Development preview — displaying sample data.
          Backend integration is pending.
        </p>

      </div>

      {/* Referral overview */}

      <section>

        <h2 className="mb-1 text-xl font-semibold
          text-[#31081F]">
          Referral Overview
        </h2>

        <p className="mb-5 text-sm text-[#595959]">
          Monitor influencer and referral performance.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">

          {referralCards.map((card) => (
            <DashboardCard
              key={card.title}
              {...card}
            />
          ))}

        </div>

      </section>

      {/* Financial overview */}

      {showFinancialData && (
        <section>

          <h2 className="mb-1 text-xl
            font-semibold text-[#31081F]">

            Financial Overview

          </h2>

          <p className="mb-5 text-sm
            text-[#595959]">

            Monitor eligible income, commissions
            and payout activity.

          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">

            {financialCards.map((card) => (
              <DashboardCard
                key={card.title}
                {...card}
              />
            ))}

          </div>

               </section>
      )}

      <DashboardAnalytics
        showFinancialData={showFinancialData}
      />

    </div>
  );
}
