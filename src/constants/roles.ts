export type ManagerRoleKey = 'systemAdmin' | 'systemGuest';
export type ManagerRoleCode = 'system_admin' | 'system_guest';

export type OpsRoleKey = 'opsAdmin' | 'opsGuest';
export type OpsRoleCode = 'ops_admin' | 'ops_guest';

export type RoleCode = ManagerRoleCode | OpsRoleCode;

export interface RoleDefinition<TCode extends RoleCode = RoleCode> {
  name: string;
  code: TCode;
  description: string;
  isSystem: boolean;
  tenantId?: string;
}

export type ManagerRoleDefinition = RoleDefinition<ManagerRoleCode>;
export type OpsRoleDefinition = RoleDefinition<OpsRoleCode>;

export type DefaultManagerRoles = Record<ManagerRoleKey, ManagerRoleDefinition>;
export type DefaultOpsRoles = Record<OpsRoleKey, OpsRoleDefinition>;

export const DEFAULT_MANAGER_ROLES: DefaultManagerRoles = {
  systemAdmin: {
    name: 'System Administrator',
    code: 'system_admin',
    description: 'System administrator with full access to all features and screens.',
    isSystem: true,
  },
  systemGuest: {
    name: 'System Guest',
    code: 'system_guest',
    description: 'Read-only system guest role with view-only access to basic information and no management actions.',
    isSystem: true,
  },
};

export const DEFAULT_OPS_ROLES: DefaultOpsRoles = {
  opsAdmin: {
    name: 'Operations Administrator',
    code: 'ops_admin',
    description: 'Operator administrator with full access to manage all features and settings within their tenant.',
    isSystem: false,
  },
  opsGuest: {
    name: 'Operations Guest',
    code: 'ops_guest',
    description: 'Read-only operator role with view-only access to basic tenant information and no management actions.',
    isSystem: false,
  },
};
