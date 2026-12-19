import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
import { User, Mail, Shield, Settings } from "lucide-react";

export default function Profile() {
  const { user } = useAuth();

  if (!user) return null;

  const details = [
    {
      label: "Full Name",
      value: user.name,
      icon: User,
    },
    {
      label: "Email Address",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Assigned Role",
      value: user.role,
      icon: Shield,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#31081F]">
          My Profile
        </h1>

        <p className="text-sm text-[#595959]">
          View your personal account information.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#31081F] text-3xl font-bold text-white">
            {(user.name || "User")
              .charAt(0)
              .toUpperCase()}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#31081F]">
              {user.name}
            </h2>

            <p className="text-[#595959]">
              {user.email}
            </p>

            <span className="mt-2 inline-block rounded-full bg-[#DCE0D9] px-3 py-1 text-sm">
              {user.role}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#31081F]">
          Account Information
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {details.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-lg border p-4"
            >
              <item.icon
                className="text-[#6B0F1A]"
                size={22}
              />

              <div>
                <p className="text-sm text-[#595959]">
                  {item.label}
                </p>

                <p className="break-all font-medium text-[#31081F]">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link
        to="/settings"
        className="inline-flex items-center gap-2 rounded-lg bg-[#6B0F1A] px-5 py-2 text-white"
      >
        <Settings size={18} />
        Account Settings
      </Link>
    </div>
  );
}