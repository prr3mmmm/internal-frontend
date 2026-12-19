
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

import {
  canAccess
} from "@/constants/permissions";

import type {
  ModuleName
} from "@/constants/permissions";

type Props = {
  module?: ModuleName;
};

export default function ProtectedRoute({
  module
}: Props) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (module && !canAccess(user.role, module)) {
    return <Navigate to="/access-denied" replace />;
  }

  return <Outlet />;
}
