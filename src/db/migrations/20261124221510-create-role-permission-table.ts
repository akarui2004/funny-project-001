import { sql } from 'kysely';
import type { Kysely } from 'kysely';
import { primaryKey, timestamps } from 'src/db/migration-blueprint';

// Kysely<any>: migrations run against whatever schema exists at this point in history.
// Column conventions (primaryKey, timestamps, softDelete, oneOf, nonNegative): src/db/migration-blueprint.ts
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema.createTable('roles').ifNotExists()
    .$call(primaryKey)
    .addColumn('tenantId', 'uuid', (col) => col.references('tenants.id').onDelete('cascade'))
    .addColumn('name', 'varchar(2048)', (col) => col.notNull())
    .addColumn('code', 'varchar(1024)', (col) => col.notNull())
    .addColumn('description', 'text')
    .addColumn('isSystem', 'boolean', (col) => col.notNull().defaultTo(false))
    .addUniqueConstraint('uniq_roles_tenant_code', ['tenantId', 'code'])
    .addUniqueConstraint('uniq_roles_tenant_name', ['tenantId', 'name'])
    .$call(timestamps)
    .execute();

  // The (tenantId, x) constraints above ignore system roles: NULL tenantId values are never equal in Postgres.
  // These partial unique indexes make system role code/name unique (and the seed idempotent).
  await db.schema.createIndex('uniq_roles_system_code')
    .unique()
    .on('roles')
    .column('code')
    .where(sql.ref('tenantId'), 'is', null)
    .execute();

  await db.schema.createIndex('uniq_roles_system_name')
    .unique()
    .on('roles')
    .column('name')
    .where(sql.ref('tenantId'), 'is', null)
    .execute();

  await db.schema.createTable('permissions').ifNotExists()
    .$call(primaryKey)
    .addColumn('name', 'varchar(255)', (col) => col.notNull().unique())
    .addColumn('code', 'varchar(255)', (col) => col.notNull().unique())
    .addColumn('resource', 'varchar(255)', (col) => col.notNull())
    .addColumn('action', 'varchar(255)', (col) => col.notNull())
    .addColumn('description', 'text')
    .$call(timestamps)
    .addUniqueConstraint('uniq_perm_resource_action', ['resource', 'action'])
    .execute();

  await db.schema.createIndex('idx_perm_resource')
    .on('permissions')
    .column('resource')
    .execute();

  await db.schema.createTable('role_permissions')
    .$call(primaryKey)
    .addColumn('roleId', 'uuid', (col) => col.references('roles.id').onDelete('cascade').notNull())
    .addColumn('permissionId', 'uuid', (col) => col.references('permissions.id').onDelete('cascade').notNull())
    .$call(timestamps)
    .addUniqueConstraint('uniq_role_perm', ['roleId', 'permissionId'])
    .execute();

  // roleId is covered by the unique constraint above; this serves "which roles hold this permission"
  await db.schema.createIndex('idx_role_perm_permission')
    .on('role_permissions')
    .column('permissionId')
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('role_permissions').execute();
  await db.schema.dropTable('permissions').execute();
  await db.schema.dropTable('roles').execute();
}
