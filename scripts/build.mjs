import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { themes } from '../src/themes.mjs';
import { createZip } from './zip.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await fs.readFile(path.join(ROOT, 'package.json'), 'utf8'));
const VERSION = pkg.version;
const DIST = path.join(ROOT, 'dist');
const PACK_DIR = path.join(DIST, 'LG-Themes');

const stockArg = process.argv.indexOf('--stock');
const stockDir = stockArg > -1 ? path.resolve(process.argv[stockArg + 1]) : '';

function countOccurrences(text, needle) {
  return text.split(needle).length - 1;
}

async function verifyAgainstStock(theme) {
  const files = new Map();
  for (const p of theme.patches) {
    if (!files.has(p.file)) files.set(p.file, await fs.readFile(path.join(stockDir, p.file), 'utf8'));
    const text = files.get(p.file);
    const found = countOccurrences(text, p.find);
    if (found !== p.count) {
      throw new Error(`${theme.id}: anchor in ${p.file} matched ${found}x, expected ${p.count}:\n${p.find.slice(0, 160)}`);
    }
    files.set(p.file, text.split(p.find).join(p.replace));
  }
  return files;
}

await fs.rm(DIST, { recursive: true, force: true });
await fs.mkdir(PACK_DIR, { recursive: true });

const zipEntries = [];
for (const t of themes) {
  const theme = {
    format: 1,
    id: t.id,
    name: t.name,
    version: VERSION,
    kind: t.kind,
    description: t.description,
    author: 'starseed-64',
    homepage: 'https://github.com/starseed-64/LG-Themes',
    target: { app: 'com.webos.app.home' },
    testedOn: t.testedOn,
    preview: 'preview.jpg',
    patches: t.patches,
  };
  if (stockDir) {
    const patched = await verifyAgainstStock(theme);
    if (process.argv.includes('--emit-patched')) {
      for (const [rel, text] of patched) {
        const out = path.join(DIST, 'patched', t.id, rel);
        await fs.mkdir(path.dirname(out), { recursive: true });
        await fs.writeFile(out, text);
      }
    }
  }
  const dir = path.join(PACK_DIR, t.id);
  await fs.mkdir(dir, { recursive: true });
  const json = Buffer.from(`${JSON.stringify(theme, null, 2)}\n`);
  await fs.writeFile(path.join(dir, 'theme.json'), json);
  zipEntries.push({ name: `LG-Themes/${t.id}/theme.json`, data: json });

  const preview = path.join(ROOT, 'screenshots', `${t.id}.jpg`);
  const hasPreview = await fs.access(preview).then(() => true, () => false);
  if (hasPreview) {
    const data = await fs.readFile(preview);
    await fs.writeFile(path.join(dir, 'preview.jpg'), data);
    zipEntries.push({ name: `LG-Themes/${t.id}/preview.jpg`, data });
  }
  console.log(`${t.id.padEnd(12)} ${theme.patches.length} patches${stockDir ? ', verified against stock' : ''}${hasPreview ? '' : ', no preview yet'}`);
}

const zipName = `LG-Themes-v${VERSION}.zip`;
await fs.writeFile(path.join(DIST, zipName), createZip(zipEntries));
console.log(`\ndist/${zipName}`);
