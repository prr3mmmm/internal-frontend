
import { useState } from "react";
import type { ReactNode } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

import { Filter, RotateCcw } from "lucide-react";

import {
  analyticsMock,
  chartColors,
  groupActivity
} from "@/constants/analyticsMock";

import {
  formatCurrency,
  formatNumber
} from "@/constants/dashboardMock";

type Props = {
  showFinancialData: boolean;
};

const inputClass =
  "h-11 w-full rounded-lg border border-[#808F85]/40 bg-white px-3 text-sm text-[#31081F]";

const initialFilters = {
  startDate: "",
  endDate: "",
  influencer: "All",
  referralStatus: "All",
  commissionStatus: "All"
};

function ChartPanel({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-xl
      border border-[#808F85]/20
      bg-white p-5 shadow-sm">

      <h3 className="mb-5 text-lg
        font-semibold text-[#31081F]">
        {title}
      </h3>

      {children}

    </section>
  );
}

export default function DashboardAnalytics({
  showFinancialData
}: Props) {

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

  // Filter the demonstration data.

  const filteredData = analyticsMock.filter((row) => {

    if (invalidDateRange) return false;

    const matchesStart =
      !filters.startDate ||
      row.date >= filters.startDate;

    const matchesEnd =
      !filters.endDate ||
      row.date <= filters.endDate;

    const matchesInfluencer =
      filters.influencer === "All" ||
      row.influencer === filters.influencer;

    const matchesReferral =
      filters.referralStatus === "All" ||
      row.referralStatus === filters.referralStatus;

    const matchesCommission =
      !showFinancialData ||
      filters.commissionStatus === "All" ||
      row.commissionStatus ===
        filters.commissionStatus;

    return (
      matchesStart &&
      matchesEnd &&
      matchesInfluencer &&
      matchesReferral &&
      matchesCommission
    );
  });

  const monthlyData = groupActivity(
    filteredData,
    (row) => row.date.slice(0, 7)
  ).sort((a, b) => a.name.localeCompare(b.name));

  const influencerData = groupActivity(
    filteredData,
    (row) => row.influencer
  ).sort((a, b) => b.vendors - a.vendors);

  const commissionData = groupActivity(
    filteredData,
    (row) => row.commissionStatus
  ).filter((row) => row.commission > 0);

  const influencers = Array.from(
    new Set(
      analyticsMock.map((row) => row.influencer)
    )
  );

  return (
    <section className="space-y-6">

      {/* Analytics heading */}

      <div>
        <h2 className="text-2xl font-semibold
          text-[#31081F]">
          Dashboard Analytics
        </h2>

        <p className="mt-2 text-sm text-[#595959]">
          Explore referral, influencer and financial
          performance using the filters below.
        </p>
      </div>

      {/* Filter panel */}

      <div className="rounded-xl bg-white
        p-5 shadow-sm">

        <div className="mb-5 flex flex-wrap
          items-center justify-between gap-3">

          <h3 className="flex items-center gap-2
            font-semibold text-[#31081F]">

            <Filter size={19} />
            Analytics Filters

          </h3>

          <button
            type="button"
            onClick={() => setFilters(initialFilters)}
            className="flex items-center gap-2
              rounded-lg bg-[#6B0F1A]
              px-4 py-2 text-sm text-white"
          >
            <RotateCcw size={16} />
            Reset Filters
          </button>

        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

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
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm">
            <span className="block">
              Referral Status
            </span>

            <select
              className={inputClass}
              value={filters.referralStatus}
              onChange={(e) =>
                updateFilter(
                  "referralStatus",
                  e.target.value
                )
              }
            >
              <option value="All">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Click Only">Click Only</option>
            </select>
          </label>

          {showFinancialData && (
            <label className="space-y-2 text-sm">

              <span className="block">
                Commission Status
              </span>

              <select
                className={inputClass}
                value={filters.commissionStatus}
                onChange={(e) =>
                  updateFilter(
                    "commissionStatus",
                    e.target.value
                  )
                }
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Paid">Paid</option>
                <option value="None">No Commission</option>
              </select>

            </label>
          )}

        </div>

        {invalidDateRange && (
          <p role="alert"
            className="mt-4 text-sm text-red-600">
            End date must not be before start date.
          </p>
        )}

        <p className="mt-4 text-xs text-[#595959]">
          Showing {filteredData.length} sample activity
          records. These filters apply to the charts
          and performance table.
        </p>

      </div>

      {filteredData.length === 0 ? (

        <div className="rounded-xl bg-white
          p-10 text-center">

          <h3 className="font-semibold text-[#31081F]">
            No matching records
          </h3>

          <p className="mt-2 text-sm text-[#595959]">
            Try changing or resetting the filters.
          </p>

        </div>

      ) : (

        <>

          {/* Referral and influencer charts */}

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

            <ChartPanel title="Referral Growth">

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <LineChart data={monthlyData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#DCE0D9"
                  />

                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Line
                    type="monotone"
                    dataKey="clicks"
                    name="Referral Clicks"
                    stroke="#6B0F1A"
                    strokeWidth={3}
                  />

                  <Line
                    type="monotone"
                    dataKey="vendors"
                    name="Verified Vendors"
                    stroke="#808F85"
                    strokeWidth={3}
                  />

                </LineChart>
              </ResponsiveContainer>

            </ChartPanel>

            <ChartPanel title="Influencer Performance">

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
                    tickFormatter={(value) =>
                      String(value).replace(
                        "Demo Influencer ",
                        "Influencer "
                      )
                    }
                    tick={{ fontSize: 11 }}
                  />

                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Bar
                    dataKey="vendors"
                    name="Referred Vendors"
                    fill="#31081F"
                    radius={[5, 5, 0, 0]}
                  />

                </BarChart>
              </ResponsiveContainer>

            </ChartPanel>

          </div>

          {/* Financial charts */}

          {showFinancialData && (

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

              <ChartPanel title="Commission Status">

                {commissionData.length > 0 ? (

                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >
                    <PieChart>

                      <Pie
                        data={commissionData}
                        dataKey="commission"
                        nameKey="name"
                        innerRadius={55}
                        outerRadius={90}
                        paddingAngle={3}
                      >

                        {commissionData.map(
                          (entry, index) => (
                            <Cell
                              key={entry.name}
                              fill={
                                chartColors[
                                  index %
                                  chartColors.length
                                ]
                              }
                            />
                          )
                        )}

                      </Pie>

                      <Tooltip />
                      <Legend />

                    </PieChart>
                  </ResponsiveContainer>

                ) : (

                  <p className="py-20 text-center
                    text-sm text-[#595959]">
                    No commission records.
                  </p>

                )}

              </ChartPanel>

              <ChartPanel title="Vendor Income Trend">

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >
                  <BarChart data={monthlyData}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#DCE0D9"
                    />

                    <XAxis dataKey="name" />

                    <YAxis
                      width={85}
                      tickFormatter={formatCurrency}
                      tick={{ fontSize: 11 }}
                    />

                    <Tooltip />
                    <Legend />

                    <Bar
                      dataKey="income"
                      name="Eligible Vendor Income"
                      fill="#808F85"
                      radius={[6, 6, 0, 0]}
                    />

                  </BarChart>
                </ResponsiveContainer>

              </ChartPanel>

              <div className="min-w-0 xl:col-span-2">

                <ChartPanel title="Commission Growth">

                  <ResponsiveContainer
                    width="100%"
                    height={300}
                  >
                    <LineChart data={monthlyData}>

                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#DCE0D9"
                      />

                      <XAxis dataKey="name" />

                      <YAxis
                        width={85}
                        tickFormatter={formatCurrency}
                        tick={{ fontSize: 11 }}
                      />

                      <Tooltip />
                      <Legend />

                      <Line
                        type="monotone"
                        dataKey="commission"
                        name="Commission"
                        stroke="#6B0F1A"
                        strokeWidth={3}
                        activeDot={{ r: 7 }}
                      />

                    </LineChart>
                  </ResponsiveContainer>

                </ChartPanel>

              </div>

            </div>

          )}

          {/* Top-performing influencers table */}

          <div className="rounded-xl bg-white
            p-5 shadow-sm">

            <h3 className="mb-2 text-lg
              font-semibold text-[#31081F]">

              Top-performing Influencers

            </h3>

            <p className="mb-5 text-sm
              text-[#595959]">

              Ranked by verified referred vendors.

            </p>

            <div className="overflow-x-auto">

              <table className="w-full
                whitespace-nowrap text-left text-sm">

                <thead className="bg-[#DCE0D9]
                  text-[#31081F]">

                  <tr>
                    <th className="p-4">Rank</th>
                    <th className="p-4">Influencer</th>
                    <th className="p-4">Clicks</th>
                    <th className="p-4">Vendors</th>

                    {showFinancialData && (
                      <>
                        <th className="p-4">
                          Eligible Income
                        </th>
                        <th className="p-4">
                          Commission
                        </th>
                      </>
                    )}

                  </tr>

                </thead>

                <tbody>

                  {influencerData.map((row, index) => (

                    <tr
                      key={row.name}
                      className="border-b
                        border-[#DCE0D9]
                        hover:bg-[#DCE0D9]/40"
                    >

                      <td className="p-4">
                        {index + 1}
                      </td>

                      <td className="p-4 font-medium">
                        {row.name}
                      </td>

                      <td className="p-4">
                        {formatNumber(row.clicks)}
                      </td>

                      <td className="p-4">
                        {formatNumber(row.vendors)}
                      </td>

                      {showFinancialData && (
                        <>
                          <td className="p-4">
                            {formatCurrency(row.income)}
                          </td>

                          <td className="p-4 font-medium
                            text-[#6B0F1A]">
                            {formatCurrency(row.commission)}
                          </td>
                        </>
                      )}

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </>

      )}

    </section>
  );
}
