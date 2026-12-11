import type { Insertable, Kysely } from 'kysely'
import { DEFAULT_MANAGER_ROLES } from 'src/constants';
import { DB, Roles } from 'src/types/database-types';
import ansis from 'ansis';

export async function seed(db: Kysely<DB>): Promise<void> {
  const seedManagerRoles: Insertable<Roles>[] = Object.entries(DEFAULT_MANAGER_ROLES).map(([k, v]) => ({
    code: k,
    name: v.name,
    description: v.description,
    isSystem: v.isSystem,
    tenantId: null,
  }));

  if (seedManagerRoles.length === 0) {
    console.log(ansis.yellowBright.bold('No role found to insert'));
    return;
  }

  await db.insertInto('roles')
    .values(seedManagerRoles)
    // System roles have tenantId NULL, so target the partial unique index uniq_roles_system_code
    .onConflict((oc) => oc.column('code').where('tenantId', 'is', null).doNothing())
    .execute()
}
