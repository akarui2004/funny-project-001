import ansis from 'ansis';
import { Argument, Command } from 'commander';
import { BaseCli } from 'scripts/base-cli';
import { appDb } from 'src/core/connections/database';
import type { MigrationSource } from 'src/db/migration-runner';
import { createMigrator, MIGRATION_SOURCES } from 'src/db/migration-runner';

interface MigrateOptions {
  source: string;
}

class MigrateCli extends BaseCli {
  protected name: string = 'migrate:status';
  protected description: string = 'Apply (up), undo one step (down) or list (status) database migrations';

  protected addOptions(command: Command): void {
    command.option('-s, --source <name>', 'Migration source to undo with "down"', 'platform');
  }

  protected async execute(options: MigrateOptions): Promise<void> {
    await appDb.initialize('master');
    try {
      for (const source of MIGRATION_SOURCES) await this.status(source);
    } finally {
      // Always release the pool, otherwise the process hangs after an error
      await appDb.disconnectAll();
    }
  }

  private async status(source: MigrationSource): Promise<void> {
    console.log(ansis.blueBright.bold(`[${source.name}] Migration status`));
    for (const migration of await createMigrator(appDb.getDb(), source).getMigrations()) {
      const state = migration.executedAt ? ansis.green(`executed ${migration.executedAt.toISOString()}`) : ansis.yellow('pending');
      console.log(`  ${migration.name}  ${state}`);
    }
  }
}

new MigrateCli().run();
