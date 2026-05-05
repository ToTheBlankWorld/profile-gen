import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
  __db?: any;
};

function getPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  if (!globalForDb.__arenaNextJsPostgresqlPool) {
    globalForDb.__arenaNextJsPostgresqlPool = new Pool({
      connectionString: databaseUrl,
    });

    if (process.env.NODE_ENV !== "production") {
      globalForDb.__arenaNextJsPostgresqlPool = globalForDb.__arenaNextJsPostgresqlPool;
    }
  }

  return globalForDb.__arenaNextJsPostgresqlPool;
}

function getDb() {
  if (!globalForDb.__db) {
    globalForDb.__db = drizzle(getPool());
  }
  return globalForDb.__db;
}

export const db = {
  execute: (sql: any) => getDb().execute(sql),
  query: (sql: any) => getDb().query(sql),
  select: (table: any) => getDb().select(table),
  insert: (table: any) => getDb().insert(table),
  update: (table: any) => getDb().update(table),
  delete: (table: any) => getDb().delete(table),
  prepare: (sql: any) => getDb().prepare(sql),
} as any;

export const pool = new Proxy({} as Pool, {
  get: (target, prop) => {
    return (getPool() as any)[prop];
  },
});
