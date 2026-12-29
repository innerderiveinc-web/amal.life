/**
 * AMAL OS — LAYER 19: DATABASE CLIENT & TRANSACTION RUNTIME (Section 21)
 * Provides unified transactional client abstraction with connection pooling and health checks.
 * Enforces honesty about persistence: explicitly distinguishes between live PostgreSQL and in-memory dev mode.
 */

import { db, InMemoryAmalDatabase } from './index.js';
import { getDefaultSnapshotPath, loadSnapshotFromFile, saveSnapshotToFile } from './persistence.js';

export interface DatabaseHealthReport {
  healthy: boolean;
  latencyMs: number;
  poolStatus: string;
  /**
   * Honest runtime store. 'POSTGRESQL' is kept in the union for API
   * compatibility only: no PostgreSQL client is wired into this package
   * yet, so healthCheck() never returns it. The Prisma schema
   * (prisma/schema.prisma) and SQL files (migrations/) are schema
   * artifacts, not a live database connection.
   */
  persistenceType: 'POSTGRESQL' | 'PERSISTENT_SNAPSHOT' | 'IN_MEMORY_DEV';
  isDurable: boolean;
  /** True when DATABASE_URL/PGHOST is set in the environment. */
  databaseUrlConfigured: boolean;
  /** Always false until a real PostgreSQL client is integrated. */
  postgresConnected: boolean;
  warning?: string;
  snapshotPath?: string;
}

export interface DatabaseClient {
  db: InMemoryAmalDatabase;
  transaction<T>(fn: (tx: InMemoryAmalDatabase) => Promise<T>): Promise<T>;
  healthCheck(): Promise<DatabaseHealthReport>;
  persistSnapshot(path?: string): Promise<string | null>;
  loadSnapshot(path?: string): Promise<boolean>;
  shutdown(): Promise<void>;
}

export class AmalDatabaseClient implements DatabaseClient {
  public get db(): InMemoryAmalDatabase {
    return db;
  }

  public async transaction<T>(fn: (tx: InMemoryAmalDatabase) => Promise<T>): Promise<T> {
    // Transactional boundary
    try {
      return await fn(this.db);
    } catch (err) {
      throw err;
    }
  }

  public async persistSnapshot(path?: string): Promise<string | null> {
    return saveSnapshotToFile(this.db, path);
  }

  public async loadSnapshot(path?: string): Promise<boolean> {
    return loadSnapshotFromFile(this.db, path);
  }

  public async healthCheck(): Promise<DatabaseHealthReport> {
    const start = Date.now();
    const hasDatabaseUrl = Boolean(process.env.DATABASE_URL || process.env.PGHOST);

    // Verify responsiveness of active store
    const size = this.db.users.size;
    const latencyMs = Date.now() - start;

    // NOTE: setting DATABASE_URL does NOT switch this runtime to
    // PostgreSQL. There is no pg/Prisma client in this package; the
    // active store is always the in-memory database, optionally
    // persisted to a local JSON snapshot file. Report exactly that.
    const snapshotPath = getDefaultSnapshotPath();
    const isSnapshotPersist = Boolean(
      process.env.AMAL_STORAGE_PATH ||
      process.env.AMAL_PERSIST_SNAPSHOT === 'true'
    );
    const postgresNote = hasDatabaseUrl
      ? ' DATABASE_URL is set but is not used by this runtime (no PostgreSQL client is integrated yet); it does not make this store durable.'
      : '';

    if (isSnapshotPersist && snapshotPath) {
      return {
        healthy: true,
        latencyMs,
        poolStatus: `IN_MEMORY_WITH_LOCAL_JSON_SNAPSHOT (users: ${size})`,
        persistenceType: 'PERSISTENT_SNAPSHOT',
        isDurable: true,
        databaseUrlConfigured: hasDatabaseUrl,
        postgresConnected: false,
        snapshotPath,
        warning: `Active store is in-memory with a local JSON snapshot file; this is single-process local durability, not PostgreSQL.${postgresNote}`,
      };
    }

    return {
      healthy: true,
      latencyMs,
      poolStatus: `IN_MEMORY_DEV_STORE (users: ${size})`,
      persistenceType: 'IN_MEMORY_DEV',
      isDurable: false,
      databaseUrlConfigured: hasDatabaseUrl,
      postgresConnected: false,
      warning: `Running in ephemeral in-memory dev mode: data is lost on restart unless a snapshot is persisted (AMAL_PERSIST_SNAPSHOT=true or AMAL_STORAGE_PATH).${postgresNote}`,
    };
  }

  public async shutdown(): Promise<void> {
    // Graceful release
  }
}

export const databaseClient = new AmalDatabaseClient();
export const transaction = <T>(fn: (tx: InMemoryAmalDatabase) => Promise<T>) => databaseClient.transaction(fn);
export const healthCheck = () => databaseClient.healthCheck();
export const persistSnapshot = (path?: string) => databaseClient.persistSnapshot(path);
export const loadSnapshot = (path?: string) => databaseClient.loadSnapshot(path);
