/**
 * AMAL OS — LAYER 19: FAIL-FAST ENVIRONMENT VALIDATOR (Sections 19-20)
 * Validates critical runtime configuration on application startup.
 */

export interface EnvSchema {
  NODE_ENV: 'development' | 'test' | 'staging' | 'production';
  APP_ENV: 'local' | 'staging' | 'production';
  DATABASE_URL: string;
  REDIS_URL: string;
  PORT: number;
  JWT_SECRET: string;
}

export function validateEnv(env: Record<string, string | undefined> = process.env): EnvSchema {
  const nodeEnv = (env.NODE_ENV || 'development') as EnvSchema['NODE_ENV'];
  const appEnv = (env.APP_ENV || 'local') as EnvSchema['APP_ENV'];
  const port = parseInt(env.PORT || '4000', 10);
  // No hardcoded fallback credentials: unset values stay empty.
  // Copy .env.example to .env and set your own values.
  const databaseUrl = env.DATABASE_URL || '';
  const redisUrl = env.REDIS_URL || '';
  const jwtSecret = env.JWT_SECRET || env.AMAL_JWT_SECRET || '';

  // Fail-fast rule in production: no fallback credentials permitted
  if (nodeEnv === 'production' || appEnv === 'production') {
    if (!env.DATABASE_URL) {
      throw new Error('[FATAL] DATABASE_URL must be explicitly configured in production.');
    }
    if (!jwtSecret || jwtSecret.includes('development-secret')) {
      throw new Error('[FATAL] Secure JWT_SECRET (or AMAL_JWT_SECRET) must be explicitly provided in production.');
    }
    if (!env.REDIS_URL) {
      throw new Error('[FATAL] REDIS_URL must be explicitly configured in production.');
    }
  } else if (!databaseUrl || !jwtSecret || !redisUrl) {
    // Development-only warning: empty values are deliberate (no embedded
    // credentials). The runtime store is in-memory + local JSON snapshot
    // until a PostgreSQL/Redis client is integrated.
    console.warn(
      '[AMAL config] DEV ONLY: DATABASE_URL, REDIS_URL and/or JWT_SECRET are unset and have no hardcoded fallback. ' +
        'Copy .env.example to .env and set your own values. Do not use empty/default credentials in production.',
    );
  }

  return {
    NODE_ENV: nodeEnv,
    APP_ENV: appEnv,
    DATABASE_URL: databaseUrl,
    REDIS_URL: redisUrl,
    PORT: port,
    JWT_SECRET: jwtSecret,
  };
}
