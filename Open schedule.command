#!/bin/sh
# Double-click to open schedule.html with the schedule.json in this folder.
# Browsers don't let a double-clicked page read files, so this serves the folder locally.
cd "$(dirname "$0")" || exit 1
url=http://localhost:4181/schedule.html
(sleep 1; open "$url") &
echo "Schedule: $url"
echo "Close this window when you are done."
exec python3 -m http.server 4181 --bind 127.0.0.1
