/**
 * AMAL OS — SEED ENTRY POINT
 *
 * Seeds the in-memory database (@amal/database) with the canonical seed
 * data (Islamic sources, passages, topics, concepts, evidence edges,
 * scholars, journey templates) and writes the result to the local JSON
 * snapshot file so a subsequently started API can load it.
 *
 * This does NOT seed PostgreSQL: no PostgreSQL client is integrated yet.
 *
 * Usage:
 *   pnpm --filter @amal/database run build
 *   pnpm --filter @amal/database run seed
 * Snapshot target: AMAL_STORAGE_PATH, or .amal-data/amal-db.json under
 * the current working directory (see persistence.ts).
 */

import { db } from './index.js';
import { getDefaultSnapshotPath, saveSnapshotToFile } from './persistence.js';
import { SEED_JOURNEY_TEMPLATES } from './seeds/journeys.js';

export async function seedDatabase(): Promise<{
  counts: Record<string, number>;
  snapshotPath: string | null;
}> {
  // Idempotent: seedDefaults() upserts by id into the in-memory maps.
  db.seedDefaults();

  const counts: Record<string, number> = {
    sources: db.sources.size,
    passages: db.passages.size,
    topics: db.topics.size,
    concepts: db.concepts.size,
    evidenceEdges: db.edges.size,
    scholars: db.scholars.size,
    journeyTemplates: Array.isArray(SEED_JOURNEY_TEMPLATES)
      ? SEED_JOURNEY_TEMPLATES.length
      : Object.keys(SEED_JOURNEY_TEMPLATES as Record<string, unknown>).length,
    users: db.users.size,
  };

  const snapshotPath = await saveSnapshotToFile(db);
  return { counts, snapshotPath };
}

if (
  process.argv[1] &&
  (process.argv[1].endsWith('seed.js') || process.argv[1].endsWith('seed.ts'))
) {
  seedDatabase()
    .then(({ counts, snapshotPath }) => {
      console.log('AMAL OS seed complete (in-memory store; not PostgreSQL).');
      for (const [name, count] of Object.entries(counts)) {
        console.log(`  ${name}: ${count}`);
      }
      if (snapshotPath) {
        console.log(`Snapshot written to: ${snapshotPath}`);
      } else {
        console.log(
          `Warning: snapshot could not be written (target: ${getDefaultSnapshotPath() ?? 'unresolved'}). ` +
            'Seed data exists only in this process and is now discarded.',
        );
        process.exitCode = 1;
      }
    })
    .catch((err) => {
      console.error(err);
      process.exitCode = 1;
    });
}
