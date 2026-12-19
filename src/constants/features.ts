// Only enables the local UI preview, never actual password recovery.
export const recoveryPreview = import.meta.env.DEV && import.meta.env.VITE_PASSWORD_RECOVERY_PREVIEW === "true";
