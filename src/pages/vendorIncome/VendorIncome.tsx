
import { useState } from "react";

import {
  Wallet,
  Banknote,
  Receipt,
  Clock,
  Undo2,
  Search,
  Eye,
  X,
  Info,
  RotateCcw
} from "lucide-react";

import DashboardCard from "@/components/common/DashboardCard";
import { Button } from "@/components/ui/button";

import {
  vendorIncomeMock
} from "@/constants/vendorIncomeMock";

import type {
  PaymentStatus
} from "@/constants/vendorIncomeMock";

import {
  formatCurrency
} from "@/constants/dashboardMock";

const initialFilters = {
  search: "",
  influencer: "All",
  status: "All",
  startDate: "",
  endDate: ""
};

const inputClass =
  "h-11 w-full rounded-lg border border-[#808F85]/40 bg-white px-3 text-sm";

const statusStyles: Record<
  PaymentStatus,
  string
> = {
  Successful: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Failed: "bg-red-100 text-red-700",
  Refunded: "bg-gray-100 text-gray-700"
};

export default function VendorIncome() {

  const [filters, setFilters] =
    useState(initialFilters);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const updateFilter = (
    key: keyof typeof initialFilters,
    value: string
  ) => {

    setFilters((previous) => ({
      ...previous,
      [key]: value
    }));

    setSelectedId(null);
  };

  const invalidDateRange =
    !!filters.startDate &&
    !!filters.endDate &&
    filters.startDate > filters.endDate;

  const influencers = Array.from(
    new Set(
      vendorIncomeMock.map(
        (record) => record.influencerName
      )
    )
  );

  // Filter transaction records.

  const filteredRecords = vendorIncomeMock
    .filter((record) => {

      if (invalidDateRange) return false;

      const query =
        filters.search.trim().toLowerCase();

      const matchesSearch = [
        record.transactionId,
        record.vendorId,
        record.vendorName,
        record.influencerName
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      const matchesInfluencer =
        filters.influencer === "All" ||
        record.influencerName ===
          filters.influencer;

      const matchesStatus =
        filters.status === "All" ||
        record.paymentStatus === filters.status;

      const matchesStart =
        !filters.startDate ||
        record.transactionDate >=
          filters.startDate;

      const matchesEnd =
        !filters.endDate ||
        record.transactionDate <=
          filters.endDate;

      return (
        matchesSearch &&
        matchesInfluencer &&
        matchesStatus &&
        matchesStart &&
        matchesEnd
      );

    })
    .sort((a, b) =>
      b.transactionDate.localeCompare(
        a.transactionDate
      )
    );

  const selected = filteredRecords.find(
    (record) =>
      record.transactionId === selectedId
  );

  // Summarize the sample transaction amounts.

  const amountByStatus = (
    status: PaymentStatus
  ) => {

    return filteredRecords
      .filter(
        (record) =>
          record.paymentStatus === status
      )
      .reduce(
        (sum, record) =>
          sum + record.transactionAmount,
        0
      );
  };

  const eligibleIncome =
    filteredRecords.reduce(
      (sum, record) =>
        sum + record.eligibleAmount,
      0
    );

  const statistics = [
    {
      title: "Total Transactions",
      value: filteredRecords.length,
      icon: Receipt,
      description: "Filtered transaction records"
    },
    {
      title: "Successful Payments",
      value: formatCurrency(
        amountByStatus("Successful")
      ),
      icon: Wallet,
      description: "Completed transaction amounts"
    },
    {
      title: "Eligible Income",
      value: formatCurrency(eligibleIncome),
      icon: Banknote,
      description: "Backend-supplied eligible income"
    },
    {
      title: "Pending Payments",
      value: formatCurrency(
        amountByStatus("Pending")
      ),
      icon: Clock,
      description: "Awaiting payment completion"
    },
    {
      title: "Refunded Amount",
      value: formatCurrency(
        amountByStatus("Refunded")
      ),
      icon: Undo2,
      description: "Refunded transaction amounts"
    }
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div>

        <h1 className="text-3xl font-bold
          text-[#31081F]">
          Vendor Income
        </h1>

        <p className="mt-2 text-sm text-[#595959]">
          Monitor vendor transactions, eligible
          income and payment status.
        </p>

      </div>

      {/* Development notice */}

      <div className="flex items-center gap-3
        rounded-xl bg-white/70 p-4 text-sm">

        <Info
          size={20}
          className="shrink-0 text-[#6B0F1A]"
        />

        Sample financial records only.
        Actual income and eligibility are
        verified by the backend.

      </div>

      {/* Financial summary cards */}

      {!invalidDateRange && (

        <div className="grid grid-cols-1 gap-4
          sm:grid-cols-2 xl:grid-cols-3
          2xl:grid-cols-5">

          {statistics.map((card) => (
            <DashboardCard
              key={card.title}
              {...card}
            />
          ))}

        </div>
      )}

      {/* Filters */}

      <section className="rounded-xl bg-white
        p-5 shadow-sm">

        <div className="mb-5 flex flex-wrap
          items-center justify-between gap-3">

          <h2 className="font-semibold
            text-[#31081F]">
            Income Filters
          </h2>

          <Button
            onClick={() => {
              setFilters(initialFilters);
              setSelectedId(null);
            }}
            className="bg-[#6B0F1A] text-white
              hover:bg-[#31081F]"
          >
            <RotateCcw size={17} />
            Reset Filters
          </Button>

        </div>

        <div className="grid grid-cols-1 gap-4
          sm:grid-cols-2 xl:grid-cols-3">

          <label className="space-y-2 text-sm">

            <span className="block">
              Search Transactions
            </span>

            <div className="relative">

              <Search
                size={18}
                className="absolute left-3 top-3
                  text-[#595959]"
              />

              <input
                className={`${inputClass} pl-10`}
                placeholder="Vendor or transaction ID..."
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

          <label className="space-y-2 text-sm">

            <span className="block">
              Influencer
            </span>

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

            <span className="block">
              Payment Status
            </span>

            <select
              className={inputClass}
              value={filters.status}
              onChange={(e) =>
                updateFilter(
                  "status",
                  e.target.value
                )
              }
            >
              <option value="All">
                All Statuses
              </option>
              <option>Successful</option>
              <option>Pending</option>
              <option>Failed</option>
              <option>Refunded</option>
            </select>

          </label>

          <label className="space-y-2 text-sm">

            <span className="block">
              Start Date
            </span>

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

            <span className="block">
              End Date
            </span>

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

        </div>

        {invalidDateRange && (
          <p
            role="alert"
            className="mt-4 text-sm text-red-600"
          >
            End date cannot be before start date.
          </p>
        )}

      </section>

      {/* Transaction history */}

      {!invalidDateRange && (

        <section className="rounded-xl bg-white
          p-5 shadow-sm">

          <h2 className="mb-5 text-xl font-semibold
            text-[#31081F]">
            Transaction History
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full whitespace-nowrap
              text-left text-sm">

              <thead className="bg-[#DCE0D9]">

                <tr>
                  <th className="p-4">Transaction ID</th>
                  <th className="p-4">Vendor</th>
                  <th className="p-4">Influencer</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Eligible Income</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Payment Status</th>
                  <th className="p-4">Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredRecords.map((record) => (

                  <tr
                    key={record.transactionId}
                    className="border-b
                      border-[#DCE0D9]
                      hover:bg-[#DCE0D9]/30"
                  >

                    <td className="p-4
                      font-medium text-[#6B0F1A]">
                      {record.transactionId}
                    </td>

                    <td className="p-4 font-medium">
                      {record.vendorName}
                    </td>

                    <td className="p-4">
                      {record.influencerName}
                    </td>

                    <td className="p-4">
                      {formatCurrency(
                        record.transactionAmount
                      )}
                    </td>

                    <td className="p-4
                      font-medium text-[#31081F]">
                      {formatCurrency(
                        record.eligibleAmount
                      )}
                    </td>

                    <td className="p-4">
                      {record.transactionDate}
                    </td>

                    <td className="p-4">

                      <span className={`rounded-full
                        px-3 py-1 text-xs font-medium
                        ${statusStyles[record.paymentStatus]}`}>

                        {record.paymentStatus}

                      </span>

                    </td>

                    <td className="p-4">

                      <button
                        type="button"
                        title="View Transaction"
                        aria-label={
                          `View ${record.transactionId}`
                        }
                        onClick={() =>
                          setSelectedId(
                            record.transactionId
                          )
                        }
                        className="text-[#6B0F1A]"
                      >
                        <Eye size={19} />
                      </button>

                    </td>

                  </tr>

                ))}

                {filteredRecords.length === 0 && (

                  <tr>
                    <td
                      colSpan={8}
                      className="p-10 text-center
                        text-[#595959]"
                    >
                      No matching transactions found.
                    </td>
                  </tr>

                )}

              </tbody>
            </table>

          </div>

          <p className="mt-4 text-xs text-[#595959]">

            Showing {filteredRecords.length} of{" "}
            {vendorIncomeMock.length} sample transactions.

          </p>

        </section>
      )}

      {/* Transaction details */}

      {selected && (

        <section className="rounded-xl bg-white
          p-6 shadow-sm">

          <div className="mb-6 flex items-center
            justify-between">

            <h2 className="text-xl font-semibold
              text-[#31081F]">
              Transaction Details
            </h2>

            <button
              type="button"
              aria-label="Close transaction details"
              onClick={() => setSelectedId(null)}
            >
              <X size={22} />
            </button>

          </div>

          <div className="grid gap-4
            text-sm sm:grid-cols-2">

            <p>
              <strong>Transaction ID:</strong>{" "}
              {selected.transactionId}
            </p>

            <p>
              <strong>Vendor ID:</strong>{" "}
              {selected.vendorId}
            </p>

            <p>
              <strong>Vendor:</strong>{" "}
              {selected.vendorName}
            </p>

            <p>
              <strong>Influencer ID:</strong>{" "}
              {selected.influencerId}
            </p>

            <p>
              <strong>Influencer:</strong>{" "}
              {selected.influencerName}
            </p>

            <p>
              <strong>Transaction Date:</strong>{" "}
              {selected.transactionDate}
            </p>

            <p>
              <strong>Payment Status:</strong>{" "}
              {selected.paymentStatus}
            </p>

            <p>
              <strong>Original Amount:</strong>{" "}
              {formatCurrency(
                selected.transactionAmount
              )}
            </p>

          </div>

          <div className="mt-6 rounded-xl
            bg-[#DCE0D9] p-5">

            <p className="text-sm text-[#595959]">
              Commission-Eligible Income
            </p>

            <h3 className="mt-2 text-2xl
              font-bold text-[#31081F]">

              {formatCurrency(
                selected.eligibleAmount
              )}

            </h3>

            <p className="mt-2 text-xs
              text-[#595959]">
              Eligibility is determined by the backend.
            </p>

          </div>

        </section>
      )}

    </div>
  );
}
