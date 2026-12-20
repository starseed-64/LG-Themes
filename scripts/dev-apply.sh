#!/bin/sh
# Dev loop: rebuild, import into a running LG Injector (LGI_URL, default :4747), apply one theme, save the TV capture.
# usage: scripts/dev-apply.sh <theme-id>
set -e
cd "$(dirname "$0")/.."
node scripts/build.mjs --stock stock/qml >/dev/null
BASE=${LGI_URL:-http://127.0.0.1:4747}
curl -sf -X POST --data-binary @dist/LG-Themes-v$(node -p "require('./package.json').version").zip "$BASE/api/themes/import" >/dev/null
mkdir -p .dev
curl -s -X POST -H 'Content-Type: application/json' -d "{\"id\":\"$1\"}" "$BASE/api/tv/theme/apply" > .dev/apply-$1.json
node -e "
const r=require('./.dev/apply-$1.json');
if(!r.ok){console.error('FAILED:',r.error||JSON.stringify(r));process.exit(1)}
require('fs').writeFileSync('.dev/$1.jpg',Buffer.from(r.screenshot.split(',')[1],'base64'));
console.log(r.log.join('\n'));"
