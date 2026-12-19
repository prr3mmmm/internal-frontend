import { useState, type FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";

import {
  usersMock,
  internalRoles,
  type InternalUser,
  type InternalRole,
} from "@/constants/usersMock";

import { canManage } from "@/constants/permissions";

export default function Users() {
  const { user } = useAuth();

  const editable = user
    ? canManage(user.role, "users")
    : false;

  const [records, setRecords] = useState(usersMock);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] =
    useState<InternalRole>("Viewer");

  const [error, setError] = useState("");

  const filtered = records.filter((item) => {
    const query = search.toLowerCase();

    return (
      [item.name, item.email, item.id].some(
        (value) =>
          value.toLowerCase().includes(query)
      ) &&
      (roleFilter === "All" ||
        item.role === roleFilter) &&
      (statusFilter === "All" ||
        item.status === statusFilter)
    );
  });

  const cards = [
    {
      title: "Total Users",
      value: records.length,
    },
    {
      title: "Active Users",
      value: records.filter(
        (item) => item.status === "Active"
      ).length,
    },
    {
      title: "Inactive Users",
      value: records.filter(
        (item) => item.status === "Inactive"
      ).length,
    },
    {
      title: "Active Super Admins",
      value: records.filter(
        (item) =>
          item.role === "Super Admin" &&
          item.status === "Active"
      ).length,
    },
  ];

  const addUser = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editable) return;

    setError("");

    if (name.trim().length < 2) {
  setError("Please enter a valid full name.");
  return;
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
  setError("Please enter a valid email address.");
  return;
}

    const normalizedEmail = email.trim().toLowerCase();

    if (
      records.some(
        (item) =>
          item.email.toLowerCase() === normalizedEmail
      )
    ) {
      setError("This email already exists.");
      return;
    }

    setRecords((previous) => [
      ...previous,
      {
        id: `DEMO-USER-${crypto.randomUUID()}`,
        name: name.trim(),
        email: normalizedEmail,
        role,
        status: "Active",
      },
    ]);

    setName("");
    setEmail("");
    setRole("Viewer");
    setShowForm(false);
  };

  const updateUser = (
    id: string,
    changes: Partial<
      Pick<InternalUser, "role" | "status">
    >
  ) => {
    if (!editable) return;

    setError("");

    const record = records.find(
      (item) => item.id === id
    );

    if (!record) return;

    if (
      user &&
      (record.id === user.id ||
        record.email.toLowerCase() ===
          user.email.toLowerCase())
    ) {
      setError("You cannot modify your own access.");
      return;
    }

    const updated = { ...record, ...changes };

    const nextRecords = records.map((item) =>
      item.id === id ? updated : item
    );

    const hasActiveAdmin = nextRecords.some(
      (item) =>
        item.role === "Super Admin" &&
        item.status === "Active"
    );

    if (!hasActiveAdmin) {
      setError(
        "At least one active Super Admin is required."
      );
      return;
    }

    if (!window.confirm("Confirm this user update?"))
      return;

    setRecords(nextRecords);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#31081F]">
            Internal User Management
          </h1>

          <p className="text-sm text-[#595959]">
            Manage internal users and their roles.
          </p>

          <p className="mt-2 text-xs text-[#595959]">
            Preview data only. No real accounts are created.
          </p>
        </div>

        {editable && (
          <button
            onClick={() => {
              setShowForm(!showForm);
              setError("");
            }}
            className="rounded-lg bg-[#6B0F1A] px-5 py-2 text-white"
          >
            {showForm ? "Cancel" : "+ Add User"}
          </button>
        )}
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
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {showForm && editable && (
        <form
          onSubmit={addUser}
          className="space-y-4 rounded-xl border bg-white p-5"
        >
          <h2 className="font-semibold text-[#31081F]">
            Add Internal User
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            <input
              required
              placeholder="Full Name"
              aria-label="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="rounded-lg border px-4 py-2"
            />

            <input
              required
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="rounded-lg border px-4 py-2"
            />

            <select
              aria-label="User Role"
              value={role}
              onChange={(e) =>
                setRole(e.target.value as InternalRole)
              }
              className="rounded-lg border px-4 py-2"
            >
              {internalRoles.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-[#6B0F1A] px-5 py-2 text-white"
          >
            Create User
          </button>
        </form>
      )}

      <div className="flex flex-wrap gap-3">
        <input
          placeholder="Search users..."
          aria-label="Search users"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="rounded-lg border bg-white px-4 py-2"
        />

        <select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) =>
            setRoleFilter(e.target.value)
          }
          className="rounded-lg border bg-white px-4 py-2"
        >
          <option value="All">All Roles</option>

          {internalRoles.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="rounded-lg border bg-white px-4 py-2"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#31081F] text-white">
            <tr>
              {[
                "User ID",
                "Name",
                "Email",
                "Role",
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
                <td className="p-4">{item.name}</td>
                <td className="p-4">{item.email}</td>

                <td className="p-4">
                  {editable ? (
                    <select
                      aria-label={`Role for ${item.name}`}
                      value={item.role}
                      onChange={(e) =>
                        updateUser(item.id, {
                          role:
                            e.target.value as InternalRole,
                        })
                      }
                      className="rounded border p-2"
                    >
                      {internalRoles.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  ) : (
                    item.role
                  )}
                </td>

                <td className="p-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      item.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-4">
                  {editable && (
                    <button
                      onClick={() =>
                        updateUser(item.id, {
                          status:
                            item.status === "Active"
                              ? "Inactive"
                              : "Active",
                        })
                      }
                      className="rounded bg-[#6B0F1A] px-3 py-2 text-white"
                    >
                      {item.status === "Active"
                        ? "Deactivate"
                        : "Activate"}
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}