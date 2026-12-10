import { DEFAULT_MANAGER_PERMISSIONS, DEFAULT_OPS_PERMISSIONS, ManagerPermissionCode, OpsPermissionCode } from './permissions';
import { ManagerRoleCode, OpsRoleCode } from './roles';

export const DEFAULT_MANAGER_ROLE_PERMISSIONS = {
  system_admin: Object.keys(DEFAULT_MANAGER_PERMISSIONS) as ManagerPermissionCode[],
  system_guest: ['system_dashboard_view'],
} as const satisfies Record<ManagerRoleCode, readonly ManagerPermissionCode[]>;

export const DEFAULT_OPS_ROLE_PERMISSIONS = {
  ops_admin: Object.keys(DEFAULT_OPS_PERMISSIONS) as OpsPermissionCode[],
  ops_guest: ['ops_dashboard_view']
} as const satisfies Record<OpsRoleCode, readonly OpsPermissionCode[]>;