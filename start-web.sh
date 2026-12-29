#!/bin/bash
# AMAL Web OS — Independent Terminal Runner
# Port 3005 (Port 3000 is strictly reserved for trimedsearch)

export PATH="/opt/homebrew/bin:/usr/local/bin:/Users/irfanashraf/Library/pnpm:$PATH"
cd "$(dirname "$0")/apps/web"

echo "============================================="
echo "   Starting AMAL OS Web on Port 3005..."
echo "   URL: http://localhost:3005"
echo "============================================="

node ../../node_modules/next/dist/bin/next dev -H 0.0.0.0 -p 3005
