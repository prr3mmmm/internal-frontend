import { getApiErrorMessage } from "@/utils/errorHandler";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import {
  Lock,
  User,
  LogOut,
  Shield,
} from "lucide-react";

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const endSession = async (nextPage: string) => {
    setError("");

    const confirmed = window.confirm(
      nextPage === "/forgot-password"
        ? "Sign out and continue to password reset?"
        : "Are you sure you want to sign out?"
    );

    if (!confirmed) return;

    try {
      await logout();
      navigate(nextPage, { replace: true });
    } catch (error) {
  setError(getApiErrorMessage(error));
}
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#31081F]">
          Settings
        </h1>

        <p className="text-sm text-[#595959]">
          Manage your account and security settings.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="space-y-5 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#31081F]">
          Account Settings
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
          <div className="flex items-center gap-4">
            <User className="text-[#6B0F1A]" />

            <div>
              <h3 className="font-medium">
                Personal Information
              </h3>

              <p className="text-sm text-[#595959]">
                View your name and email address.
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="rounded-lg border px-4 py-2"
          >
            View Profile
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Shield className="text-[#6B0F1A]" />

            <div>
              <h3 className="font-medium">
                Account Role
              </h3>

              <p className="text-sm text-[#595959]">
                Your current access level.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#DCE0D9] px-4 py-2 text-sm">
            {user?.role}
          </span>
        </div>
      </div>

      <div className="space-y-5 rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#31081F]">
          Security Settings
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5">
          <div className="flex items-center gap-4">
            <Lock className="text-[#6B0F1A]" />

            <div>
              <h3 className="font-medium">
                Reset Password
              </h3>

              <p className="text-sm text-[#595959]">
                Sign out and open the password reset page.
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              endSession("/forgot-password")
            }
            className="rounded-lg bg-[#6B0F1A] px-4 py-2 text-white"
          >
            Reset Password
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <LogOut className="text-red-600" />

            <div>
              <h3 className="font-medium">
                Sign Out
              </h3>

              <p className="text-sm text-[#595959]">
                End your current session.
              </p>
            </div>
          </div>

          <button
            onClick={() => endSession("/login")}
            className="rounded-lg bg-red-600 px-4 py-2 text-white"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}