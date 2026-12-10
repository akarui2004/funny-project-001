import { Insertable } from 'kysely';
import { Permissions } from 'src/types/database-types';

export type TPermission = Omit<Insertable<Permissions>, 'id' | 'createdAt' | 'updatedAt' | 'code'>;
export type PermissionMap = Record<string, TPermission>

export const DEFAULT_MANAGER_PERMISSIONS = {
  system_dashboard_view: {
    name: 'View Managers Dashboard',
    resource: 'system_dashboard',
    action: 'view',
    description: 'View system overview, metrics, and summary reports.',
  },
  tenants_view: {
    name: 'View Tenants',
    resource: 'tenants',
    action: 'view',
    description: 'View all tenant operators and their status.',
  },
  tenants_create: {
    name: 'Create Tenants',
    resource: 'tenants',
    action: 'create',
    description: 'Onboard and provision new tenant operators.',
  },
  tenants_update: {
    name: 'Update Tenants',
    resource: 'tenants',
    action: 'update',
    description: 'Edit tenant configurations, limits, and status.',
  },
  tenants_destroy: {
    name: 'Delete Tenants',
    resource: 'tenants',
    action: 'destroy',
    description: 'Suspend or remove tenant operators from the platform.',
  },
  system_users_view: {
    name: 'View System Users',
    resource: 'system_users',
    action: 'view',
    description: 'View platform-level manager accounts.',
  },
  system_users_manage: {
    name: 'Manage System Users',
    resource: 'system_users',
    action: 'manage',
    description: 'Create, update, and deactivate system manager accounts.',
  },
  system_roles_view: {
    name: 'View System Roles',
    resource: 'system_roles',
    action: 'view',
    description: 'View system-level roles and permission assignments.',
  },
  system_roles_manage: {
    name: 'Manage System Roles',
    resource: 'system_roles',
    action: 'manage',
    description: 'Create and modify system-level roles and permissions.',
  },
  system_settings_view: {
    name: 'View System Settings',
    resource: 'system_settings',
    action: 'view',
    description: 'View global platform settings and feature flags.',
  },
  system_settings_update: {
    name: 'Update System Settings',
    resource: 'system_settings',
    action: 'update',
    description: 'Modify global platform configurations and feature flags.',
  },
  system_audit_logs_view: {
    name: 'View System Audit Logs',
    resource: 'system_audit_logs',
    action: 'view',
    description: 'View cross-tenant audit logs and system activity.',
  },
} as const satisfies PermissionMap;

export const DEFAULT_OPS_PERMISSIONS = {
  ops_dashboard_view: {
    name: 'View Operations Dashboard',
    resource: 'ops_dashboard',
    action: 'view',
    description: 'View tenant overview, metrics, and summary reports.',
  },
  ops_users_view: {
    name: 'View Operator Users',
    resource: 'ops_users',
    action: 'view',
    description: 'View users belonging to the current tenant.',
  },
  ops_users_create: {
    name: 'Create Operator Users',
    resource: 'ops_users',
    action: 'create',
    description: 'Invite or create new users within the tenant.',
  },
  ops_users_update: {
    name: 'Update Operator Users',
    resource: 'ops_users',
    action: 'update',
    description: 'Edit user profiles and status within the tenant.',
  },
  ops_users_delete: {
    name: 'Delete Operator Users',
    resource: 'ops_users',
    action: 'delete',
    description: 'Remove or deactivate users within the tenant.',
  },
  ops_roles_view: {
    name: 'View Operator Roles',
    resource: 'ops_roles',
    action: 'view',
    description: 'View custom and default roles within the tenant.',
  },
  ops_roles_manage: {
    name: 'Manage Operator Roles',
    resource: 'ops_roles',
    action: 'manage',
    description: 'Create, edit, and assign roles within the tenant.',
  },
  ops_settings_view: {
    name: 'View Operator Settings',
    resource: 'ops_settings',
    action: 'view',
    description: 'View tenant-specific configurations and preferences.',
  },
  ops_settings_update: {
    name: 'Update Operator Settings',
    resource: 'ops_settings',
    action: 'update',
    description: 'Modify tenant-specific configurations and preferences.',
  },
  ops_audit_logs_view: {
    name: 'View Operator Audit Logs', resource: 'ops_audit_logs',
    action: 'view',
    description: 'View activity and audit logs for the current tenant.',
  },
} as const satisfies PermissionMap;

export type ManagerPermissionCode = keyof typeof DEFAULT_MANAGER_PERMISSIONS;
export type OpsPermissionCode = keyof typeof DEFAULT_OPS_PERMISSIONS;
export type PermissionCode = ManagerPermissionCode | OpsPermissionCode;