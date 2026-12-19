
import { useState } from "react";

import {
  Plus,
  Search,
  Copy,
  Eye,
  Link2,
  CircleCheck,
  MousePointerClick,
  Store,
  Info,
  X
} from "lucide-react";

import { Button } from "@/components/ui/button";
import DashboardCard from "@/components/common/DashboardCard";

import { useAuth } from "@/context/AuthContext";
import { canManage } from "@/constants/permissions";
import { influencerMock } from "@/constants/influencerMock";

import {
  referralLinksMock,
  previewResponses
} from "@/constants/referralLinksMock";

import type {
  ReferralLink
} from "@/constants/referralLinksMock";

import {
  formatNumber
} from "@/constants/dashboardMock";

const inputClass =
  "h-11 w-full rounded-lg border border-[#808F85]/40 bg-white px-3 text-sm";

export default function ReferralLinks() {

  const { user } = useAuth();

  const allowManage =
    !!user && canManage(
      user.role,
      "referralLinks"
    );

  const [records, setRecords] =
    useState<ReferralLink[]>(referralLinksMock);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [formOpen, setFormOpen] = useState(false);

  const [influencerId, setInfluencerId] =
    useState("");

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  // Find influencers eligible for the demo.

  const availableInfluencers =
    influencerMock.filter(
      (influencer) =>
        influencer.status === "Active" &&
        !!previewResponses[influencer.id] &&
        !records.some(
          (record) =>
            record.influencerId === influencer.id
        )
    );

  const filteredRecords = records.filter(
    (record) => {

      const query = search.trim().toLowerCase();

      const matchesSearch = [
        record.influencerName,
        record.referralCode,
        record.referralUrl
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      const matchesStatus =
        status === "All" ||
        record.status === status;

      return matchesSearch && matchesStatus;
    }
  );

  const selected = records.find(
    (record) => record.id === selectedId
  );

  // Generate a sample link using a mock response.

  const generateLink = () => {

    if (!allowManage) return;

    setError("");
    setNotice("");

    const eligible = availableInfluencers.some(
      (item) => item.id === influencerId
    );

    const response =
      previewResponses[influencerId];

    if (!eligible || !response) {
      setError(
        "Please select an eligible influencer."
      );
      return;
    }

    setRecords((previous) => [
      ...previous,
      { ...response }
    ]);

    setSelectedId(response.id);
    setFormOpen(false);
    setInfluencerId("");

    setNotice(
      "Sample referral link created successfully."
    );
  };

  // Copy referral URL.

  const copyLink = async (url: string) => {

    setNotice("");
    setError("");

    try {
      await navigator.clipboard.writeText(url);

      setNotice(
        "Referral URL copied to clipboard."
      );

    } catch {
      setError(
        "Unable to copy automatically. Select and copy the URL from the details section."
      );
    }
  };

  // Activate or deactivate a referral link.

  const toggleStatus = (record: ReferralLink) => {

    if (!allowManage) return;

    const newStatus =
      record.status === "Active"
        ? "Inactive"
        : "Active";

    const confirmed = window.confirm(
      `Change this referral link to ${newStatus}?`
    );

    if (!confirmed) return;

    setRecords((previous) =>
      previous.map((item) =>
        item.id === record.id
          ? { ...item, status: newStatus }
          : item
      )
    );

    setError("");
    setNotice(`Sample link is now ${newStatus}.`);
  };

  const totalClicks = records.reduce(
    (sum, record) => sum + record.clicks,
    0
  );

  const totalVendors = records.reduce(
    (sum, record) => sum + record.referredVendors,
    0
  );

  const statistics = [
    {
      title: "Total Links",
      value: records.length,
      icon: Link2,
      description: "Total referral links"
    },
    {
      title: "Active Links",
      value: records.filter(
        (item) => item.status === "Active"
      ).length,
      icon: CircleCheck,
      description: "Currently active links"
    },
    {
      title: "Total Clicks",
      value: formatNumber(totalClicks),
      icon: MousePointerClick,
      description: "Recorded referral visits"
    },
    {
      title: "Referred Vendors",
      value: formatNumber(totalVendors),
      icon: Store,
      description: "Verified vendor registrations"
    }
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold
            text-[#31081F]">
            Referral Links
          </h1>

          <p className="mt-2 text-sm text-[#595959]">
            Manage and monitor influencer referral links.
          </p>
        </div>

        {allowManage && (
          <Button
            onClick={() => {
              setFormOpen(true);
              setSelectedId(null);
              setInfluencerId("");
              setError("");
              setNotice("");
            }}
            className="bg-[#6B0F1A] text-white
              hover:bg-[#31081F]"
          >
            <Plus size={18} />
            Generate Link
          </Button>
        )}

      </div>

      {/* Development notice */}

      <div className="flex items-center gap-3
        rounded-xl bg-white/70 p-4 text-sm">

        <Info size={20}
          className="shrink-0 text-[#6B0F1A]" />

        Development preview. Referral URLs and
        statistics are sample data only.

      </div>

      {notice && (
        <p role="status" className="rounded-lg
          bg-green-100 p-3 text-sm text-green-800">
          {notice}
        </p>
      )}

      {error && (
        <p role="alert" className="rounded-lg
          bg-red-100 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Statistics cards */}

      <div className="grid grid-cols-1 gap-4
        sm:grid-cols-2 2xl:grid-cols-4">

        {statistics.map((card) => (
          <DashboardCard
            key={card.title}
            {...card}
          />
        ))}

      </div>

      {/* Generate referral link form */}

      {formOpen && allowManage && (

        <section className="rounded-xl bg-white
          p-6 shadow-sm">

          <div className="mb-5 flex items-center
            justify-between">

            <h2 className="text-xl font-semibold">
              Generate Referral Link
            </h2>

            <button
              type="button"
              aria-label="Close form"
              onClick={() => setFormOpen(false)}
            >
              <X size={22} />
            </button>

          </div>

          <label className="block space-y-2 text-sm">

            <span className="block">
              Select Influencer
            </span>

            <select
              className={inputClass}
              value={influencerId}
              onChange={(e) =>
                setInfluencerId(e.target.value)
              }
            >
              <option value="">
                Choose an influencer
              </option>

              {availableInfluencers.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.name}
                </option>
              ))}

            </select>

          </label>

          <p className="mt-3 text-sm text-[#595959]">
            The unique referral URL will be supplied
            by the backend. This form simulates that
            response.
          </p>

          {availableInfluencers.length === 0 && (
            <p className="mt-3 text-sm text-[#6B0F1A]">
              No eligible sample influencers remaining.
            </p>
          )}

          <div className="mt-6 flex justify-end gap-3">

            <Button
              variant="outline"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>

            <Button
              disabled={!influencerId}
              onClick={generateLink}
              className="bg-[#6B0F1A] text-white"
            >
              Generate Sample Link
            </Button>

          </div>

        </section>
      )}

      {/* Search and referral links table */}

      <section className="rounded-xl bg-white
        p-5 shadow-sm">

        <div className="mb-5 flex flex-col gap-3
          sm:flex-row">

          <div className="relative flex-1">

            <Search size={18} className="absolute
              left-3 top-3 text-[#595959]" />

            <input
              aria-label="Search referral links"
              placeholder="Search by name or code..."
              className={`${inputClass} pl-10`}
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <select
            aria-label="Filter referral status"
            className={`${inputClass} sm:w-44`}
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option value="All">All Statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full whitespace-nowrap
            text-left text-sm">

            <thead className="bg-[#DCE0D9]">

              <tr>
                <th className="p-4">Influencer</th>
                <th className="p-4">Referral Code</th>
                <th className="p-4">Clicks</th>
                <th className="p-4">Vendors</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredRecords.map((record) => (

                <tr
                  key={record.id}
                  className="border-b border-[#DCE0D9]
                    hover:bg-[#DCE0D9]/40"
                >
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
                    {formatNumber(
                      record.referredVendors
                    )}
                  </td>

                  <td className="p-4">

                    <span className={`rounded-full
                      px-3 py-1 text-xs font-medium ${
                        record.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}>
                      {record.status}
                    </span>

                  </td>

                  <td className="p-4">

                    <div className="flex items-center
                      gap-3">

                      <button
                        type="button"
                        title="View referral link"
                        aria-label={`View ${record.referralCode}`}
                        onClick={() => {
                          setFormOpen(false);
                          setSelectedId(record.id);
                        }}
                      >
                        <Eye size={19} />
                      </button>

                      <button
                        type="button"
                        title="Copy referral URL"
                        aria-label={`Copy ${record.referralCode}`}
                        onClick={() => {
                          setSelectedId(record.id);
                          void copyLink(record.referralUrl);
                        }}
                        className="text-[#6B0F1A]"
                      >
                        <Copy size={18} />
                      </button>

                    </div>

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
                    No matching referral links found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-[#595959]">
          Showing {filteredRecords.length} of{" "}
          {records.length} referral links
        </p>

      </section>

      {/* Referral link details */}

      {selected && (

        <section className="rounded-xl bg-white
          p-6 shadow-sm">

          <div className="mb-5 flex items-center
            justify-between">

            <h2 className="text-xl font-semibold">
              Referral Link Details
            </h2>

            <button
              type="button"
              aria-label="Close details"
              onClick={() => setSelectedId(null)}
            >
              <X size={22} />
            </button>

          </div>

          <div className="grid gap-4
            text-sm sm:grid-cols-2">

            <p>
              <strong>Influencer:</strong>{" "}
              {selected.influencerName}
            </p>

            <p>
              <strong>Referral Code:</strong>{" "}
              {selected.referralCode}
            </p>

            <p>
              <strong>Total Clicks:</strong>{" "}
              {formatNumber(selected.clicks)}
            </p>

            <p>
              <strong>Referred Vendors:</strong>{" "}
              {formatNumber(selected.referredVendors)}
            </p>

            <p>
              <strong>Created Date:</strong>{" "}
              {selected.createdAt}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {selected.status}
            </p>

          </div>

          <label className="mt-6 block text-sm
            font-medium">
            Referral URL (sample)
          </label>

          <div className="mt-2 flex flex-wrap gap-3">

            <input
              aria-label="Referral URL"
              readOnly
              value={selected.referralUrl}
              className={`${inputClass} flex-1`}
            />

            <Button
              onClick={() =>
                void copyLink(selected.referralUrl)
              }
              className="bg-[#6B0F1A] text-white"
            >
              <Copy size={18} />
              Copy Link
            </Button>

          </div>

          {allowManage && (
            <Button
              variant="outline"
              onClick={() => toggleStatus(selected)}
              className="mt-5 border-[#808F85]
                text-[#6B0F1A]"
            >
              {selected.status === "Active"
                ? "Deactivate Link"
                : "Activate Link"}
            </Button>
          )}

        </section>
      )}

    </div>
  );
}
