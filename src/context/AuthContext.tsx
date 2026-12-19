import { isDemoMode } from "@/constants/demoMode";
import {
  createContext,
  useContext,
  useState
} from "react";

import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { InternalRole } from "@/types/roles";

type User = {
  id: string;
  name: string;
  email: string;
  role: InternalRole;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loginPreview: () => void;
  logout: () => void;
};

const AuthContext =
  createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({
  children
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const queryClient = useQueryClient();

  const loginPreview = () => {
    if (!isDemoMode) return;

    setUser({
      id: "demo-admin",
      name: "Demo Administrator",
      email: "admin@example.com",
      role: "Super Admin"
    });
  };

  const logout = () => {
    setUser(null);
    queryClient.clear();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        loginPreview,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
