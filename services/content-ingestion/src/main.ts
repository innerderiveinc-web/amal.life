/**
 * AMAL OS — content-ingestion service entry point.
 *
 * Honest status: this package is a LIBRARY, not a standalone server
 * or worker. It exports the ingestion pipeline pieces (licence,
 * acquisition, normalisation, validation, deduplication, provenance,
 * parsers, graph building, quarantine, review) that other code
 * imports in-process (@amal/service-content-ingestion). There is no
 * HTTP listener, file watcher or queue consumer here yet, so `start`
 * only verifies the package loads and then exits.
 */

import * as ingestion from './index.js';

export async function bootstrap(): Promise<boolean> {
  const exportCount = Object.keys(ingestion).length;
  console.log('AMAL content-ingestion library loaded (in-process use via other services).');
  console.log('No standalone server/worker exists in this package yet; exiting.');
  console.log(`Smoke check: ${exportCount} exported symbols available.`);
  return true;
}

if (process.argv[1]?.endsWith('main.js') || process.argv[1]?.endsWith('main.ts')) {
  bootstrap().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
