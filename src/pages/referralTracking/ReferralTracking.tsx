
import { useState } from "react";

import {
  MousePointerClick,
  Store,
  Percent,
  RotateCcw,
  Search,
  Info
} from "lucide-react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar
} from "recharts";

import DashboardCard from "@/components/common/DashboardCard";
import { Button } from "@/components/ui/button";

import {
  referralTrackingMock,
  conversionRate,
  groupReferrals
} from "@/constants/referralTrackingMock";

import {
  formatNumber
} from "@/constants/dashboardMock";

const initialFilters = {
  startDate: "",
  endDate: "",
  influencer: "All",
  search: ""
};

const inputClass =
  "h-11 w-full rounded-lg border border-[#808F85]/40 bg-white px-3 text-sm";

export default function ReferralTracking() {

  const [filters, setFilters] =
    useState(initialFilters);

  const updateFilter = (
    key: keyof typeof initialFilters,
    value: string
  ) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const invalidDateRange =
    !!filters.startDate &&
    !!filters.endDate &&
    filters.startDate > filters.endDate;

  // Filter sample referral records.

  const filteredRecords = referralTrackingMock
    .filter((record) => {

      if (invalidDateRange) return false;

      const matchesStart =
        !filters.startDate ||
        record.date >= filters.startDate;

      const matchesEnd =
        !filters.endDate ||
        record.date <= filters.endDate;

      const matchesInfluencer =
        filters.influencer === "All" ||
        record.influencerName ===
          filters.influencer;

      const query =
        filters.search.trim().toLowerCase();

      const matchesSearch = [
        record.influencerName,
        record.referralCode
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      return (
        matchesStart &&
        matchesEnd &&
        matchesInfluencer &&
        matchesSearch
      );

    })
    .sort((a, b) =>
      b.date.localeCompare(a.date)
    );

  const influencers = Array.from(
    new Set(
      referralTrackingMock.map(
        (record) => record.influencerName
      )
    )
  );

  // Calculate filtered summary values.

  const totalClicks = filteredRecords.reduce(
    (sum, record) => sum + record.clicks,
    0
  );

  const totalVendors = filteredRecords.reduce(
    (sum, record) => sum + record.vendors,
    0
  );

  const dailyData = groupReferrals(
    filteredRecords,
    "date"
  ).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const influencerData = groupReferrals(
    filteredRecords,
    "influencerName"
  ).sort((a, b) => b.vendors - a.vendors);

  const statistics = [
    {
      title: "Total Referral Clicks",
      value: formatNumber(totalClicks),
      icon: MousePointerClick,
      description: "Recorded referral link visits"
    },
    {
      title: "Referred Vendors",
      value: formatNumber(totalVendors),
      icon: Store,
      description: "Verified vendor registrations"
    },
    {
      title: "Conversion Rate",
      value: conversionRate(
        totalClicks,
        totalVendors
      ),
      icon: Percent,
      description: "Verified registrations per click"
    }
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div>
        <h1 className="text-3xl font-bold
          text-[#31081F]">
          Referral Tracking
        </h1>

        <p className="mt-2 text-sm text-[#595959]">
          Monitor referral activities,
          conversions and influencer performance.
        </p>
      </div>

      {/* Sample data notice */}

      <div className="flex items-center gap-3
        rounded-xl bg-white/70 p-4 text-sm">

        <Info size={20}
          className="shrink-0 text-[#6B0F1A]" />

        Development preview — displaying
        sample referral activity.

      </div>

      {/* Filters */}

      <section className="rounded-xl bg-white
        p-5 shadow-sm">

        <div className="mb-5 flex flex-wrap
          items-center justify-between gap-3">

          <h2 className="font-semibold">
            Referral Filters
          </h2>

          <Button
            onClick={() =>
              setFilters(initialFilters)
            }
            className="bg-[#6B0F1A] text-white
              hover:bg-[#31081F]"
          >
            <RotateCcw size={17} />
            Reset Filters
          </Button>

        </div>

        <div className="grid grid-cols-1 gap-4
          sm:grid-cols-2 xl:grid-cols-4">

          <label className="space-y-2 text-sm">
            <span className="block">Start Date</span>

            <input
              type="date"
              className={inputClass}
              value={filters.startDate}
              onChange={(e) =>
                updateFilter(
                  "startDate",
                  e.target.value
                )
              }
            />
          </label>

          <label className="space-y-2 text-sm">
            <span className="block">End Date</span>

            <input
              type="date"
              className={inputClass}
              value={filters.endDate}
              onChange={(e) =>
                updateFilter(
                  "endDate",
                  e.target.value
                )
              }
            />
          </label>

          <label className="space-y-2 text-sm">
            <span className="block">Influencer</span>

            <select
              className={inputClass}
              value={filters.influencer}
              onChange={(e) =>
                updateFilter(
                  "influencer",
                  e.target.value
                )
              }
            >
              <option value="All">
                All Influencers
              </option>

              {influencers.map((name) => (
                <option key={name}>
                  {name}
                </option>
              ))}

            </select>
          </label>

          <label className="space-y-2 text-sm">
            <span className="block">Search</span>

            <div className="relative">

              <Search size={17}
                className="absolute left-3 top-3
                  text-[#595959]" />

              <input
                placeholder="Name or code..."
                className={`${inputClass} pl-10`}
                value={filters.search}
                onChange={(e) =>
                  updateFilter(
                    "search",
                    e.target.value
                  )
                }
              />

            </div>
          </label>

        </div>

        {invalidDateRange && (
          <p role="alert" className="mt-4
            text-sm text-red-600">
            End date cannot be before start date.
          </p>
        )}

      </section>

      {/* Summary statistics */}

      {!invalidDateRange && (
        <div className="grid grid-cols-1 gap-4
          sm:grid-cols-2 xl:grid-cols-3">

          {statistics.map((card) => (
            <DashboardCard
              key={card.title}
              {...card}
            />
          ))}

        </div>
      )}

      {/* Charts */}

      {!invalidDateRange && filteredRecords.length > 0 && (

        <div className="grid grid-cols-1
          gap-6 xl:grid-cols-2">

          {/* Daily referral activity chart */}

          <section className="min-w-0 rounded-xl
            bg-white p-5 shadow-sm">

            <h2 className="mb-5 text-lg
              font-semibold text-[#31081F]">
              Daily Referral Activity
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <LineChart data={dailyData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#DCE0D9"
                />

                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                />

                <YAxis
                  yAxisId="clicks"
                  allowDecimals={false}
                  label={{
                    value: "Clicks",
                    angle: -90,
                    position: "insideLeft"
                  }}
                />

                <YAxis
                  yAxisId="vendors"
                  orientation="right"
                  allowDecimals={false}
                  label={{
                    value: "Vendors",
                    angle: 90,
                    position: "insideRight"
                  }}
                />

                <Tooltip />
                <Legend />

                <Line
                  yAxisId="clicks"
                  type="monotone"
                  dataKey="clicks"
                  name="Referral Clicks"
                  stroke="#6B0F1A"
                  strokeWidth={3}
                />

                <Line
                  yAxisId="vendors"
                  type="monotone"
                  dataKey="vendors"
                  name="Verified Vendors"
                  stroke="#808F85"
                  strokeWidth={3}
                />

              </LineChart>
            </ResponsiveContainer>

          </section>

          {/* Influencer performance chart */}

          <section className="min-w-0 rounded-xl
            bg-white p-5 shadow-sm">

            <h2 className="mb-5 text-lg
              font-semibold text-[#31081F]">
              Influencer Performance
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <BarChart data={influencerData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#DCE0D9"
                />

                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                />

                <YAxis allowDecimals={false} />

                <Tooltip />
                <Legend />

                <Bar
                  dataKey="vendors"
                  name="Verified Vendors"
                  fill="#6B0F1A"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>
            </ResponsiveContainer>

          </section>

        </div>
      )}

      {/* Referral history table */}

      {!invalidDateRange && (

        <section className="rounded-xl bg-white
          p-5 shadow-sm">

          <h2 className="mb-5 text-lg
            font-semibold text-[#31081F]">
            Referral Activity History
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full whitespace-nowrap
              text-left text-sm">

              <thead className="bg-[#DCE0D9]">
                <tr>
                  <th className="p-4">Date</th>
                  <th className="p-4">Influencer</th>
                  <th className="p-4">Referral Code</th>
                  <th className="p-4">Clicks</th>
                  <th className="p-4">Vendors</th>
                  <th className="p-4">Conversion Rate</th>
                </tr>
              </thead>

              <tbody>

                {filteredRecords.map((record) => (

                  <tr
                    key={record.id}
                    className="border-b border-[#DCE0D9]
                      hover:bg-[#DCE0D9]/30"
                  >

                    <td className="p-4">
                      {record.date}
                    </td>

                    <td className="p-4 font-medium">
                      {record.influencerName}
                    </td>

                    <td className="p-4 text-[#6B0F1A]">
                      {record.referralCode}
                    </td>

                    <td className="p-4">
                      {formatNumber(record.clicks)}
                    </td>

                    <td className="p-4">
                      {formatNumber(record.vendors)}
                    </td>

                    <td className="p-4">

                      <span className="rounded-full
                        bg-[#DCE0D9] px-3 py-1
                        font-medium text-[#31081F]">

                        {conversionRate(
                          record.clicks,
                          record.vendors
                        )}

                      </span>

                    </td>

                  </tr>
                ))}

                {filteredRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-10 text-center
                        text-[#595959]"
                    >
                      No referral records found.
                      Try changing the filters.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

          <p className="mt-4 text-xs text-[#595959]">
            Showing {filteredRecords.length} referral
            activity records.
          </p>

        </section>
      )}

    </div>
  );
}
