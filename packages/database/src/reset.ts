/**
 * AMAL OS — LOCAL SNAPSHOT RESET (guarded)
 *
 * The runtime store is in-memory with an optional local JSON snapshot;
 * there is no PostgreSQL database to reset from this package yet. This
 * script therefore only removes the local snapshot file, and only when
 * explicitly confirmed:
 *
 *   AMAL_CONFIRM_RESET=true pnpm --filter @amal/database run reset
 *
 * Without that confirmation it prints what it would remove and exits
 * without deleting anything. Snapshot target: AMAL_STORAGE_PATH, or
 * .amal-data/amal-db.json under the current working directory.
 */

import fs from 'fs';
import { getDefaultSnapshotPath } from './persistence.js';

export function resetLocalSnapshot(): { removed: boolean; snapshotPath: string | null } {
  const snapshotPath = getDefaultSnapshotPath();
  if (!snapshotPath) {
    console.log('Could not resolve a snapshot path in this environment; nothing removed.');
    return { removed: false, snapshotPath };
  }

  if (process.env.AMAL_CONFIRM_RESET !== 'true') {
    console.log('Reset NOT performed (guarded).');
    console.log(`It would remove only the local JSON snapshot file: ${snapshotPath}`);
    console.log('No PostgreSQL database is connected from this package, so nothing');
    console.log('else would be reset. To proceed, re-run with:');
    console.log('  AMAL_CONFIRM_RESET=true pnpm --filter @amal/database run reset');
    return { removed: false, snapshotPath };
  }

  if (!fs.existsSync(snapshotPath)) {
    console.log(`No snapshot file at ${snapshotPath}; nothing to remove.`);
    return { removed: false, snapshotPath };
  }

  fs.unlinkSync(snapshotPath);
  console.log(`Removed local JSON snapshot: ${snapshotPath}`);
  console.log('Next API start will begin from seed defaults in memory.');
  return { removed: true, snapshotPath };
}

if (
  process.argv[1] &&
  (process.argv[1].endsWith('reset.js') || process.argv[1].endsWith('reset.ts'))
) {
  try {
    resetLocalSnapshot();
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  }
}
