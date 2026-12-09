import { input, password } from '@inquirer/prompts';
import { Selectable } from 'kysely';
import { BaseCli } from 'scripts/base-cli';
import { DbConnection, withTransaction } from 'src/db/tx-helpers';
import { Managers } from 'src/types/database-types';
import { hashPassword } from 'src/utils';

interface ManagerCredential {
  // Credential
  identifier: string;
  rawPassword: string;
}

interface ManagerEntity extends ManagerCredential {
  // Important information
  fullName: string;
  email: string;
  mobile: string;
  homePhone: string;

  // Optional information
  address?: string;
  bio?: string;
}

type ManagerRow = Selectable<Managers>;
type ManagerInput = Omit<ManagerEntity, 'identifier' | 'rawPassword'>;

class CreateManagerCli extends BaseCli {
  protected name: string = 'manager:create';

  protected description: string = 'Create manager';

  protected async execute(...args: any[]): Promise<void> {
    const answer = await this.getInteractiveInput();

    const { identifier, rawPassword, ...rest } = answer;
    const managerInputs: ManagerInput = rest;
    const credentials: ManagerCredential = { identifier, rawPassword };

    await withTransaction(async (trx) => {
      const managerInfo = await this.createManagerInfo(trx, managerInputs);
      await this.createEntityCredential(trx, managerInfo.id, credentials);
    });
  }

  private async createManagerInfo(
    db: DbConnection,
    inputParams: ManagerInput
  ): Promise<ManagerRow> {
    return await db.insertInto('managers')
      .values({
        fullName: inputParams.fullName,
        email: inputParams.email,
        mobile: inputParams.mobile,
        homePhone: inputParams.homePhone,
        address: inputParams.address,
        bio: inputParams.bio,
      })
      .returningAll()
      .executeTakeFirstOrThrow();
  }

  private async createEntityCredential(
    db: DbConnection,
    managerId: string,
    credentials: ManagerCredential
  ): Promise<void> {
    const entityObj = await db.insertInto('entities')
      .values({
        actorId: managerId,
        actorType: 'manager',
        isActive: true,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    const { identifier, rawPassword } = credentials;
    const hashedPassword = await hashPassword(rawPassword);

    await db.insertInto('credentials')
      .values({
        entityId: entityObj.id,
        identifier,
        secret: hashedPassword,
        type: 'password',
      }).execute();
  }

  private async getInteractiveInput(): Promise<ManagerEntity> {
    return {
      identifier: await input({ message: 'Enter username: ' }),
      rawPassword: await password({ message: 'Enter password: ' }),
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
