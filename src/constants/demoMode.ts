export const isDeployedDemo =
  import.meta.env.VITE_DEMO_MODE === "true" &&
  import.meta.env.VITE_VERCEL_ENV === "preview";

export const isDemoMode =
  import.meta.env.DEV || isDeployedDemo;