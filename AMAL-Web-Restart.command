#!/bin/bash
# AMAL OS Web — one-click restart (dev server, port 3005)
# Double-click this file. Log: ~/Downloads/Amal/amal-web.log
export PATH="/opt/homebrew/bin:/usr/local/bin:/Users/irfanashraf/Library/pnpm:$PATH"
cd "$HOME/Downloads/Amal" || { echo "Amal folder nahi mila"; read -p "Enter dabayein..."; exit 1; }

echo "Purana server (port 3005) band kar raha hun..."
PIDS=$(lsof -ti tcp:3005 2>/dev/null)
if [ -n "$PIDS" ]; then kill $PIDS 2>/dev/null; sleep 2; fi

echo "AMAL OS Web shuru kar raha hun: http://localhost:3005"
nohup bash "$HOME/Downloads/Amal/start-web.sh" > "$HOME/Downloads/Amal/amal-web.log" 2>&1 &
echo "Server PID: $!"

for i in $(seq 1 30); do
  sleep 2
  if curl -s -o /dev/null http://localhost:3005/; then
    echo "Server chal gaya. Browser khol raha hun..."
    open http://localhost:3005/
    exit 0
  fi
done
echo "Server 60 second mein jawab nahi de raha. Log dekhein: ~/Downloads/Amal/amal-web.log"
tail -20 "$HOME/Downloads/Amal/amal-web.log"
read -p "Band karne ke liye Enter dabayein..."
