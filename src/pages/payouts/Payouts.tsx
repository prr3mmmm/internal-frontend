import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  payoutsMock,
  eligibleCommissionsMock,
  type PayoutStatus,
} from "@/constants/payoutsMock";

import { canManage } from "@/constants/permissions";

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);

const nextActions: Partial<
  Record<PayoutStatus, PayoutStatus[]>
> = {
  Requested: ["Under Review"],
  "Under Review": ["Approved", "Rejected"],
};

export default function Payouts() {
  const { user } = useAuth();

  const editable = user
    ? canManage(user.role, "payouts")
    : false;

  const [records, setRecords] = useState(payoutsMock);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState("");

  const available = eligibleCommissionsMock.filter(
    (commission) =>
      !records.some(
        (record) =>
          record.commissionId === commission.id
      )
  );

  const filtered = records.filter((item) => {
    const query = search.toLowerCase();

    return (
      [
        item.id,
        item.influencerName,
        item.commissionId,
        item.reference,
      ].some((value) =>
        value.toLowerCase().includes(query)
      ) &&
      (status === "All" || item.status === status)
    );
  });

  const total = (...statuses: PayoutStatus[]) =>
    records
      .filter((item) => statuses.includes(item.status))
      .reduce((sum, item) => sum + item.amount, 0);

  const cards = [
    {
      title: "Pending Payouts",
      value: total("Requested", "Under Review"),
    },
    {
      title: "Approved Payouts",
      value: total("Approved"),
    },
    {
      title: "Processing Payouts",
      value: total("Processing"),
    },
    {
      title: "Paid Payouts",
      value: total("Paid"),
    },
  ];

  const createPayout = () => {
    if (!editable) return;

    const commission = available.find(
      (item) => item.id === selected
    );

    if (!commission) return;

    if (!window.confirm("Create this payout request?"))
      return;

    setRecords((previous) => [
      ...previous,
      {
        id: `DEMO-PAY-${crypto.randomUUID()}`,
        commissionId: commission.id,
        influencerId: commission.influencerId,
        influencerName: commission.influencerName,
        amount: commission.amount,
        status: "Requested",
        requestDate: new Date().toISOString().slice(0, 10),
        paymentDate: "",
        reference: "",
      },
    ]);

    setSelected("");
  };

  const updateStatus = (
    id: string,
    nextStatus: PayoutStatus
  ) => {
    if (!editable) return;

    const record = records.find(
      (item) => item.id === id
    );

    if (
      !record ||
      !nextActions[record.status]?.includes(nextStatus)
    )
      return;

    if (
      !window.confirm(
        `Change payout status to ${nextStatus}?`
      )
    )
      return;

    setRecords((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus }
          : item
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#31081F]">
          Payout Management
        </h1>

        <p className="text-sm text-[#595959]">
          Review and manage influencer payout requests.
        </p>

        <p className="mt-2 text-xs text-[#595959]">
          Preview mode — no actual payments are processed.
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

      {editable && (
        <div className="rounded-xl border bg-white p-5">
          <h2 className="mb-3 font-semibold text-[#31081F]">
            Create Payout Request
          </h2>

          <div className="flex flex-wrap gap-3">
            <select
              value={selected}
              onChange={(e) =>
                setSelected(e.target.value)
              }
              className="rounded-lg border px-4 py-2"
            >
              <option value="">
                Select approved commission
              </option>

              {available.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.influencerName} -{" "}
                  {currency(item.amount)}
                </option>
              ))}
            </select>

            <button
              disabled={!selected}
              onClick={createPayout}
              className="rounded-lg bg-[#6B0F1A] px-4 py-2 text-white disabled:opacity-50"
            >
              Create Request
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <input
          placeholder="Search payouts..."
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
            "Requested",
            "Under Review",
            "Approved",
            "Processing",
            "Paid",
            "Failed",
            "Rejected",
          ].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#31081F] text-white">
            <tr>
              {[
                "Payout ID",
                "Commission ID",
                "Influencer",
                "Amount",
                "Requested Date",
                "Payment Date",
                "Reference",
                "Status",
                "Actions",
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
            {filtered.map((item) => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">{item.id}</td>
                <td className="p-4">
                  {item.commissionId}
                </td>
                <td className="p-4">
                  {item.influencerName}
                </td>
                <td className="p-4 font-semibold">
                  {currency(item.amount)}
                </td>
                <td className="p-4">
                  {item.requestDate}
                </td>
                <td className="p-4">
                  {item.paymentDate || "—"}
                </td>
                <td className="p-4">
                  {item.reference || "—"}
                </td>
                <td className="p-4">
                  <span className="rounded-full bg-[#DCE0D9] px-3 py-1 text-xs">
                    {item.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    {editable &&
                      nextActions[item.status]?.map(
                        (action) => (
                          <button
                            key={action}
                            onClick={() =>
                              updateStatus(item.id, action)
                            }
                            className="rounded bg-[#6B0F1A] px-3 py-1 text-white"
                          >
                            {action === "Under Review"
                              ? "Review"
                              : action === "Approved"
                              ? "Approve"
                              : "Reject"}
                          </button>
                        )
                      )}
                  </div>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="p-8 text-center text-gray-500"
                >
                  No payout records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}