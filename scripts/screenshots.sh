#!/bin/sh
# Captures a real DISPLAY-layer screenshot of the Home bar for each theme (and stock) into screenshots/.
# Run with the TV showing a calm background (e.g. the GALLERY app) and LG Injector running (LGI_URL, LGI_DIR).
set -e
cd "$(dirname "$0")/.."
BASE=${LGI_URL:-http://127.0.0.1:4747}
LGI_DIR=${LGI_DIR:-$(pwd)/../LG Injector}
mkdir -p screenshots .dev
shot() {
  curl -s -X POST "$BASE/api/tv/apps/launch" -H 'Content-Type: application/json' -d '{"id":"com.webos.app.home"}' >/dev/null
  sleep 3.5
  curl -sf "$BASE/api/tv/screenshot" -o ".dev/$1.png"
  node -e "require('$LGI_DIR/node_modules/sharp')('.dev/$1.png').jpeg({quality:86,mozjpeg:true}).toFile('screenshots/$1.jpg').then(()=>console.log('screenshots/$1.jpg'))"
}
for t in "$@"; do
  if [ "$t" = stock ]; then
    curl -sf -X POST "$BASE/api/tv/theme/restore" -H 'Content-Type: application/json' -d '{}' >/dev/null
  else
    ./scripts/dev-apply.sh "$t" >/dev/null
  fi
  shot "$t"
done
