import { useState } from "react";
import {
  commissionsMock,
  type CommissionStatus,
} from "@/constants/commissionsMock";

import { useAuth } from "@/context/AuthContext";
import { canManage } from "@/constants/permissions";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);

export default function Commissions() {
  const { user } = useAuth();

  const editable = user
    ? canManage(user.role, "commissions")
    : false;

  const [records, setRecords] =
    useState(commissionsMock);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = records.filter((item) => {
    const query = search.toLowerCase();

    const matchesSearch = [
      item.id,
      item.influencerName,
      item.vendorName,
      item.transactionId,
    ].some((value) =>
      value.toLowerCase().includes(query)
    );

    return (
      matchesSearch &&
      (status === "All" || item.status === status)
    );
  });

  const totalByStatus = (
    selectedStatus: CommissionStatus
  ) =>
    records
      .filter((item) => item.status === selectedStatus)
      .reduce((sum, item) => sum + item.amount, 0);

  const updateStatus = (
    id: string,
    nextStatus: CommissionStatus
  ) => {
    if (!editable) return;

    const record = records.find(
      (item) => item.id === id
    );

    if (!record) return;

    const valid =
      (record.status === "Pending" &&
        nextStatus === "Under Review") ||
      (record.status === "Under Review" &&
        ["Approved", "Rejected"].includes(nextStatus));

    if (!valid) return;

    if (!window.confirm(
      `Change ${id} status to ${nextStatus}?`
    )) return;

    setRecords((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus }
          : item
      )
    );
  };

  const cards = [
    {
      title: "Pending Commission",
      value: totalByStatus("Pending"),
    },
    {
      title: "Under Review",
      value: totalByStatus("Under Review"),
    },
    {
      title: "Approved Commission",
      value: totalByStatus("Approved"),
    },
    {
      title: "Paid Commission",
      value: totalByStatus("Paid"),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#31081F]">
          Commission Management
        </h1>

        <p className="text-sm text-[#595959]">
          Review and manage influencer commissions.
        </p>

        <p className="mt-2 text-xs text-[#595959]">
          Preview data only. Changes are not saved
          to the backend.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-[#595959]">
              {card.title}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#31081F]">
              {currency(card.value)}
            </h2>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          placeholder="Search commissions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border bg-white px-4 py-2"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border bg-white px-4 py-2"
        >
          {[
            "All",
            "Pending",
            "Under Review",
            "Approved",
            "Rejected",
            "Paid",
            "Reversed",
          ].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#31081F] text-white">
            <tr>
              {[
                "Commission ID",
                "Influencer",
                "Vendor",
                "Transaction",
                "Eligible Income",
                "Rate",
                "Commission",
                "Date",
                "Status",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="whitespace-nowrap px-4 py-3"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filtered.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{item.id}</td>

                <td className="p-4">
                  {item.influencerName}
                </td>

                <td className="p-4">
                  {item.vendorName}
                </td>

                <td className="p-4">
                  {item.transactionId}
                </td>

                <td className="p-4">
                  {currency(item.eligibleIncome)}
                </td>

                <td className="p-4">{item.rate}%</td>

                <td className="p-4 font-semibold">
                  {currency(item.amount)}
                </td>

                <td className="p-4">{item.date}</td>

                <td className="p-4">
                  <span className="rounded-full bg-[#DCE0D9] px-3 py-1 text-xs font-medium">
                    {item.status}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex gap-2">
                    {editable &&
                      item.status === "Pending" && (
                        <button
                          onClick={() =>
                            updateStatus(
                              item.id,
                              "Under Review"
                            )
                          }
                          className="rounded bg-[#6B0F1A] px-3 py-1 text-white"
                        >
                          Review
                        </button>
                      )}

                    {editable &&
                      item.status === "Under Review" && (
                        <>
                          <button
                            onClick={() =>
                              updateStatus(
                                item.id,
                                "Approved"
                              )
                            }
                            className="rounded bg-green-700 px-3 py-1 text-white"
                          >
                            Approve
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(
                                item.id,
                                "Rejected"
                              )
                            }
                            className="rounded bg-red-700 px-3 py-1 text-white"
                          >
                            Reject
                          </button>
                        </>
                      )}
                  </div>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={10}
                  className="p-8 text-center text-gray-500"
                >
                  No commission records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}