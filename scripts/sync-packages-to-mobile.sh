#!/bin/bash
# AMAL OS — sync shared packages: web monorepo -> mobile app
#
# Direction (ONE WAY ONLY):
#   FROM: ~/Downloads/Amal/packages/
#   TO:   ~/Downloads/amal mobile app/packages/
#
# Safety defaults:
#   * DRY-RUN by default. Nothing is copied unless you pass --apply.
#   * --apply still asks you to type SYNC before copying anything.
#   * NO --delete: files that exist only on the mobile side are never removed.
#   * --update: a file that is NEWER on the mobile side is never overwritten
#     by an older web copy. (Important: mobile amal-engine has newer
#     zakat-inheritance-engine.ts and prayer-qibla-engine.ts than web.)
#   * package.json files are EXCLUDED on purpose. Mobile package.json files
#     point "main"/"types" at src/index.ts (Metro reads TypeScript source),
#     while web ones point at dist/. Copying web package.json over mobile
#     would break mobile imports. If you change dependencies/scripts in a
#     web package.json, mirror that edit into the mobile package.json by
#     hand, keeping its src/index.ts entry points.
#   * node_modules, dist, .turbo and *.tsbuildinfo are never synced.
#
# Before --apply: take a backup first, e.g.
#   cp -R "$HOME/Downloads/amal mobile app/packages" "$HOME/Downloads/amal-mobile-packages-backup-$(date +%Y%m%d-%H%M)"
#
# Usage:
#   bash ~/Downloads/Amal/scripts/sync-packages-to-mobile.sh           # dry-run, shows what WOULD change
#   bash ~/Downloads/Amal/scripts/sync-packages-to-mobile.sh --apply   # actually copy (asks for confirmation)
#
# See docs/PACKAGES_DIVERGENCE_REPORT_2026-12-26.md for the full comparison.

set -euo pipefail

SRC="$HOME/Downloads/Amal/packages/"
DST="$HOME/Downloads/amal mobile app/packages/"
APPLY=0

for arg in "$@"; do
  case "$arg" in
    --apply) APPLY=1 ;;
    -h|--help)
      echo "Usage: $0 [--apply]"
      echo "  (no flag)  Dry-run only: list what would be copied, change nothing."
      echo "  --apply    Copy web packages to mobile (asks you to type SYNC first)."
      exit 0
      ;;
    *)
      echo "ERROR: unknown argument: $arg" >&2
      echo "Usage: $0 [--apply]" >&2
      exit 2
      ;;
  esac
done

if [ ! -d "$SRC" ]; then
  echo "ERROR: source folder not found: $SRC" >&2
  exit 1
fi
if [ ! -d "$DST" ]; then
  echo "ERROR: destination folder not found: $DST" >&2
  exit 1
fi
if ! command -v rsync >/dev/null 2>&1; then
  echo "ERROR: rsync not found on this Mac." >&2
  exit 1
fi

echo "============================================================"
echo " AMAL OS shared-packages sync (web -> mobile, one way)"
echo " FROM: $SRC"
echo " TO:   $DST"
echo "============================================================"
echo "WARNINGS:"
echo " - package.json is excluded (mobile entry points must stay src/index.ts)."
echo " - Files newer on the mobile side are protected (--update)."
echo " - Nothing on the mobile side is ever deleted (no --delete)."
echo " - amal-engine has diverged BOTH ways: web has a newer"
echo "   sirah-shamail-engine.ts; mobile has newer zakat-inheritance-engine.ts"
echo "   and prayer-qibla-engine.ts. Review the dry-run list carefully."
echo ""

RSYNC_ARGS=(
  -a
  --update
  --checksum
  --itemize-changes
  --human-readable
  --exclude 'node_modules/'
  --exclude 'dist/'
  --exclude '.turbo/'
  --exclude '*.tsbuildinfo'
  --exclude 'package.json'
  --exclude '.DS_Store'
)

if [ "$APPLY" -eq 0 ]; then
  echo "DRY-RUN mode: nothing will be copied. Files listed below WOULD change:"
  echo "--------------------------------------------------------------------"
  rsync -n "${RSYNC_ARGS[@]}" "$SRC" "$DST"
  echo "--------------------------------------------------------------------"
  echo "Dry-run finished. No files were changed."
  echo "If the list above looks right, back up the mobile packages folder, then run:"
  echo "  bash \"$0\" --apply"
  exit 0
fi

echo "APPLY mode requested. This will copy the files a dry-run lists into:"
echo "  $DST"
echo "Make sure you have a backup of that folder first."
printf "Type SYNC to continue, anything else to abort: "
read -r CONFIRM
if [ "$CONFIRM" != "SYNC" ]; then
  echo "Aborted. Nothing was copied."
  exit 0
fi

rsync "${RSYNC_ARGS[@]}" "$SRC" "$DST"

echo ""
echo "Sync finished. Suggested checks before committing to this state:"
echo "  cd \"$HOME/Downloads/amal mobile app\" && pnpm install && pnpm typecheck && pnpm test"
echo "Also re-run this script without --apply: a clean result means both sides match"
echo "(except package.json entry points and any mobile-newer files, by design)."
