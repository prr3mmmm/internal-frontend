
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Plus,
  Search,
  Eye,
  Pencil,
  X,
  Info
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { canManage } from "@/constants/permissions";

import { influencerMock } from "@/constants/influencerMock";

import type {
  Influencer,
  InfluencerStatus
} from "@/constants/influencerMock";

const schema = z.object({
  name: z.string().trim().min(2, "Enter a valid name."),
  email: z.string().trim().email("Enter a valid email."),
  phone: z.string().trim().regex(
    /^[+]?[0-9]{7,15}$/,
    "Enter a valid phone number."
  ),
  platform: z.string().min(1, "Select a platform."),
  profile: z.string().trim().min(1, "Enter a social profile.")
});

type FormValues = z.infer<typeof schema>;

const emptyForm: FormValues = {
  name: "",
  email: "",
  phone: "",
  platform: "",
  profile: ""
};

const statuses: InfluencerStatus[] = [
  "Active",
  "Pending",
  "Inactive",
  "Rejected"
];

const statusStyles: Record<InfluencerStatus, string> = {
  Active: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Inactive: "bg-gray-100 text-gray-700",
  Rejected: "bg-red-100 text-red-700"
};

const inputClass =
  "h-11 w-full rounded-lg border border-[#808F85]/40 bg-white px-3 text-sm";

export default function Influencers() {
  const { user } = useAuth();

  const allowManage =
    !!user && canManage(user.role, "influencers");

  const [records, setRecords] =
    useState<Influencer[]>(influencerMock);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const [notice, setNotice] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyForm
  });

  const selected = records.find(
    (record) => record.id === selectedId
  );

  const filteredRecords = records.filter((record) => {
    const query = search.trim().toLowerCase();

    const matchesSearch = [
      record.name,
      record.email,
      record.platform,
      record.profile
    ].some((value) =>
      value.toLowerCase().includes(query)
    );

    return (
      matchesSearch &&
      (status === "All" || record.status === status)
    );
  });

  const openAddForm = () => {
    if (!allowManage) return;

    setEditingId(null);
    setSelectedId(null);
    reset(emptyForm);
    setFormOpen(true);
    setNotice("");
  };

  const openEditForm = (record: Influencer) => {
    if (!allowManage) return;

    setEditingId(record.id);
    setSelectedId(null);

    reset({
      name: record.name,
      email: record.email,
      phone: record.phone,
      platform: record.platform,
      profile: record.profile
    });

    setFormOpen(true);
    setNotice("");
  };

  const saveInfluencer = (values: FormValues) => {
    if (!allowManage) return;

    const duplicate = records.some(
      (record) =>
        record.id !== editingId &&
        record.email.toLowerCase() ===
          values.email.toLowerCase()
    );

    if (duplicate) {
      setError("email", {
        message: "This email already exists."
      });
      return;
    }

    const today = new Date()
      .toISOString()
      .slice(0, 10);

    if (editingId) {
      setRecords((previous) =>
        previous.map((record) =>
          record.id === editingId
            ? {
                ...record,
                ...values,
                updatedAt: today
              }
            : record
        )
      );

      setNotice("Sample influencer updated.");
    } else {
      // Temporary UI key, not a real backend ID.
      const newRecord: Influencer = {
        ...values,
        id: `preview-${crypto.randomUUID()}`,
        referralCode: null,
        status: "Pending",
        createdAt: today,
        updatedAt: today
      };

      setRecords((previous) => [
        newRecord,
        ...previous
      ]);

      setNotice("Sample influencer created.");
    }

    setFormOpen(false);
    reset(emptyForm);
    setEditingId(null);
  };

  const allowedTransitions: Record<
    InfluencerStatus,
    InfluencerStatus[]
  > = {
    Pending: ["Active", "Rejected"],
    Active: ["Inactive"],
    Inactive: ["Active"],
    Rejected: []
  };

  const changeStatus = (
    record: Influencer,
    newStatus: InfluencerStatus
  ) => {
    if (!allowManage) return;

    if (
      !allowedTransitions[record.status]
        .includes(newStatus)
    ) return;

    const confirmed = window.confirm(
      `Change ${record.name}'s status to ${newStatus}?`
    );

    if (!confirmed) return;

    setRecords((previous) =>
      previous.map((item) =>
        item.id === record.id
          ? {
              ...item,
              status: newStatus,
              updatedAt: new Date()
                .toISOString()
                .slice(0, 10)
            }
          : item
      )
    );

    setNotice(`Sample status changed to ${newStatus}.`);
  };

  const statistics = [
    { label: "Total", value: records.length },
    ...statuses.map((item) => ({
      label: item,
      value: records.filter(
        (record) => record.status === item
      ).length
    }))
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold
            text-[#31081F]">
            Influencers
          </h1>

          <p className="mt-2 text-sm text-[#595959]">
            Manage influencer profiles and accounts.
          </p>
        </div>

        {allowManage && (
          <Button
            type="button"
            onClick={openAddForm}
            className="bg-[#6B0F1A] text-white
              hover:bg-[#31081F]"
          >
            <Plus size={18} />
            Add Influencer
          </Button>
        )}

      </div>

      {/* Preview information */}

      <div className="flex items-center gap-3
        rounded-lg bg-white/70 p-4 text-sm">

        <Info size={20} className="shrink-0
          text-[#6B0F1A]" />

        Sample data only. Changes are temporary
        and are not saved to a database.

      </div>

      {notice && (
        <p role="status" className="rounded-lg
          bg-green-100 p-3 text-sm text-green-800">
          {notice}
        </p>
      )}

      {/* Summary cards */}

      <div className="grid grid-cols-2 gap-4
        lg:grid-cols-3 2xl:grid-cols-5">

        {statistics.map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-white
              p-5 shadow-sm"
          >
            <p className="text-sm text-[#595959]">
              {item.label}
            </p>

            <h2 className="mt-2 text-3xl
              font-bold text-[#31081F]">
              {item.value}
            </h2>
          </div>
        ))}

      </div>

      {/* Add and edit form */}

      {formOpen && allowManage && (

        <section className="rounded-xl bg-white
          p-6 shadow-sm">

          <div className="mb-6 flex items-center
            justify-between">

            <h2 className="text-xl font-semibold">
              {editingId
                ? "Edit Influencer"
                : "Add Influencer"}
            </h2>

            <button
              type="button"
              aria-label="Close form"
              onClick={() => setFormOpen(false)}
            >
              <X size={22} />
            </button>

          </div>

          <form
            noValidate
            onSubmit={handleSubmit(saveInfluencer)}
            className="grid gap-5 sm:grid-cols-2"
          >

            <label className="space-y-2 text-sm">
              <span className="block">
                Full Name
              </span>
              <input
                className={inputClass}
                {...register("name")}
              />
              <p className="text-red-600">
                {errors.name?.message}
              </p>
            </label>

            <label className="space-y-2 text-sm">
              <span className="block">Email</span>
              <input
                type="email"
                className={inputClass}
                {...register("email")}
              />
              <p className="text-red-600">
                {errors.email?.message}
              </p>
            </label>

            <label className="space-y-2 text-sm">
              <span className="block">
                Phone Number
              </span>
              <input
                type="tel"
                className={inputClass}
                {...register("phone")}
              />
              <p className="text-red-600">
                {errors.phone?.message}
              </p>
            </label>

            <label className="space-y-2 text-sm">
              <span className="block">
                Social Media Platform
              </span>

              <select
                className={inputClass}
                {...register("platform")}
              >
                <option value="">
                  Select Platform
                </option>
                <option>Instagram</option>
                <option>YouTube</option>
                <option>Facebook</option>
                <option>LinkedIn</option>
                <option>Other</option>
              </select>

              <p className="text-red-600">
                {errors.platform?.message}
              </p>
            </label>

            <label className="space-y-2 text-sm
              sm:col-span-2">

              <span className="block">
                Social Media Profile
              </span>

              <input
                placeholder="Username or profile URL"
                className={inputClass}
                {...register("profile")}
              />

              <p className="text-red-600">
                {errors.profile?.message}
              </p>

            </label>

            <div className="flex justify-end gap-3
              sm:col-span-2">

              <Button
                type="button"
                variant="outline"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="bg-[#6B0F1A] text-white
                  hover:bg-[#31081F]"
              >
                {editingId
                  ? "Save Changes"
                  : "Create Influencer"}
              </Button>

            </div>

          </form>
        </section>
      )}

      {/* Search and filter */}

      <section className="rounded-xl bg-white
        p-5 shadow-sm">

        <div className="mb-5 flex flex-col
          gap-3 sm:flex-row">

          <div className="relative flex-1">

            <Search size={18} className="absolute
              left-3 top-3 text-[#595959]" />

            <input
              aria-label="Search influencers"
              className={`${inputClass} pl-10`}
              placeholder="Search influencers..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <select
            aria-label="Filter by status"
            className={`${inputClass} sm:w-44`}
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option value="All">
              All Statuses
            </option>

            {statuses.map((item) => (
              <option key={item}>{item}</option>
            ))}

          </select>

        </div>

        {/* Influencer table */}

        <div className="w-full overflow-x-auto rounded-xl border bg-white">
  <table className="w-full text-sm">

            <thead className="bg-[#DCE0D9]">

              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Platform</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b
                    border-[#DCE0D9]
                    hover:bg-[#DCE0D9]/30"
                >

                  <td className="p-4 font-medium">
                    {record.name}
                  </td>

                  <td className="p-4">
                    {record.email}
                  </td>

                  <td className="p-4">
                    {record.platform}
                  </td>

                  <td className="p-4">
                    <span className={`rounded-full
                      px-3 py-1 text-xs font-medium
                      ${statusStyles[record.status]}`}>
                      {record.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex items-center
                      gap-3">

                      <button
                        type="button"
                        title="View profile"
                        aria-label={`View ${record.name}`}
                        onClick={() => {
                          setFormOpen(false);
                          setSelectedId(record.id);
                        }}
                      >
                        <Eye size={19} />
                      </button>

                      {allowManage && (
                        <button
                          type="button"
                          title="Edit influencer"
                          aria-label={`Edit ${record.name}`}
                          onClick={() =>
                            openEditForm(record)
                          }
                          className="text-[#6B0F1A]"
                        >
                          <Pencil size={18} />
                        </button>
                      )}

                    </div>
                  </td>

                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={5}
                    className="p-10 text-center
                    text-[#595959]">
                    No matching influencers found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        <p className="mt-4 text-xs text-[#595959]">
          Showing {filteredRecords.length} of{" "}
          {records.length} influencers
        </p>

      </section>

      {/* Influencer profile */}

      {selected && (

        <section className="rounded-xl bg-white
          p-6 shadow-sm">

          <div className="mb-5 flex items-center
            justify-between">

            <h2 className="text-xl font-semibold">
              {selected.name}
            </h2>

            <button
              type="button"
              aria-label="Close profile"
              onClick={() => setSelectedId(null)}
            >
              <X size={22} />
            </button>

          </div>

          <div className="grid gap-4
            text-sm sm:grid-cols-2">

            <p>
              <strong>Email:</strong> {selected.email}
            </p>

            <p>
              <strong>Phone:</strong> {selected.phone}
            </p>

            <p>
              <strong>Platform:</strong>{" "}
              {selected.platform}
            </p>

            <p>
              <strong>Profile:</strong>{" "}
              {selected.profile}
            </p>

            <p>
              <strong>Referral Code:</strong>{" "}
              {selected.referralCode ||
                "Pending backend generation"}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {selected.status}
            </p>

            <p>
              <strong>Created:</strong>{" "}
              {selected.createdAt}
            </p>

            <p>
              <strong>Updated:</strong>{" "}
              {selected.updatedAt}
            </p>

          </div>

          <p className="mt-5 text-sm text-[#595959]">
            Referral, commission and payout history
            will be connected to backend records.
          </p>

          {allowManage && (
            <div className="mt-6 flex flex-wrap gap-3">
              {allowedTransitions[selected.status]
                .map((item) => (
                  <Button
                    type="button"
                    key={item}
                    variant="outline"
                    onClick={() =>
                      changeStatus(selected, item)
                    }
                    className="border-[#808F85]
                      text-[#6B0F1A]"
                  >
                    {item === "Active"
                      ? selected.status === "Pending"
                        ? "Approve"
                        : "Activate"
                      : item === "Rejected"
                        ? "Reject"
                        : "Deactivate"}
                  </Button>
                ))}
            </div>
          )}

        </section>
      )}

    </div>
  );
}
