import ansis from 'ansis';
import { Argument, Command } from 'commander';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { BaseCli } from 'scripts/base-cli';

type KyselyCtlDecoratorAction = 'migrate' | 'seed';

class KyselyCtlDecorator extends BaseCli {
  protected name: string = '';
  protected description: string = 'Create a new Kysely migration or seed file and format it with Prettier';

  protected addArguments(command: Command): void {
    command.addArgument(new Argument('<action>', 'Kysely action').choices(['migrate', 'seed']));
    command.addArgument(new Argument('<name>', 'Migration name or seed name'));
  }

  protected execute(action: KyselyCtlDecoratorAction, name: string): Promise<void> | void {
    const folderName = action === 'migrate' ? 'migrations' : 'seeds';
    const dbActionDir = path.resolve('src', 'db', folderName);
    const preAddFiles = new Set(fs.readdirSync(dbActionDir));

    execFileSync('yarn', ['kysely', `${action}:make`, name], { stdio: 'inherit' });

    const postAddFiles = fs.readdirSync(dbActionDir);
    const createdFile = postAddFiles.find((file) => !preAddFiles.has(file)); // get the new migratin file

    if (!createdFile) {
      throw new Error('Failed to create a file.');
    }

    const fullPathFile = path.join(dbActionDir, createdFile);
    execFileSync('yarn', ['prettier', '--write', fullPathFile], { stdio: 'inherit' });

    console.log(ansis.greenBright.bold(`File created: src/db/${folderName}/${createdFile}`));
  }
}

new KyselyCtlDecorator().run();
