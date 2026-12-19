import axios from "axios";
// Public API origin only. Do not store credentials or signing secrets in VITE_ variables.
export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || undefined, timeout: 15000 });
// Authentication transport, session restoration, error mapping and logout will be wired after the backend contract is agreed.
export const authEndpoints = { login: "/api/auth/login", me: "/api/auth/me", logout: "/api/auth/logout" } as const;
