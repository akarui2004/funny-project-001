import { PostgresDialect } from 'kysely';
import { defineConfig, getKnexTimestampPrefix } from 'kysely-ctl';
import { Pool } from 'pg';
import appConfig from '../src/core/config-loader';
import { buildPgPoolConfig } from '../src/core/connections/build-pg-pool-config';

export default defineConfig({
  // Same TOML datasource as the app (appDb), so kysely-ctl and the runtime hit the same database
  dialect: new PostgresDialect({ pool: new Pool(buildPgPoolConfig(appConfig.datasource.master)) }),
  migrations: {
    migrationFolder: '../src/db/migrations',
    // Keep the project's tracking tables so `yarn db:migrate:status` (Migrator) and kysely-ctl agree
    migrationTableName: 'platform_migration',
    migrationLockTableName: 'platform_migration_lock',
    getMigrationPrefix: () => getKnexTimestampPrefix().replace(/_$/, '-')
  },
  seeds: {
    seedFolder: '../src/db/seeds',
    getSeedPrefix: () => getKnexTimestampPrefix().replace(/_$/, '-')
  }
});
