/**
 * AMAL OS — AI service entry point.
 *
 * Honest status: this package is a LIBRARY used in-process by the API
 * service (@amal/service-ai). There is no standalone HTTP server here
 * yet, so `start` only verifies the runtime module loads and exits.
 */

import { IntelligenceRuntimeV1 } from './runtime.js';

export async function bootstrap() {
  void IntelligenceRuntimeV1;
  console.log('AMAL Intelligence Runtime V1 library loaded (in-process use via the API service).');
  console.log('No standalone AI server exists in this package yet; exiting.');
  return true;
}

if (process.argv[1]?.endsWith('main.js') || process.argv[1]?.endsWith('main.ts')) {
  bootstrap().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
