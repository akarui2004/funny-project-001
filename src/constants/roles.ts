import { Insertable } from 'kysely'
import { Roles } from 'src/types/database-types'

export type TRole = Omit<
  Insertable<Roles>,
  'id' | 'createdAt' | 'updatedAt' | 'code'
>
export type RoleMap = Record<string, TRole>

export const DEFAULT_MANAGER_ROLES = {
  system_admin: {
    name: 'System Administrator',
    description:
      'System administrator with full access to all features and screens.',
    isSystem: true,
  },
  system_guest: {
    name: 'System Guest',
    description:
      'Read-only system guest role with view-only access to basic information and no management actions.',
    isSystem: true,
  },
} as const satisfies RoleMap

export const DEFAULT_OPS_ROLES = {
  ops_admin: {
    name: 'Operations Administrator',
    description:
      'Operator administrator with full access to manage all features and settings within their tenant.',
    isSystem: false,
  },
  ops_guest: {
    name: 'Operations Guest',
    description:
      'Read-only operator role with view-only access to basic tenant information and no management actions.',
    isSystem: false,
  },
} as const satisfies RoleMap

export type ManagerRoleCode = keyof typeof DEFAULT_MANAGER_ROLES
export type OpsRoleCode = keyof typeof DEFAULT_OPS_ROLES
export type RoleCode = ManagerRoleCode | OpsRoleCode
