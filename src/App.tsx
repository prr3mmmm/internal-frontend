import { lazy } from "react";
import Profile from "@/pages/profile/Profile";
import Settings from "@/pages/settings/Settings";
import CommissionRules from "@/pages/commissionRules/CommissionRules";
import VendorIncome from "@/pages/vendorIncome/VendorIncome";
import ReferredVendors from "@/pages/vendors/ReferredVendors";
import ReferralTracking from "@/pages/referralTracking/ReferralTracking";
import ReferralLinks from "@/pages/referralLinks/ReferralLinks";
import Influencers from "@/pages/influencers/Influencers";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link
} from "react-router-dom";

import Login from "@/pages/auth/Login";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";


import DashboardLayout from "@/components/layout/DashboardLayout";
import ProtectedRoute from "@/routes/ProtectedRoute";

import { AuthProvider } from "@/context/AuthContext";
import { recoveryPreview } from "@/constants/features";

const Dashboard = lazy(
  () => import("@/pages/dashboard/Dashboard")
);

const Reports = lazy(
  () => import("@/pages/reports/Reports")
);

const Commissions = lazy(
  () => import("@/pages/commissions/Commissions")
);

const Payouts = lazy(
  () => import("@/pages/payouts/Payouts")
);

const Users = lazy(
  () => import("@/pages/users/Users")
);
export default function App() {

  return (
    <BrowserRouter>

      <AuthProvider>

        <Routes>

          {/* Public authentication routes */}

          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          {recoveryPreview && (
            <>
              <Route
                path="/forgot-password"
                element={<ForgotPassword />}
              />

              <Route
                path="/reset-password"
                element={<ResetPassword />}
              />
            </>
          )}

          {/* Protected routes */}

          <Route element={<ProtectedRoute />}>

            <Route
              path="/access-denied"
              element={
                <div className="p-10">

                  <h1 className="text-3xl
                    font-bold text-[#31081F]">
                    Access Denied
                  </h1>

                  <p className="my-4 text-[#595959]">
                    You do not have permission
                    to access this page.
                  </p>

                  <Link
                    to="/dashboard"
                    className="text-[#6B0F1A] underline"
                  >
                    Back to Dashboard
                  </Link>

                </div>
              }
            />

            {/* Common application layout */}

            <Route element={<DashboardLayout />}>

              <Route
                element={
                  <ProtectedRoute module="dashboard" />
                }
              >
                <Route
                  path="/dashboard"
                  element={<Dashboard />}
                />
              </Route>

              {/* Future management routes go here */}
<Route
  element={
    <ProtectedRoute module="influencers" />
  }
>
  <Route
    path="/influencers"
    element={<Influencers />}
  />
</Route>
<Route
  element={<ProtectedRoute module="referralLinks" />}
>
  <Route
    path="/referral-links"
    element={<ReferralLinks />}
  />
</Route>
<Route
  element={<ProtectedRoute module="referralLinks" />}
>
  <Route
    path="/referral-tracking"
    element={<ReferralTracking />}
  />
</Route>
<Route
  element={<ProtectedRoute module="referrals" />}
>
  <Route
    path="/referrals"
    element={<ReferredVendors />}
  />
</Route>
<Route
  element={<ProtectedRoute module="vendorIncome" />}
>
  <Route
    path="/vendor-income"
    element={<VendorIncome />}
  />
</Route>
<Route
  element={<ProtectedRoute module="commissionRules" />}
>
  <Route
    path="/commission-rules"
    element={<CommissionRules />}
  />
</Route>
<Route element={<ProtectedRoute module="commissions" />}>
  <Route
    path="/commissions"
    element={<Commissions />}
  />
</Route>
<Route element={<ProtectedRoute module="commissions" />}>
  <Route path="/commissions" element={<Commissions />} />
</Route>

<Route element={<ProtectedRoute module="payouts" />}>
  <Route path="/payouts" element={<Payouts />} />
</Route>
<Route element={<ProtectedRoute module="payouts" />}>
  <Route path="/payouts" element={<Payouts />} />
</Route>

<Route element={<ProtectedRoute module="reports" />}>
  <Route path="/reports" element={<Reports />} />
</Route>
<Route element={<ProtectedRoute module="reports" />}>
  <Route path="/reports" element={<Reports />} />
</Route>

<Route element={<ProtectedRoute module="users" />}>
  <Route path="/users" element={<Users />} />
</Route>
<Route element={<ProtectedRoute module="users" />}>
  <Route path="/users" element={<Users />} />
</Route>

<Route path="/profile" element={<Profile />} />

<Route path="/settings" element={<Settings />} />
            </Route>

          </Route>

          {/* Invalid routes */}

          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />

        </Routes>

      </AuthProvider>

    </BrowserRouter>
  );
}
