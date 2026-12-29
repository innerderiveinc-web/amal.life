/**
 * AMAL OS — notifications service entry point.
 *
 * Honest status: this package is a LIBRARY, not a standalone server.
 * It exports the gentle-notification engines (consent, fatigue,
 * collision, suppression, templates, orchestration) that the API
 * service imports in-process (@amal/service-notifications). There is
 * no HTTP listener, scheduler loop or queue consumer here yet, so
 * `start` only verifies the package loads and then exits.
 */

import { GentleNotificationEngine } from './index.js';

export async function bootstrap(): Promise<boolean> {
  const sample = GentleNotificationEngine.composeMuhasabahReminder();
  console.log('AMAL notifications library loaded (in-process use via the API service).');
  console.log('No standalone server/scheduler exists in this package yet; exiting.');
  console.log(`Smoke check composeMuhasabahReminder(): "${sample.title}"`);
  return true;
}

if (process.argv[1]?.endsWith('main.js') || process.argv[1]?.endsWith('main.ts')) {
  bootstrap().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
