#!/bin/bash
# AMAL OS — Independent Terminal Runner (API Port 4000 + Web Port 3005)
# Port 3000 is strictly reserved for trimedsearch — NEVER TOUCH PORT 3000.

set -e
export PATH="/opt/homebrew/bin:/usr/local/bin:/Users/irfanashraf/Library/pnpm:$PATH"
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

cleanup() {
  echo ""
  echo "Stopping AMAL OS services..."
  [ -n "$API_PID" ] && kill "$API_PID" 2>/dev/null || true
  [ -n "$WEB_PID" ] && kill "$WEB_PID" 2>/dev/null || true
  exit 0
}
trap cleanup INT TERM

echo "============================================="
echo "   Starting AMAL OS Backend API on Port 4000..."
echo "   Starting AMAL OS Web App on Port 3005..."
echo "   Web URL: http://localhost:3005"
echo "   API URL: http://localhost:4000/api/v1/health"
echo "============================================="

cd "$ROOT_DIR/services/api"
PORT=4000 node dist/index.js &
API_PID=$!

cd "$ROOT_DIR/apps/web"
node ../../node_modules/next/dist/bin/next dev -H 0.0.0.0 -p 3005 &
WEB_PID=$!

wait
