import { Pool } from 'pg';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from './schema';

/** Injection token for the Drizzle database instance. */
export const DRIZZLE = Symbol('DRIZZLE');

/** Inject this type: `constructor(@Inject(DRIZZLE) private db: DrizzleDB) {}` */
export type DrizzleDB = NodePgDatabase<typeof schema>;

export const drizzleProvider = {
  provide: DRIZZLE,
  useFactory: (): DrizzleDB => {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error(
        'DATABASE_URL is not set. Copy .env.example to .env and set the connection string.',
      );
    }
    const pool = new Pool({ connectionString });
    return drizzle(pool, { schema });
  },
};
