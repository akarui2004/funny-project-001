import type { Kysely } from 'kysely'

// replace `any` with your database interface.
export async function seed(db: Kysely<any>): Promise<void> {
  // seed default permissions
}
