import { sql, type Kysely } from 'kysely';
import { TENANT_STATUSES } from 'src/constants';
import { primaryKey, softDelete, timestamps } from 'src/db/migration-blueprint';

// Kysely<any>: migrations run against whatever schema exists at this point in history.
// Column conventions (primaryKey, timestamps, softDelete, oneOf, nonNegative): src/db/migration-blueprint.ts
export async function up(db: Kysely<any>): Promise<void> {
  await db.schema
    .createType('tenant_status')
    .asEnum([...TENANT_STATUSES])
    .execute();

  await db.schema.createTable('tenants').ifNotExists()
    .$call(primaryKey)
    .addColumn('code', 'varchar(2048)', (col) => col.notNull())
    .addColumn('name', 'varchar(1024)', (col) => col.notNull())
    .addColumn('status', sql`tenant_status`, (col) => col.notNull().defaultTo('active'))
    .$call(softDelete)
    .$call(timestamps)
    .execute();

  // Partial unique: a soft-deleted tenant must not block re-creating the same code
  await db.schema
    .createIndex('uniq_tenant_code')
    .unique()
    .on('tenants')
    .column('code')
    .where(sql.ref('deletedAt'), 'is', null)
    .execute();

  await db.schema
    .createIndex('idx_tenant_name')
    .on('tenants')
    .column('name')
    .execute();

  await db.schema
    .createIndex('idx_tenant_status')
    .on('tenants')
    .column('status')
    .execute();

  await db.schema.createTable('tenant_domains').ifNotExists()
    .$call(primaryKey)
    .addColumn('tenantId', 'uuid', (col) => col.references('tenants.id').onDelete('cascade').notNull())
    .addColumn('domain', 'varchar(1024)', (col) => col.notNull())
    .addColumn('isPrimary', 'boolean', (col) => col.notNull().defaultTo(false))
    .addColumn('isVerified', 'boolean', (col) => col.notNull().defaultTo(false))
    .$call(softDelete)
    .$call(timestamps)
    .execute();

  await db.schema
    .createIndex('idx_tenant_domains_tenantId')
    .on('tenant_domains')
    .column('tenantId')
    .execute();

  // A domain belongs to one tenant; soft-deleted rows do not block re-adding it. Also serves domain lookups.
  await db.schema
    .createIndex('uniq_tenant_domain')
    .unique()
    .on('tenant_domains')
    .column('domain')
    .where(sql.ref('deletedAt'), 'is', null)
    .execute();
}

export async function down(db: Kysely<any>): Promise<void> {
  await db.schema.dropTable('tenant_domains').execute();
  await db.schema.dropTable('tenants').execute();
  await db.schema.dropType('tenant_status').execute();
}
