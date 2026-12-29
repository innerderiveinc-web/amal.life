import { Controller, Get } from '@nestjs/common';

/**
 * Honest health reporting.
 *
 * This service currently runs on the in-memory database
 * (@amal/database) with an optional local JSON snapshot. PostgreSQL,
 * Redis, object storage, a queue and an external AI gateway are NOT
 * connected from this runtime, so they are reported as NOT_CONNECTED /
 * NOT_CHECKED instead of fabricated UP statuses, latencies or versions.
 * When a real client for a dependency is integrated, replace its entry
 * with an actual probe result.
 */
export interface DependencyStatus {
  status: 'UP' | 'DOWN' | 'NOT_CONNECTED' | 'NOT_CHECKED';
  latencyMs: number | null;
  note?: string;
}

export interface HealthResponse {
  status: 'OK' | 'DEGRADED';
  timestamp: string;
  uptimeSeconds: number;
  store?: string;
  dependencies?: Record<string, DependencyStatus>;
}

function dependencyReport(): Record<string, DependencyStatus> {
  const snapshotEnabled = Boolean(
    process.env.AMAL_STORAGE_PATH || process.env.AMAL_PERSIST_SNAPSHOT === 'true',
  );
  return {
    InMemoryStore: {
      status: 'UP',
      latencyMs: null,
      note: snapshotEnabled
        ? 'Active store: in-memory with local JSON snapshot persistence.'
        : 'Active store: ephemeral in-memory (no snapshot persistence enabled).',
    },
    PostgreSQL: {
      status: 'NOT_CONNECTED',
      latencyMs: null,
      note: 'No PostgreSQL client is integrated yet; DATABASE_URL, the Prisma schema and SQL migrations are not a live connection.',
    },
    Redis: { status: 'NOT_CONNECTED', latencyMs: null, note: 'No Redis client is integrated yet.' },
    ObjectStorage: { status: 'NOT_CONNECTED', latencyMs: null, note: 'No object-storage client is integrated yet.' },
    Queue: { status: 'NOT_CONNECTED', latencyMs: null, note: 'No queue/worker client is integrated yet.' },
    AIGateway: {
      status: 'NOT_CHECKED',
      latencyMs: null,
      note: 'AI runs in-process via @amal/service-ai; no external gateway probe is performed here.',
    },
  };
}

@Controller('health')
export class HealthController {
  private startTime = Date.now();

  @Get()
  getHealth(): HealthResponse {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor((Date.now() - this.startTime) / 1000),
      store: 'in-memory (@amal/database), optional local JSON snapshot; not PostgreSQL',
    };
  }

  @Get('live')
  getLiveness(): { status: string } {
    return { status: 'LIVE' };
  }

  @Get('ready')
  getReadiness(): HealthResponse {
    return {
      // Ready to serve from the in-memory store; external dependencies
      // listed below are not connected and must not be assumed ready.
      status: 'DEGRADED',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor((Date.now() - this.startTime) / 1000),
      store: 'in-memory (@amal/database), optional local JSON snapshot; not PostgreSQL',
      dependencies: dependencyReport(),
    };
  }

  @Get('dependencies')
  getDependencies() {
    return dependencyReport();
  }
}
