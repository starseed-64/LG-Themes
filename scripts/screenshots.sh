#!/bin/sh
# Captures real DISPLAY-layer screenshots of the Home bar for each theme (and stock) into screenshots/,
# once per option combo: <id>.jpg, <id>-hideAppNames.jpg, ..., <id>-hideAppNames+hideSubmenu+hideRecent.jpg.
# Needs LG Injector running (LGI_URL) with the themes imported. BACKDROP_APP (default: GALLERY) is opened as the background.
set -e
cd "$(dirname "$0")/.."
BASE=${LGI_URL:-http://127.0.0.1:4747}
LGI_DIR=${LGI_DIR:-$(pwd)/../LG Injector}
COMBOS=${COMBOS:-"none hideAppNames hideSubmenu hideRecent hideAppNames+hideSubmenu hideAppNames+hideRecent hideSubmenu+hideRecent hideAppNames+hideSubmenu+hideRecent"}
mkdir -p screenshots .dev
launch() { curl -s -X POST "$BASE/api/tv/apps/launch" -H 'Content-Type: application/json' -d "{\"id\":\"$1\"}" >/dev/null; }
retry() { for i in 1 2 3; do "$@" && return 0; echo "retrying ($i)..." >&2; sleep 10; done; return 1; }
shot() {
  launch ${BACKDROP_APP:-com.webos.app.igallery}; sleep 5
  launch com.webos.app.home; sleep 4
  retry curl -sf "$BASE/api/tv/screenshot" -o ".dev/$1.png"
  node -e "require('$LGI_DIR/node_modules/sharp')('.dev/$1.png').jpeg({quality:86,mozjpeg:true}).toFile('screenshots/$1.jpg').then(()=>console.log('screenshots/$1.jpg'))"
}
for t in "$@"; do
  for combo in $COMBOS; do
    if [ "$combo" = none ]; then opts='{}'; name=$t; else
      opts="{$(echo "$combo" | sed 's/[^+]*/"&":true/g; s/+/,/g')}"; name="$t-$combo"; fi
    if [ "$t" = stock ] && [ "$combo" = none ]; then
      retry curl -sf -X POST "$BASE/api/tv/theme/restore" -H 'Content-Type: application/json' -d '{}' >/dev/null
    else
      retry curl -sf -X POST "$BASE/api/tv/theme/apply" -H 'Content-Type: application/json' -d "{\"id\":\"$t\",\"options\":$opts}" >/dev/null
    fi
    shot "$name"
  done
done
