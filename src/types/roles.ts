// Display labels from documentation. Do not use these as API enum values until confirmed.
export const internalRoles = ["Super Admin", "Influencer Manager", "Finance Manager", "Viewer"] as const;
export type InternalRole = typeof internalRoles[number];
