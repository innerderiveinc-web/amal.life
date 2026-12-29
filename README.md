# AMAL OS V1
## Muslim Life Intelligence Platform

> **From Niyyah to Amal.**  
> An intelligent Muslim life companion that helps a person understand their situation through trusted Islamic sources and turn intention into meaningful action.

---

## 1. What is AMAL OS?

AMAL is **not another Islamic utility app**. It does not treat the user's faith as a static checklist of Quran/Hadith tools and notification badges. It is a **Muslim Life Intelligence Platform** that connects:

```text
Niyyah (Intention)
  ↓
Understand (Situation & Friction)
  ↓
Evidence (Grounded Quran & Authentic Hadith)
  ↓
Personal Context (Schedule, Energy, Routine)
  ↓
Plan (Realistic Next Best Action)
  ↓
Amal (Righteous Action)
  ↓
Reflection (Calm Muhasabah without Guilt)
  ↓
Adapt (Gentle Friction Reduction)
  ↓
Growth (Long-term Barakah)
```

---

## 2. Core Architectural Pillars

- **Evidence Before Generation**: AI never invents Islamic evidence. Only approved sources (Tier 1 Quran, Tier 2 Authentic Hadith, Tier 3 Classical Tafsir) can be cited.
- **AI is Not a Mufti (Fatwa Safety Firewall)**: The system explains sources and organizes actionable routines, but strictly escalates personalized legal rulings (divorce, oaths, contract disputes) to human scholars.
- **No Shame Mechanics**: Missed worship or interrupted routines never trigger manipulative guilt or streak shaming. When struggling, the system proposes gentler plans (`Bukhari 39: "Indeed, this religion is easy"`).
- **Privacy by Design**: Sensitive spiritual behavior, private journals, and queries are protected under OWASP MASVS baseline security. Zero advertising, zero sale of religious data.

---

## 3. Monorepo Structure

```text
Amal/                       # Web monorepo (this folder)
├── apps/
│   ├── web/                # Next.js consumer platform (dev port 3005)
│   ├── admin/              # Next.js content & AI safety control plane (dev port 3006)
│   └── scholar/            # Next.js pastoral jurisprudence portal (dev port 3007)
│
│   NOTE: The mobile app is NOT in this monorepo. It lives in the
│   separate sibling folder `../amal mobile app/` (Expo / React Native,
│   25 screens, com.amal.lifeos). By the owner's decision
│   (2026-12-26), the web app and the mobile app each keep their own
│   separate codebase and their own copy of the 14 packages below;
│   they will NOT be merged into one monorepo. A fix needed in both
│   apps must be applied in each app separately.
│
├── services/
│   ├── api/                # Core HTTP API service (/api/v1/*)
│   ├── ai/                 # Multi-agent AI Gateway & Orchestrator
│   ├── retrieval/          # Hybrid vector, keyword & tier reranker
│   ├── notifications/      # Gentle contextual notification scheduler
│   └── content-ingestion/  # Islamic source verification pipeline
│
├── packages/               # 14 shared packages
│   ├── ai-runtime/
│   ├── amal-engine/        # Prayer, Qibla, Zakat & Miras calculation engines
│   ├── audit/
│   ├── auth/               # RBAC permissions & Privacy Center engine
│   ├── config/             # Environment validation & feature flags
│   ├── database/           # Prisma schema, SQL DDL migrations & canonical seeds
│   ├── events/
│   ├── evidence/           # Islamic Knowledge Graph, Quran provider & Citation validator
│   ├── journey-engine/
│   ├── policy/
│   ├── privacy/
│   ├── safety/             # Fatwa Firewall, Family Privacy & Red-Team suite
│   ├── types/              # Domain models, safety contracts & DTOs
│   └── ui/                 # Design system tokens (Apple Health + Modern Islamic Editorial)
│
├── infrastructure/         # Docker Compose, Dockerfiles & Prometheus monitoring
└── test/                   # Automated unit, integration, benchmark & red-team suites
```

---

## 4. Quick Start

### Prerequisites
- Node.js >= 20.0.0 & pnpm 9 (or Python 3.9+ for self-contained test runner)
- PostgreSQL 16 with pgvector & Redis (or run via Docker Compose)

### Running Locally (API + Web)
```bash
./start-amal.sh
```
This starts the prebuilt API (`services/api/dist/index.js`) on **port 4000**
(health: http://localhost:4000/api/v1/health) and the Next.js web app in
dev mode on **port 3005** (http://localhost:3005). Port 3000 is reserved
for another project on this machine — do not use it for AMAL.
If the API source changed since the last build, rebuild it first:
`pnpm build:api`. For the web app alone, use `./start-web.sh` (port 3005).

### Backend runtime — honest status

- **API** (`services/api`) is a raw Node `http` server (no NestJS runtime
  is actually bootstrapped, despite the Nest-style controllers present).
- **Database**: the runtime store is **in-memory**
  (`packages/database`, `InMemoryAmalDatabase`) with an optional local
  JSON snapshot file (`AMAL_PERSIST_SNAPSHOT=true` or
  `AMAL_STORAGE_PATH`; see `.env.example`). There is **no PostgreSQL or
  Redis client integrated yet**: `DATABASE_URL`/`REDIS_URL` are recognised
  by config/compose but do not connect anything, and the health
  endpoints report exactly that (`postgresConnected: false`).
- **Prisma/SQL**: `packages/database/prisma/schema.prisma` and the SQL
  files in `packages/database/migrations/` are schema artifacts for a
  future PostgreSQL integration. Prisma is not a dependency and no
  Prisma client is generated or used.
- **Database scripts** (build first: `pnpm --filter @amal/database run build`):
  `pnpm db:migrate` only *lists* the SQL files on disk and applies
  nothing; `pnpm db:seed` seeds the in-memory store and writes the local
  JSON snapshot; `pnpm db:reset` removes that snapshot file only when
  run with `AMAL_CONFIRM_RESET=true`.
- **Other services are libraries, not servers**: `services/ai`,
  `services/retrieval`, `services/notifications` and
  `services/content-ingestion` are imported in-process by the API.
  Each has a `start` script (`node dist/main.js`) that only smoke-checks
  that the package loads and then exits; none opens a port.
- **Environment**: copy `.env.example` (names only, values empty) to
  `.env` and fill in your own values. There are no hardcoded fallback
  credentials; in production the API fails fast if no JWT secret
  (`AMAL_JWT_SECRET`/`JWT_SECRET`, >= 32 chars) is configured.

### Verification & Testing
Run the master benchmark & safety evaluation suite:

```bash
python3 test/run-all-tests.py
```

### Starting Services via Docker
```bash
docker compose -f infrastructure/docker/docker-compose.yml up -d
```

### Deployment — Next.js Server (owner decision, 2026-12-26)
The web app runs as a **Next.js server** (`next start`), not a static
export, because it uses server features: API routes under
`src/pages/api/` and a `/api/v1/*` rewrite to the API service
(`apps/web/next.config.js`). All deploy configs follow this model:

- `netlify.toml` — Netlify Next.js runtime plugin, publish `apps/web/.next`
- `apps/web/vercel.json` — Vercel Next.js framework preset (no static `out/`)
- `railway.json` + `scripts/serve-railway.mjs` — builds web + API;
  `SERVICE=web` (default) starts the Next.js server, `SERVICE=api`
  starts the API service. Set `AMAL_API_INTERNAL_URL` on the web service
  to the API service's internal URL so `/api/v1/*` rewrites reach it.
- Root `Dockerfile` and `apps/web/Dockerfile` — build and run the
  Next.js server; `docker-compose.prod.yml` runs web + API + services
  with `AMAL_API_INTERNAL_URL=http://api:4000`. Production secrets have
  no defaults in compose: set `POSTGRES_PASSWORD`, `REDIS_PASSWORD`, and
  `JWT_SECRET` in a local `.env` file (never commit it).

`apps/web/capacitor.config.json` is a legacy wrapper config and is NOT
used: the mobile app is the separate standalone app in
`../amal mobile app/` with its own store release. Do not build a store
app from the Capacitor config.

Note: these configs were aligned by inspection on 2026-12-26; a real
build/deploy test still needs to be run before going live.

---

## 5. Documentation Directory

All documents live in the `docs/` folder (105 files). Key entry points:

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Master system design, agent orchestration, and component topologies.
- [docs/SECURITY.md](docs/SECURITY.md) — OWASP MASVS alignment, cryptographic boundaries, and threat models.
- [docs/PRIVACY.md](docs/PRIVACY.md) — Data minimization, zero-ads policy, and GDPR-compliant rights.
- [docs/AI_SAFETY.md](docs/AI_SAFETY.md) — Fatwa Firewall (Classes A–E), prompt injection defense, and red-team tests.
- [docs/EVIDENCE_GOVERNANCE.md](docs/EVIDENCE_GOVERNANCE.md) — Source hierarchy (Tiers 1–6), provenance, and citation verification.
- [docs/SCHOLAR_WORKFLOW.md](docs/SCHOLAR_WORKFLOW.md) — Pastoral case escalation, triage, and human verification.
- [docs/DATABASE.md](docs/DATABASE.md) — ERD, table definitions, relational graphs, and migrations.
- [docs/API.md](docs/API.md) — Complete OpenAPI-aligned RESTful specifications for `/api/v1/*`.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Production infrastructure, CI/CD, and rollback policies.
- [docs/TESTING.md](docs/TESTING.md) — Unit tests, integration suites, and benchmark matrices.
- [docs/OPERATIONS.md](docs/OPERATIONS.md) — Observability, telemetry, tracing, and runbooks.
