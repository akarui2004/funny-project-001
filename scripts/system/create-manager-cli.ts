import { input, password } from '@inquirer/prompts';
import { BaseCli } from 'scripts/base-cli';
import { appDb } from 'src/app';

interface CreateManagerInterface {
  // Important information
  fullName: string;
  email: string;
  mobile: string;
  homePhone: string;

  // Optional information
  address?: string;
  bio?: string;

  // Credential
  username: string;
  password: string;
}

class CreateManagerCli extends BaseCli {
  protected name: string = 'manager:create';

  protected description: string = 'Create manager';

  public async execute(...args: any[]): Promise<void> {
    const answer = await this.getInteractiveInput();

    await appDb.initialize('master');
    const db = appDb.getDb('master');

    const trx = await db.startTransaction().execute();

    const { username, password, ...managerInputs } = answer;

    try {
      // create manager info
      const managerId = await trx.insertInto('managers')
        .values({
          fullName: managerInputs.fullName,
          email: managerInputs.email,
          mobile: managerInputs.mobile,
          homePhone: managerInputs.homePhone,
          address: managerInputs.address,
          bio: managerInputs.bio,
        })
        .returning('id')
        .executeTakeFirstOrThrow();

      // create entity

      await trx.commit().execute();
    } catch (error) {
      if (!trx.isCommitted && !trx.isRolledBack) {
        await trx.rollback().execute();
      }
    } finally {
      await appDb.disconnectAll();
    }
  }

  public async getInteractiveInput(): Promise<CreateManagerInterface> {
    return {
      username: await input({ message: 'Enter username: ' }),
      password: await password({ message: 'Enter password: ' }),

      fullName: await input({ message: 'Enter name: ' }),
      email: await input({ message: 'Enter email: ' }),
      mobile: await input({ message: 'Enter mobile: ' }),
      homePhone: await input({ message: 'Enter home phone: ' }),

      address: await input({ message: 'Enter address: ', required: false }),
      bio: await input({ message: 'Enter bio: ', required: false }),
    };
  }
}

new CreateManagerCli().run();
