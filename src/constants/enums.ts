// Define constants here
export const CREDENTIAL_TYPES = ["password", "oauth", "public_key", "totp"] as const;
export const TENANT_STATUSES = ["active", "deactive", "suspended"];

// Define interface here

// Define type here
export type CredentialType = (typeof CREDENTIAL_TYPES)[number];
export type TenantStatus = (typeof TENANT_STATUSES)[number];