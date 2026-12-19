import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import {
  reportsMock,
  type ReportRecord,
} from "@/constants/reportsMock";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const summarize = (records: ReportRecord[]) =>
  records.reduce(
    (total, item) => ({
      clicks: total.clicks + item.clicks,
      verifiedVendors:
        total.verifiedVendors + item.verifiedVendors,
      vendorIncome:
        total.vendorIncome + item.vendorIncome,
      eligibleIncome:
        total.eligibleIncome + item.eligibleIncome,
      commission: total.commission + item.commission,
    }),
    {
      clicks: 0,
      verifiedVendors: 0,
      vendorIncome: 0,
      eligibleIncome: 0,
      commission: 0,
    }
  );

export default function Reports() {
  const [influencer, setInfluencer] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const invalidRange =
    !!fromDate && !!toDate && fromDate > toDate;

  const filtered = invalidRange
    ? []
    : reportsMock.filter(
        (item) =>
          (influencer === "All" ||
            item.influencerId === influencer) &&
          (!fromDate || item.date >= fromDate) &&
          (!toDate || item.date <= toDate)
      );

  const totals = summarize(filtered);

  const influencerOptions = Array.from(
    new Map(
      reportsMock.map((item) => [
        item.influencerId,
        item.influencerName,
      ])
    )
  );

  const performance = influencerOptions
    .map(([id, name]) => {
      const records = filtered.filter(
        (item) => item.influencerId === id
      );

      return {
        id,
        name,
        count: records.length,
        ...summarize(records),
      };
    })
    .filter((item) => item.count > 0);

  const cards = [
    {
      title: "Total Referral Clicks",
      value: totals.clicks.toLocaleString("en-IN"),
    },
    {
      title: "Verified Vendors",
      value: totals.verifiedVendors,
    },
    {
      title: "Successful Vendor Income",
      value: currency(totals.vendorIncome),
    },
    {
      title: "Eligible Income",
      value: currency(totals.eligibleIncome),
    },
    {
      title: "Generated Commission",
      value: currency(totals.commission),
    },
  ];

  const resetFilters = () => {
    setInfluencer("All");
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#31081F]">
          Reports and Analytics
        </h1>

        <p className="text-sm text-[#595959]">
          Analyze influencer and referral performance.
        </p>

        <p className="mt-2 text-xs text-[#595959]">
          Preview reports using sample data.
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-4 rounded-xl border bg-white p-4">
        <div>
          <label className="mb-1 block text-sm">
            Influencer
          </label>

          <select
            value={influencer}
            onChange={(e) =>
              setInfluencer(e.target.value)
            }
            className="rounded-lg border px-4 py-2"
          >
            <option value="All">
              All Influencers
            </option>

            {influencerOptions.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm">
            From Date
          </label>

          <input
            type="date"
            value={fromDate}
            onChange={(e) =>
              setFromDate(e.target.value)
            }
            className="rounded-lg border px-4 py-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm">
            To Date
          </label>

          <input
            type="date"
            value={toDate}
            onChange={(e) =>
              setToDate(e.target.value)
            }
            className="rounded-lg border px-4 py-2"
          />
        </div>

        <button
          onClick={resetFilters}
          className="rounded-lg bg-[#6B0F1A] px-4 py-2 text-white"
        >
          Reset Filters
        </button>
      </div>

      {invalidRange && (
        <p className="text-sm text-red-600">
          From Date must not be after To Date.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-[#595959]">
              {card.title}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#31081F]">
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      {performance.length > 0 && (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="min-w-0 rounded-xl border bg-white p-5">
            <h2 className="mb-4 font-semibold text-[#31081F]">
              Referral Performance
            </h2>

            <div className="h-72">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart data={performance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Bar
                    dataKey="clicks"
                    name="Referral Clicks"
                    fill="#31081F"
                  />

                  <Bar
                    dataKey="verifiedVendors"
                    name="Verified Vendors"
                    fill="#808F85"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="min-w-0 rounded-xl border bg-white p-5">
            <h2 className="mb-4 font-semibold text-[#31081F]">
              Income and Commission (INR)
            </h2>

            <div className="h-72">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart data={performance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Bar
                    dataKey="eligibleIncome"
                    name="Eligible Income"
                    fill="#31081F"
                  />

                  <Bar
                    dataKey="commission"
                    name="Commission"
                    fill="#6B0F1A"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#31081F] text-white">
            <tr>
              {[
                "Influencer",
                "Clicks",
                "Verified Vendors",
                "Vendor Income",
                "Eligible Income",
                "Commission",
              ].map((heading) => (
                <th
                  key={heading}
                  className="whitespace-nowrap p-4"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {performance.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{item.name}</td>
                <td className="p-4">{item.clicks}</td>
                <td className="p-4">
                  {item.verifiedVendors}
                </td>
                <td className="p-4">
                  {currency(item.vendorIncome)}
                </td>
                <td className="p-4">
                  {currency(item.eligibleIncome)}
                </td>
                <td className="p-4">
                  {currency(item.commission)}
                </td>
              </tr>
            ))}

            {performance.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-gray-500"
                >
                  No reports found for selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}