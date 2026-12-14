import type { Insertable, Kysely } from 'kysely';
import { DEFAULT_MANAGER_PERMISSIONS, DEFAULT_MANAGER_ROLE_PERMISSIONS, DEFAULT_MANAGER_ROLES, DEFAULTS } from 'src/constants';
import { DB, Permissions, RolePermissions, Roles } from 'src/types/database-types';
import { v5 as uuidv5 } from 'uuid';

// Seeds the default manager roles, permissions and the role -> permission links.
// Idempotent: every insert ignores rows that already exist, and link ids are read
// back from the DB by code so pre-existing rows with other ids still resolve.
export async function seed(db: Kysely<DB>): Promise<void> {
  await db.transaction().execute(async (trx) => {
    const permissions: Insertable<Permissions>[] = Object.entries(DEFAULT_MANAGER_PERMISSIONS).map(([code, p]) => ({
      id: uuidv5([code, p.resource, p.action].join('-'), DEFAULTS.APP_UUID_NAMESPACE),
      code,
      action: p.action,
      name: p.name,
      resource: p.resource,
      description: p.description,
    }));

    const roles: Insertable<Roles>[] = Object.entries(DEFAULT_MANAGER_ROLES).map(([code, r]) => ({
      id: uuidv5(code, DEFAULTS.APP_UUID_NAMESPACE),
      code,
      name: r.name,
      description: r.description,
      isSystem: r.isSystem,
      tenantId: null,
    }));

    await trx.insertInto('permissions')
      .values(permissions)
      .onConflict((oc) => oc.columns(['resource', 'action']).doNothing())
      .execute();

    // System roles have tenantId NULL, so target the partial unique index on code
    await trx.insertInto('roles')
      .values(roles)
      .onConflict((oc) => oc.column('code').where('tenantId', 'is', null).doNothing())
      .execute();

    const [roleRows, permissionRows] = await Promise.all([
      trx.selectFrom('roles').select(['id', 'code']).where('tenantId', 'is', null).execute(),
      trx.selectFrom('permissions').select(['id', 'code']).execute(),
    ]);
    const roleIdByCode = new Map(roleRows.map((r) => [r.code, r.id]));
    const permissionIdByCode = new Map(permissionRows.map((p) => [p.code, p.id]));

    const links: Insertable<RolePermissions>[] = Object.entries(DEFAULT_MANAGER_ROLE_PERMISSIONS)
      .flatMap(([roleCode, permissionCodes]) => permissionCodes.map((permissionCode) => {
        const roleId = roleIdByCode.get(roleCode);
        const permissionId = permissionIdByCode.get(permissionCode);
        if (!roleId || !permissionId) throw new Error(`Missing role "${roleCode}" or permission "${permissionCode}"`);
        return { roleId, permissionId };
      }));

    await trx.insertInto('role_permissions')
      .values(links)
      .onConflict((oc) => oc.columns(['roleId', 'permissionId']).doNothing())
      .execute();
  });
}
