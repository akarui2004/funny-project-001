import { Insertable } from 'kysely';
import { Permissions } from 'src/types/database-types';

export type DefaultPermissionSeed = Omit<Insertable<Permissions>, 'id' | 'createdAt' | 'updatedAt'>;

export const defaultManagerPermissions: DefaultPermissionSeed[] = [
  {
    name: 'View Tenants',
    code: 'tenants:view',
    resource: 'tenants',
    action: 'view',
    description: 'View all tenant operators and their status.',
  },
  {
    name: 'Create Tenants',
    code: 'tenants:create',
    resource: 'tenants',
    action: 'create',
    description: 'Onboard and provision new tenant operators.',
  },
  {
    name: 'Update Tenants',
    code: 'tenants:update',
    resource: 'tenants',
    action: 'update',
    description: 'Edit tenant configurations, limits, and status.',
  },
  {
    name: 'Delete Tenants',
    code: 'tenants:delete',
    resource: 'tenants',
    action: 'delete',
    description: 'Suspend or remove tenant operators from the platform.',
  },
  {
    name: 'View System Users',
    code: 'system_users:view',
    resource: 'system_users',
    action: 'view',
    description: 'View platform-level manager accounts.',
  },
  {
    name: 'Manage System Users',
    code: 'system_users:manage',
    resource: 'system_users',
    action: 'manage',
    description: 'Create, update, and deactivate system manager accounts.',
  },
  {
    name: 'View System Roles',
    code: 'system_roles:view',
    resource: 'system_roles',
    action: 'view',
    description: 'View system-level roles and permission assignments.',
  },
  {
    name: 'Manage System Roles',
    code: 'system_roles:manage',
    resource: 'system_roles',
    action: 'manage',
    description: 'Create and modify system-level roles and permissions.',
  },
  {
    name: 'View System Settings',
    code: 'system_settings:view',
    resource: 'system_settings',
    action: 'view',
    description: 'View global platform settings and feature flags.',
  },
  {
    name: 'Update System Settings',
    code: 'system_settings:update',
    resource: 'system_settings',
    action: 'update',
    description: 'Modify global platform configurations and feature flags.',
  },
  {
    name: 'View System Audit Logs',
    code: 'system_audit_logs:view',
    resource: 'system_audit_logs',
    action: 'view',
    description: 'View cross-tenant audit logs and system activity.',
  },
];

export const defaultOpsPermissions: DefaultPermissionSeed[] = [
  {
    name: 'View Operations Dashboard',
    code: 'ops_dashboard:view',
    resource: 'ops_dashboard',
    action: 'view',
    description: 'View tenant overview, metrics, and summary reports.',
  },
  {
    name: 'View Operator Users',
    code: 'ops_users:view',
    resource: 'ops_users',
    action: 'view',
    description: 'View users belonging to the current tenant.',
  },
  {
    name: 'Create Operator Users',
    code: 'ops_users:create',
    resource: 'ops_users',
    action: 'create',
    description: 'Invite or create new users within the tenant.',
  },
  {
    name: 'Update Operator Users',
    code: 'ops_users:update',
    resource: 'ops_users',
    action: 'update',
    description: 'Edit user profiles and status within the tenant.',
  },
  {
    name: 'Delete Operator Users',
    code: 'ops_users:delete',
    resource: 'ops_users',
    action: 'delete',
    description: 'Remove or deactivate users within the tenant.',
  },
  {
    name: 'View Operator Roles',
    code: 'ops_roles:view',
    resource: 'ops_roles',
    action: 'view',
    description: 'View custom and default roles within the tenant.',
  },
  {
    name: 'Manage Operator Roles',
    code: 'ops_roles:manage',
    resource: 'ops_roles',
    action: 'manage',
    description: 'Create, edit, and assign roles within the tenant.',
  },
  {
    name: 'View Operator Settings',
    code: 'ops_settings:view',
    resource: 'ops_settings',
    action: 'view',
    description: 'View tenant-specific configurations and preferences.',
  },
  {
    name: 'Update Operator Settings',
    code: 'ops_settings:update',
    resource: 'ops_settings',
    action: 'update',
    description: 'Modify tenant-specific configurations and preferences.',
  },
  {
    name: 'View Operator Audit Logs',
    code: 'ops_audit_logs:view',
    resource: 'ops_audit_logs',
    action: 'view',
    description: 'View activity and audit logs for the current tenant.',
  },
];
