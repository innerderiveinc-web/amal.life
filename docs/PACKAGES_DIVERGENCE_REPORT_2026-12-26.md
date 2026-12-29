# AMAL OS — Shared Packages Divergence Report

> **Owner decision (2026-12-26):** The web app and the mobile app each
> keep their own separate codebase and their own copy of these packages.
> They will not be merged into a single monorepo, and no routine sync
> between the two folders will be run. This report is kept as a record
> of how the two copies compared on this date; the sync script remains
> available only as an optional, manual, dry-run-first tool if the
> owner ever asks for a one-off copy.

Date: 2026-12-26
Compared:

- Web monorepo: `~/Downloads/Amal/packages/`
- Mobile app: `~/Downloads/amal mobile app/packages/`

Method: top-level listing of all 14 packages on both sides, full read of all
28 `package.json` files, and `src/` metadata comparison (entry counts,
newest files, sizes/dates of key files). File contents were **not**
hash-compared, and nothing was copied, moved, deleted, or overwritten
during this check. No sync has been executed.

## Headline findings

1. **13 of 14 packages look identical in `src/`** by entry count, newest
   file, and sampled sizes/dates. The duplication is real, but so far it
   has mostly not drifted.
2. **`amal-engine` has diverged in BOTH directions** (details below).
   A blind web-to-mobile copy would regress mobile's newer Zakat/Miras
   and Prayer/Qibla engines; a blind mobile-to-web copy would lose web's
   newer Sirah/Shama'il engine.
3. **Every `package.json` differs intentionally**: same name
   (`@amal/<package>`), same version (`1.0.0` everywhere), same scripts
   and dependencies — but web points `main`/`types` at `dist/`, mobile
   points them at `src/index.ts` (Metro consumes TypeScript source).
   Copying web `package.json` files over mobile would break mobile
   imports. Mobile `package.json` files were bulk-edited on 2026-11-20,
   which is why they look "newer"; that edit is the entry-point change.
4. Folder timestamps are misleading: web `packages/` shows 2026-11-21 and
   mobile shows 2026-11-18 mainly because of `node_modules` installs,
   not source changes. Web `types` and `ui` have no `node_modules`;
   mobile has it in all 14 packages.
5. All versions are `1.0.0`, so version numbers give no signal about
   which copy is newer.

## Per-package comparison

`src entries` counts files + folders under `src/` (recursive).
"Newest src" is the most recently modified file under `src/`.

| Package | src entries web/mobile | Newest src (web) | Newest src (mobile) | Verdict |
|---|---|---|---|---|
| ai-runtime | 1 / 1 | 2026-10-07 `index.ts` (2,172 B) | same | Identical (metadata) |
| amal-engine | 68 / 70 | 2026-11-18 `sirah-shamail-engine.ts` (76,421 B) | 2026-12-07 `zakat-inheritance-engine.ts` (32,555 B) | **Diverged both ways** |
| audit | 2 / 2 | 2026-10-07 `index.ts` (1,008 B) | same | Identical (metadata) |
| auth | 19 / 19 | 2026-10-07 compiled `auth.service.*` | same | Identical (metadata) |
| config | 2 / 2 | 2026-10-07 `index.ts` (2,955 B) | same | Identical (metadata) |
| database | 29 / 29 | 2026-10-26 `migrate-production.ts` (2,148 B) | same | Identical (metadata) |
| events | 1 / 1 | 2026-10-07 `index.ts` (2,086 B) | same | Identical (metadata) |
| evidence | 45 / 45 | 2026-10-30 `treasures-canonical-corpus.ts` (40,797 B) | same | Identical (metadata) |
| journey-engine | 7 / 7 | 2026-10-08 `index.ts` (226 B) | same | Identical (metadata) |
| policy | 14 / 14 | 2026-10-07 `tamper-evident-audit.ts` (2,542 B) | same | Identical (metadata) |
| privacy | 3 / 3 | 2026-10-07 `context-firewall.ts` (1,209 B) | same | Identical (metadata) |
| safety | 4 / 4 | 2026-10-23 `fatwa-firewall.ts` (8,256 B) | same | Identical (metadata) |
| types | 55 / 55 | 2026-10-23 `api.ts` (3,610 B) | same | Identical (metadata) |
| ui | 3 / 3 | 2026-10-24 `theme.ts` (3,908 B) | same | Identical (metadata) |

Top-level shape is the same on both sides for every package
(`src/`, `dist/`, `package.json`, `tsconfig.json`, usually
`node_modules/`; `database` additionally has `migrations/` and
`prisma/` on both sides). `tsconfig.json` sizes match per package.

## amal-engine divergence in detail

| File | Web copy | Mobile copy | Newer side |
|---|---|---|---|
| `src/sirah-shamail-engine.ts` | 76,421 B, 2026-11-18 | 59,145 B, 2026-10-08 | **Web** |
| `src/zakat-inheritance-engine.ts` | 18,724 B, 2026-10-08 | 32,555 B, 2026-12-07 | **Mobile** |
| `src/prayer-qibla-engine.ts` | 10,757 B, 2026-10-13 | 11,456 B, 2026-11-20 | **Mobile** |
| `src/__tests__/zakat-inheritance-engine.test.ts` | absent | 5,309 B, 2026-11-21 | **Mobile only** |
| `src/signature-capabilities-engine.ts` | 49,523 B, 2026-11-14 | 49,523 B, 2026-11-14 | Same |

The 68 vs 70 entry count is exactly the mobile-only `__tests__/` folder
and its test file. Everything else sampled matches.

## Which side is canonical?

Neither side is fully canonical today:

- For 13 packages the copies appear identical, so either could be
  declared canonical without loss.
- For `amal-engine`, web holds the newer Sirah engine while mobile
  holds the newer Zakat/Miras + Prayer/Qibla engines and the only test.
  Both sides have work the other lacks.

Recommended direction: treat the **web monorepo (`~/Downloads/Amal`) as
canonical**, but first merge mobile's newer `amal-engine` files
(`zakat-inheritance-engine.ts`, `prayer-qibla-engine.ts`,
`__tests__/zakat-inheritance-engine.test.ts`) back into web, so web
becomes a true superset. After that, one-way web-to-mobile sync is safe.
The permanent fix is a single monorepo (mobile as `Amal/apps/mobile`)
so the packages exist exactly once.

## Risks

- **Entry-point breakage:** syncing `package.json` web-to-mobile changes
  `main`/`types` from `src/index.ts` to `dist/...` and can break Metro
  resolution. The sync script therefore excludes `package.json`.
- **Silent regression:** without `--update`, rsync would overwrite
  mobile's Dec-2026 Zakat engine with web's Oct-2026 copy. The script
  uses `--update` so mobile-newer files are never overwritten.
- **Stale `dist/`:** both sides carry committed `dist/` folders; they
  are excluded from sync and should be rebuilt, not copied.
- **Compiled files inside `src/`:** `auth/src` contains `.js`/`.d.ts`
  build output on both sides; harmless today, but it pollutes source.
- **Unneeded server packages on mobile:** `database` (with Prisma
  migrations), `audit`, `ai-runtime` etc. ship inside the mobile
  folder even though the mobile app is on-device; they add size and
  confusion, and `database`/`auth`/`evidence` pull each other in as
  workspace dependencies.
- **No version signal:** everything is `1.0.0`; future drift will again
  be invisible without a diff.

## Safe sync script

Created: `~/Downloads/Amal/scripts/sync-packages-to-mobile.sh`
(It has **not** been run.)

What it does:

- Defaults to **dry-run** (`rsync -n`): prints exactly what would be
  copied, changes nothing.
- Requires explicit `--apply`, and even then asks you to type `SYNC`.
- Syncs only `packages/` source, excluding `node_modules/`, `dist/`,
  `.turbo/`, `*.tsbuildinfo`, `.DS_Store`, and `package.json`
  (entry-point protection, see above).
- Uses `--update` (never overwrite a mobile-newer file) and
  `--checksum` (accurate change detection), and **never** `--delete`
  (mobile-only files such as the amal-engine test are preserved).
- Handles the space in `amal mobile app` via quoted paths.

How to use it safely:

1. Back up first:
   `cp -R "$HOME/Downloads/amal mobile app/packages" "$HOME/Downloads/amal-mobile-packages-backup-$(date +%Y%m%d-%H%M)"`
2. Dry-run and read the list:
   `bash ~/Downloads/Amal/scripts/sync-packages-to-mobile.sh`
3. If the list is expected (today it should mainly propose the newer
   web `sirah-shamail-engine.ts`), apply:
   `bash ~/Downloads/Amal/scripts/sync-packages-to-mobile.sh --apply`
4. Verify the mobile app still works:
   `cd "$HOME/Downloads/amal mobile app" && pnpm install && pnpm typecheck && pnpm test`
5. Re-run the dry-run; a clean/empty list (apart from intentional
   mobile-newer files) means the sides match.

Note: because of `--update`, after a sync the mobile-newer amal-engine
files remain different from web by design, until they are merged back
into web (recommended) or the projects are unified into one monorepo.

## Decision still needed from Irfan

1. Confirm canonical direction: web monorepo as source of truth
   (recommended), with mobile's newer amal-engine files merged back
   into web first — or the reverse?
2. Approve the eventual single-monorepo merge (mobile into
   `Amal/apps/mobile`, deleting the duplicated `packages/`), which is
   the only permanent cure for this duplication.
