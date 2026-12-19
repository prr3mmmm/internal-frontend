
import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Percent,
  CircleCheck,
  CircleX,
  Plus,
  Pencil,
  X,
  History,
  Info
} from "lucide-react";

import DashboardCard from "@/components/common/DashboardCard";
import { Button } from "@/components/ui/button";

import { useAuth } from "@/context/AuthContext";
import { canManage } from "@/constants/permissions";
import { influencerMock } from "@/constants/influencerMock";

import {
  commissionRulesMock
} from "@/constants/commissionRulesMock";

import type {
  CommissionRule
} from "@/constants/commissionRulesMock";

// Form validation.

const schema = z.object({
  name: z.string().trim()
    .min(2, "Enter a rule name."),

  influencerId: z.string()
    .min(1, "Select an influencer or general rule."),

  percentage: z.string()
    .trim()
    .regex(
      /^\d+(\.\d{1,2})?$/,
      "Enter a valid percentage."
    )
    .refine(
      (value) =>
        Number(value) >= 0 &&
        Number(value) <= 100,
      "Percentage must be between 0 and 100."
    ),

  effectiveFrom: z.string()
    .min(1, "Select a start date."),

  effectiveTo: z.string()

}).refine(
  (values) =>
    !values.effectiveTo ||
    values.effectiveTo >= values.effectiveFrom,
  {
    path: ["effectiveTo"],
    message: "End date cannot be before start date."
  }
);

type FormValues = z.infer<typeof schema>;

const emptyForm: FormValues = {
  name: "",
  influencerId: "All",
  percentage: "",
  effectiveFrom: "",
  effectiveTo: ""
};

const inputClass =
  "h-11 w-full rounded-lg border border-[#808F85]/40 bg-white px-3 text-sm";

export default function CommissionRules() {

  const { user } = useAuth();

  const allowManage =
    !!user &&
    canManage(user.role, "commissionRules");

  const [rules, setRules] =
    useState<CommissionRule[]>(commissionRulesMock);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");

  const [formOpen, setFormOpen] =
    useState(false);

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [notice, setNotice] = useState("");
  const [error, setErrorMessage] = useState("");

  const [history, setHistory] =
    useState<string[]>([]);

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

  // Get influencer display name.

  const getInfluencerName = (id: string) => {
    if (id === "All") return "All Influencers";

    return influencerMock.find(
      (item) => item.id === id
    )?.name || id;
  };

  // Filter existing rules.

  const filteredRules = rules.filter((rule) => {

    const query = search.trim().toLowerCase();

    const matchesSearch = [
      rule.id,
      rule.name,
      getInfluencerName(rule.influencerId)
    ].some((value) =>
      value.toLowerCase().includes(query)
    );

    const matchesStatus =
      statusFilter === "All" ||
      rule.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statistics = [
    {
      title: "Total Rules",
      value: rules.length,
      icon: Percent,
      description: "Configured commission rules"
    },
    {
      title: "Active Rules",
      value: rules.filter(
        (item) => item.status === "Active"
      ).length,
      icon: CircleCheck,
      description: "Rules marked active"
    },
    {
      title: "Inactive Rules",
      value: rules.filter(
        (item) => item.status === "Inactive"
      ).length,
      icon: CircleX,
      description: "Rules marked inactive"
    }
  ];

  // Prevent overlapping active rules
  // for the same influencer or general scope.

  const hasOverlap = (
    candidate: CommissionRule
  ) => {

    if (candidate.status !== "Active") {
      return false;
    }

    return rules.some((rule) =>
      rule.id !== candidate.id &&
      rule.status === "Active" &&
      rule.influencerId === candidate.influencerId &&
      candidate.effectiveFrom <=
        (rule.effectiveTo || "9999-12-31") &&
      rule.effectiveFrom <=
        (candidate.effectiveTo || "9999-12-31")
    );
  };

  const addHistory = (message: string) => {
    const timestamp =
      new Date().toLocaleString("en-IN");

    setHistory((previous) => [
      `${timestamp} — ${message}`,
      ...previous
    ]);
  };

  // Open create form.

  const openCreateForm = () => {
    if (!allowManage) return;

    setEditingId(null);
    reset(emptyForm);
    setFormOpen(true);
    setNotice("");
    setErrorMessage("");
  };

  // Open edit form.

  const openEditForm = (rule: CommissionRule) => {
    if (!allowManage) return;

    setEditingId(rule.id);

    reset({
      name: rule.name,
      influencerId: rule.influencerId,
      percentage: String(rule.percentage),
      effectiveFrom: rule.effectiveFrom,
      effectiveTo: rule.effectiveTo
    });

    setFormOpen(true);
    setNotice("");
    setErrorMessage("");
  };

  // Save a sample commission rule.

  const saveRule = (values: FormValues) => {

    if (!allowManage) return;

    const existingRule = rules.find(
      (rule) => rule.id === editingId
    );

    const candidate: CommissionRule = {
      id: existingRule?.id ||
        `preview-${crypto.randomUUID()}`,

      name: values.name,
      influencerId: values.influencerId,
      percentage: Number(values.percentage),
      effectiveFrom: values.effectiveFrom,
      effectiveTo: values.effectiveTo,

      // New rules begin inactive.
      status: existingRule?.status || "Inactive"
    };

    if (hasOverlap(candidate)) {
      setError("effectiveFrom", {
        message:
          "An overlapping active rule exists for this scope."
      });

      return;
    }

    if (existingRule) {

      const confirmed = window.confirm(
        "Update this sample commission rule?"
      );

      if (!confirmed) return;

      setRules((previous) =>
        previous.map((rule) =>
          rule.id === candidate.id
            ? candidate
            : rule
        )
      );

      addHistory(`Updated ${candidate.name}`);
      setNotice("Sample commission rule updated.");

    } else {

      setRules((previous) => [
        candidate,
        ...previous
      ]);

      addHistory(`Created ${candidate.name}`);
      setNotice("Sample commission rule created.");

    }

    setFormOpen(false);
    setEditingId(null);
    setErrorMessage("");
    reset(emptyForm);
  };

  // Activate or deactivate a sample rule.

  const toggleStatus = (rule: CommissionRule) => {

    if (!allowManage) return;

    setNotice("");
    setErrorMessage("");

    const candidate: CommissionRule = {
      ...rule,
      status:
        rule.status === "Active"
          ? "Inactive"
          : "Active"
    };

    if (hasOverlap(candidate)) {
      setErrorMessage(
        "Cannot activate: an overlapping rule exists for the same scope."
      );
      return;
    }

    const confirmed = window.confirm(
      `Change ${rule.name} to ${candidate.status}?`
    );

    if (!confirmed) return;

    setRules((previous) =>
      previous.map((item) =>
        item.id === rule.id
          ? candidate
          : item
      )
    );

    addHistory(
      `${rule.name} changed to ${candidate.status}`
    );

    setNotice(
      `Sample rule is now ${candidate.status}.`
    );
  };

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <div className="flex flex-wrap items-center
        justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold
            text-[#31081F]">
            Commission Rules
          </h1>

          <p className="mt-2 text-sm text-[#595959]">
            Configure commission percentages
            and effective dates.
          </p>
        </div>

        {allowManage && (
          <Button
            onClick={openCreateForm}
            className="bg-[#6B0F1A] text-white
              hover:bg-[#31081F]"
          >
            <Plus size={18} />
            Create Rule
          </Button>
        )}

      </div>

      {/* Development notice */}

      <div className="flex items-center gap-3
        rounded-xl bg-white/70 p-4 text-sm">

        <Info size={20}
          className="shrink-0 text-[#6B0F1A]" />

        Development preview. These rules do not
        calculate or change actual commissions.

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
        sm:grid-cols-2 xl:grid-cols-3">

        {statistics.map((card) => (
          <DashboardCard
            key={card.title}
            {...card}
          />
        ))}

      </div>

      {/* Create and edit form */}

      {formOpen && allowManage && (

        <section className="rounded-xl bg-white
          p-6 shadow-sm">

          <div className="mb-6 flex items-center
            justify-between">

            <h2 className="text-xl font-semibold">

              {editingId
                ? "Edit Commission Rule"
                : "Create Commission Rule"}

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
            onSubmit={handleSubmit(saveRule)}
            className="grid gap-5 sm:grid-cols-2"
          >

            <label className="space-y-2 text-sm">

              <span className="block">Rule Name</span>

              <input
                className={inputClass}
                placeholder="Enter rule name"
                {...register("name")}
              />

              <p className="text-red-600">
                {errors.name?.message}
              </p>

            </label>

            <label className="space-y-2 text-sm">

              <span className="block">
                Applicable Influencer
              </span>

              <select
                className={inputClass}
                {...register("influencerId")}
              >

                <option value="All">
                  All Influencers — General Rule
                </option>

                {influencerMock.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.name}
                  </option>
                ))}

              </select>

              <p className="text-red-600">
                {errors.influencerId?.message}
              </p>

            </label>

            <label className="space-y-2 text-sm">

              <span className="block">
                Commission Percentage (%)
              </span>

              <input
                type="number"
                min="0"
                max="100"
                step="0.01"
                className={inputClass}
                placeholder="Example: 10"
                {...register("percentage")}
              />

              <p className="text-red-600">
                {errors.percentage?.message}
              </p>

            </label>

            <label className="space-y-2 text-sm">

              <span className="block">
                Effective From
              </span>

              <input
                type="date"
                className={inputClass}
                {...register("effectiveFrom")}
              />

              <p className="text-red-600">
                {errors.effectiveFrom?.message}
              </p>

            </label>

            <label className="space-y-2 text-sm">

              <span className="block">
                Effective To (Optional)
              </span>

              <input
                type="date"
                className={inputClass}
                {...register("effectiveTo")}
              />

              <p className="text-red-600">
                {errors.effectiveTo?.message}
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
                  : "Create Rule"}

              </Button>

            </div>

          </form>

        </section>
      )}

      {/* Rules table */}

      <section className="rounded-xl bg-white
        p-5 shadow-sm">

        <div className="mb-5 flex flex-col
          gap-3 sm:flex-row">

          <input
            aria-label="Search commission rules"
            className={`${inputClass} flex-1`}
            placeholder="Search rule or influencer..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            aria-label="Filter rule status"
            className={`${inputClass} sm:w-44`}
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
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
                <th className="p-4">Rule Name</th>
                <th className="p-4">Influencer</th>
                <th className="p-4">Rate</th>
                <th className="p-4">Effective From</th>
                <th className="p-4">Effective To</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredRules.map((rule) => (

                <tr
                  key={rule.id}
                  className="border-b border-[#DCE0D9]
                    hover:bg-[#DCE0D9]/30"
                >

                  <td className="p-4 font-medium">
                    {rule.name}
                  </td>

                  <td className="p-4">
                    {getInfluencerName(
                      rule.influencerId
                    )}
                  </td>

                  <td className="p-4 font-bold
                    text-[#6B0F1A]">
                    {rule.percentage}%
                  </td>

                  <td className="p-4">
                    {rule.effectiveFrom}
                  </td>

                  <td className="p-4">
                    {rule.effectiveTo || "No End Date"}
                  </td>

                  <td className="p-4">

                    <span className={`rounded-full
                      px-3 py-1 text-xs font-medium ${
                        rule.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}>

                      {rule.status}

                    </span>

                  </td>

                  <td className="p-4">

                    {allowManage ? (

                      <div className="flex items-center
                        gap-3">

                        <button
                          type="button"
                          title="Edit rule"
                          aria-label={`Edit ${rule.name}`}
                          onClick={() =>
                            openEditForm(rule)
                          }
                          className="text-[#6B0F1A]"
                        >
                          <Pencil size={18} />
                        </button>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            toggleStatus(rule)
                          }
                        >

                          {rule.status === "Active"
                            ? "Deactivate"
                            : "Activate"}

                        </Button>

                      </div>

                    ) : (

                      <span className="text-xs
                        text-[#595959]">
                        View Only
                      </span>

                    )}

                  </td>

                </tr>

              ))}

              {filteredRules.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center
                      text-[#595959]"
                  >
                    No matching commission rules found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

        <p className="mt-4 text-xs text-[#595959]">
          Showing {filteredRules.length} of{" "}
          {rules.length} rules
        </p>

      </section>

      {/* Commission rule change history */}

      <section className="rounded-xl bg-white
        p-5 shadow-sm">

        <h2 className="mb-4 flex items-center gap-2
          text-lg font-semibold text-[#31081F]">

          <History size={21} />
          Commission Rule History

        </h2>

        {history.length === 0 ? (

          <p className="text-sm text-[#595959]">
            No changes made during this preview session.
          </p>

        ) : (

          <div className="space-y-3">

            {history.map((item, index) => (

              <div
                key={`${index}-${item}`}
                className="rounded-lg
                  bg-[#DCE0D9] p-3 text-sm"
              >
                {item}
              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}
