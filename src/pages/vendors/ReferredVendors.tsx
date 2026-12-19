
import { useState } from "react";

import {
  Store,
  ShieldCheck,
  Clock,
  CircleX,
  Search,
  Eye,
  X,
  Info,
  RotateCcw
} from "lucide-react";

import DashboardCard from "@/components/common/DashboardCard";
import { Button } from "@/components/ui/button";

import {
  referredVendorsMock
} from "@/constants/referredVendorsMock";

import type {
  ReferralStatus
} from "@/constants/referredVendorsMock";

const initialFilters = {
  search: "",
  influencer: "All",
  status: "All",
  startDate: "",
  endDate: ""
};

const inputClass =
  "h-11 w-full rounded-lg border border-[#808F85]/40 bg-white px-3 text-sm";

const statusStyles: Record<ReferralStatus, string> = {
  Verified: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Rejected: "bg-red-100 text-red-700"
};

export default function ReferredVendors() {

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
      referredVendorsMock.map(
        (record) => record.influencerName
      )
    )
  );

  // Filter vendor records.

  const filteredRecords = referredVendorsMock
    .filter((record) => {

      if (invalidDateRange) return false;

      const query =
        filters.search.trim().toLowerCase();

      const matchesSearch = [
        record.vendorName,
        record.vendorId,
        record.category,
        record.influencerName,
        record.referralCode
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      const matchesInfluencer =
        filters.influencer === "All" ||
        record.influencerName ===
          filters.influencer;

      const matchesStatus =
        filters.status === "All" ||
        record.status === filters.status;

      const matchesStart =
        !filters.startDate ||
        record.registrationDate >= filters.startDate;

      const matchesEnd =
        !filters.endDate ||
        record.registrationDate <= filters.endDate;

      return (
        matchesSearch &&
        matchesInfluencer &&
        matchesStatus &&
        matchesStart &&
        matchesEnd
      );
    })
    .sort((a, b) =>
      b.registrationDate.localeCompare(
        a.registrationDate
      )
    );

  const selected = filteredRecords.find(
    (record) => record.vendorId === selectedId
  );

  const statistics = [
    {
      title: "Total Vendor Records",
      value: filteredRecords.length,
      icon: Store,
      description: "Referral registration records"
    },
    {
      title: "Verified Vendors",
      value: filteredRecords.filter(
        (item) => item.status === "Verified"
      ).length,
      icon: ShieldCheck,
      description: "Verified referral attribution"
    },
    {
      title: "Pending Verification",
      value: filteredRecords.filter(
        (item) => item.status === "Pending"
      ).length,
      icon: Clock,
      description: "Awaiting backend verification"
    },
    {
      title: "Rejected Referrals",
      value: filteredRecords.filter(
        (item) => item.status === "Rejected"
      ).length,
      icon: CircleX,
      description: "Unsuccessful referral attribution"
    }
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div>
        <h1 className="text-3xl font-bold
          text-[#31081F]">
          Referred Vendors
        </h1>

        <p className="mt-2 text-sm text-[#595959]">
          Monitor vendor registrations and
          influencer referral attribution.
        </p>
      </div>

      {/* Development notice */}

      <div className="flex items-center gap-3
        rounded-xl bg-white/70 p-4 text-sm">

        <Info size={20}
          className="shrink-0 text-[#6B0F1A]" />

        Sample vendor records only. Registration
        and verification are handled by the backend.

      </div>

      {/* Statistics cards */}

      {!invalidDateRange && (
        <div className="grid grid-cols-1 gap-4
          sm:grid-cols-2 2xl:grid-cols-4">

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
            Vendor Filters
          </h2>

          <Button
            onClick={() => {
              setFilters(initialFilters);
              setSelectedId(null);
            }}
            className="bg-[#6B0F1A] text-white
              hover:bg-[#31081F]"
          >
            <RotateCcw size={16} />
            Reset Filters
          </Button>

        </div>

        <div className="grid grid-cols-1 gap-4
          sm:grid-cols-2 xl:grid-cols-3">

          <label className="space-y-2 text-sm">
            <span className="block">
              Search Vendor
            </span>

            <div className="relative">

              <Search size={18}
                className="absolute left-3 top-3
                  text-[#595959]" />

              <input
                placeholder="Name, ID or referral code..."
                value={filters.search}
                onChange={(e) =>
                  updateFilter(
                    "search",
                    e.target.value
                  )
                }
                className={`${inputClass} pl-10`}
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
              Referral Status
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
              <option value="All">All Statuses</option>
              <option>Verified</option>
              <option>Pending</option>
              <option>Rejected</option>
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
          <p role="alert" className="mt-4
            text-sm text-red-600">
            End date cannot be before start date.
          </p>
        )}

      </section>

      {/* Vendor listing table */}

      {!invalidDateRange && (

        <section className="rounded-xl bg-white
          p-5 shadow-sm">

          <h2 className="mb-5 text-xl font-semibold
            text-[#31081F]">
            Vendor Records
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full whitespace-nowrap
              text-left text-sm">

              <thead className="bg-[#DCE0D9]">

                <tr>
                  <th className="p-4">Vendor ID</th>
                  <th className="p-4">Vendor Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Influencer</th>
                  <th className="p-4">Referral Code</th>
                  <th className="p-4">Registered</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredRecords.map((record) => (

                  <tr
                    key={record.vendorId}
                    className="border-b border-[#DCE0D9]
                      hover:bg-[#DCE0D9]/30"
                  >

                    <td className="p-4">
                      {record.vendorId}
                    </td>

                    <td className="p-4 font-medium">
                      {record.vendorName}
                    </td>

                    <td className="p-4">
                      {record.category}
                    </td>

                    <td className="p-4">
                      {record.influencerName}
                    </td>

                    <td className="p-4 text-[#6B0F1A]">
                      {record.referralCode}
                    </td>

                    <td className="p-4">
                      {record.registrationDate}
                    </td>

                    <td className="p-4">

                      <span className={`rounded-full
                        px-3 py-1 text-xs font-medium
                        ${statusStyles[record.status]}`}>
                        {record.status}
                      </span>

                    </td>

                    <td className="p-4">

                      <button
                        type="button"
                        title="View vendor"
                        aria-label={`View ${record.vendorName}`}
                        onClick={() =>
                          setSelectedId(record.vendorId)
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
                      No matching vendor records found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>

          <p className="mt-4 text-xs text-[#595959]">
            Showing {filteredRecords.length} of{" "}
            {referredVendorsMock.length} sample records
          </p>

        </section>
      )}

      {/* Vendor details */}

      {selected && (

        <section className="rounded-xl bg-white
          p-6 shadow-sm">

          <div className="mb-6 flex items-center
            justify-between">

            <h2 className="text-xl font-semibold
              text-[#31081F]">
              Vendor Details
            </h2>

            <button
              type="button"
              aria-label="Close vendor details"
              onClick={() => setSelectedId(null)}
            >
              <X size={22} />
            </button>

          </div>

          <div className="grid gap-4 text-sm
            sm:grid-cols-2">

            <p>
              <strong>Vendor ID:</strong>{" "}
              {selected.vendorId}
            </p>

            <p>
              <strong>Vendor Name:</strong>{" "}
              {selected.vendorName}
            </p>

            <p>
              <strong>Category:</strong>{" "}
              {selected.category}
            </p>

            <p>
              <strong>Influencer ID:</strong>{" "}
              {selected.influencerId}
            </p>

            <p>
              <strong>Referred By:</strong>{" "}
              {selected.influencerName}
            </p>

            <p>
              <strong>Referral Code:</strong>{" "}
              {selected.referralCode}
            </p>

            <p>
              <strong>Registration Date:</strong>{" "}
              {selected.registrationDate}
            </p>

            <p>
              <strong>Referral Status:</strong>{" "}
              {selected.status}
            </p>

          </div>

          <div className="mt-6 rounded-lg
            bg-[#DCE0D9] p-4 text-sm">

            Verification and attribution details
            are read-only. Changes require an
            approved backend workflow.

          </div>

        </section>
      )}

    </div>
  );
}
