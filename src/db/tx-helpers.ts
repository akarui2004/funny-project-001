import { Kysely, Transaction } from 'kysely';
import { appDb } from 'src/core';
import { TDatasourceSchema } from 'src/core/config-loader/config.type';
import { DB } from 'src/types/database-types';

export type DbConnection = Kysely<DB> | Transaction<DB>;

export async function inTransaction<T>(
  db: Kysely<DB>,
  callback: (trx: Transaction<DB>) => Promise<T>
): Promise<T> {
  return db.transaction().execute(callback);
}

export interface WithTransactionOptions {
  connType?: keyof TDatasourceSchema,
  disconnectOnFinish?: boolean;
}

export async function withTransaction<T>(
  callback: (trx: Transaction<DB>) => Promise<T>,
  options: WithTransactionOptions = {},
): Promise<T> {
  const { connType = 'master', disconnectOnFinish = true } = options;
  const db = await appDb.getInitializedDb(connType);

  try {
    return await inTransaction(db, callback);
  } finally {
    if (disconnectOnFinish) await appDb.disconnectAll();
  }
}
