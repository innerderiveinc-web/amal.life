/**
 * AMAL OS — MIGRATION INVENTORY (honest status)
 *
 * There is NO PostgreSQL client in this package yet, so this script does
 * NOT connect to PostgreSQL and does NOT apply any migration. It only
 * lists the SQL files that exist on disk, in filename order, so an
 * operator can apply them deliberately (for example with psql, or via
 * the docker-entrypoint-initdb.d mount in the compose files, which runs
 * them only on first database initialisation).
 *
 * The Prisma schema (prisma/schema.prisma) is likewise a schema artifact:
 * Prisma is not a dependency of this package and no Prisma client is
 * generated or used at runtime. The runtime store is the in-memory
 * database with an optional local JSON snapshot (see client.ts).
 *
 * Usage:
 *   pnpm --filter @amal/database run build
 *   pnpm --filter @amal/database run migrate
 */

import fs from 'fs';
import path from 'path';

export function findMigrationsDir(): string | null {
  const candidates = [
    path.join(__dirname, '..', 'migrations'),
    path.join(process.cwd(), 'migrations'),
    path.join(process.cwd(), 'packages', 'database', 'migrations'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

export function listMigrationFiles(): string[] {
  const dir = findMigrationsDir();
  if (!dir) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.sql'))
    .sort();
}

/**
 * Kept under its historical name for compatibility, but it performs no
 * migration: it reports the on-disk SQL inventory and returns
 * status 'NOT_APPLIED_NO_POSTGRES_CLIENT'.
 */
export async function runProductionMigrations() {
  const dir = findMigrationsDir();
  const files = listMigrationFiles();
  const hasDatabaseUrl = Boolean(process.env.DATABASE_URL || process.env.PGHOST);

  console.log('===============================================================');
  console.log('AMAL OS: DATABASE MIGRATION INVENTORY (no migration is applied)');
  console.log('===============================================================');
  console.log('No PostgreSQL client is integrated in @amal/database yet.');
  console.log('This script does not connect to PostgreSQL and does not run SQL.');
  console.log(
    hasDatabaseUrl
      ? 'DATABASE_URL/PGHOST is set, but nothing in this runtime uses it.'
      : 'DATABASE_URL/PGHOST is not set.',
  );
  console.log('Runtime store: in-memory database + optional local JSON snapshot.');
  console.log('');

  if (!dir || files.length === 0) {
    console.log('No SQL migration files found (looked for a migrations/ folder');
    console.log('next to this package and under the current working directory).');
  } else {
    console.log(`SQL files on disk in ${dir} (${files.length}, filename order):`);
    for (const file of files) {
      console.log(`  - ${file}`);
    }
    const prefixes = files.map((file) => file.split('_')[0]);
    const duplicates = prefixes.filter((prefix, i) => prefixes.indexOf(prefix) !== i);
    if (duplicates.length > 0) {
      console.log('');
      console.log(
        `Warning: duplicate numeric prefixes (${[...new Set(duplicates)].join(', ')}). ` +
          'Resolve the intended apply order before running these against a real database.',
      );
    }
    console.log('');
    console.log('To apply them to a real PostgreSQL instance, run them in order');
    console.log('with psql (or let the compose docker-entrypoint-initdb.d mount');
    console.log('run them on first database initialisation). That step is manual');
    console.log('until a PostgreSQL client and migration runner are integrated.');
  }
  console.log('===============================================================');

  return {
    status: 'NOT_APPLIED_NO_POSTGRES_CLIENT' as const,
    migrationsDir: dir,
    files,
    databaseUrlConfigured: hasDatabaseUrl,
    postgresConnected: false,
  };
}

if (
  process.argv[1] &&
  (process.argv[1].endsWith('migrate-production.js') ||
    process.argv[1].endsWith('migrate-production.ts'))
) {
  runProductionMigrations().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
