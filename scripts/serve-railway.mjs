/**
 * AMAL OS — Production runtime server (Railway / Docker / Procfile)
 *
 * Owner decision (2026-12-26): the web app runs as a Next.js SERVER
 * (`next start`), not a static export, because it uses server API routes
 * (apps/web/src/pages/api/*) and a /api/v1/* rewrite to the API service.
 *
 * SERVICE=api  -> starts the API service (services/api/dist/index.js)
 * SERVICE=web  -> starts the Next.js server for apps/web (default)
 *
 * For the web service, set AMAL_API_INTERNAL_URL to the API service's
 * internal URL so the /api/v1/* rewrite reaches it
 * (default http://127.0.0.1:4000, for local/single-host runs).
 */

import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const targetService = (process.env.SERVICE || process.env.RAILWAY_SERVICE_NAME || 'web').toLowerCase();
const port = parseInt(process.env.PORT || (targetService.includes('api') ? '4000' : '3000'), 10);

if (targetService.includes('api')) {
  console.log(`[AMAL] Starting API service on port ${port}...`);
  process.env.PORT = String(port);
  const apiPath = path.join(rootDir, 'services/api/dist/index.js');
  if (fs.existsSync(apiPath)) {
    await import(apiPath);
  } else {
    console.error(`[AMAL Error] API dist not found at ${apiPath}. Run the build first: pnpm --filter @amal/service-api... run build`);
    process.exit(1);
  }
} else {
  const webDir = path.join(rootDir, 'apps/web');
  const nextBuildDir = path.join(webDir, '.next');
  const nextBin = path.join(rootDir, 'node_modules/next/dist/bin/next');

  if (!fs.existsSync(nextBuildDir)) {
    console.error(`[AMAL Error] Next.js build not found at ${nextBuildDir}. Run the build first: pnpm --filter @amal/app-web... run build`);
    process.exit(1);
  }
  if (!fs.existsSync(nextBin)) {
    console.error(`[AMAL Error] Next.js binary not found at ${nextBin}. Run pnpm install first.`);
    process.exit(1);
  }

  console.log(`[AMAL] Starting Next.js web server on http://0.0.0.0:${port} (apps/web)`);
  const child = spawn(process.execPath, [nextBin, 'start', '-H', '0.0.0.0', '-p', String(port)], {
    cwd: webDir,
    stdio: 'inherit',
    env: { ...process.env, PORT: String(port), NODE_ENV: process.env.NODE_ENV || 'production' },
  });

  for (const signal of ['SIGTERM', 'SIGINT']) {
    process.on(signal, () => child.kill(signal));
  }
  child.on('error', (err) => {
    console.error(`[AMAL Error] Failed to start Next.js server: ${err.message}`);
    process.exit(1);
  });
  child.on('exit', (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
    } else {
      process.exit(code ?? 1);
    }
  });
}
