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

const OPTIONS = ['hideAppNames', 'hideSubmenu', 'hideRecent'];
const OPTION_KEYS = [];
for (let mask = 1; mask < 1 << OPTIONS.length; mask++) OPTION_KEYS.push(OPTIONS.filter((_, i) => mask & (1 << i)).join('+'));
const zipEntries = [];
const singleZips = [];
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
    previews: {},
    patches: t.patches,
  };
  const optionShots = [];
  for (const key of OPTION_KEYS) {
    const src = path.join(ROOT, 'screenshots', `${t.id}-${key}.jpg`);
    if (await fs.access(src).then(() => true, () => false)) {
      const name = `preview-${key.replaceAll('+', '-')}.jpg`;
      theme.previews[key] = name;
      optionShots.push({ name, data: await fs.readFile(src) });
    }
  }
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
  const files = [{ name: 'theme.json', data: json }];

  const preview = path.join(ROOT, 'screenshots', `${t.id}.jpg`);
  const hasPreview = await fs.access(preview).then(() => true, () => false);
  if (hasPreview) {
    const data = await fs.readFile(preview);
    files.push({ name: 'preview.jpg', data });
  }
  files.push(...optionShots);
  for (const f of files) {
    if (f.name !== 'theme.json') await fs.writeFile(path.join(dir, f.name), f.data);
    zipEntries.push({ name: `LG-Themes/${t.id}/${f.name}`, data: f.data });
  }
  const single = `LG-Theme-${t.id}-v${VERSION}.zip`;
  await fs.writeFile(path.join(DIST, single), createZip(files.map((f) => ({ name: `${t.id}/${f.name}`, data: f.data }))));
  singleZips.push(single);
  console.log(`${t.id.padEnd(12)} ${theme.patches.length} patches${stockDir ? ', verified against stock' : ''}${hasPreview ? '' : ', no preview yet'}, ${optionShots.length} option previews`);
}

const zipName = `LG-Themes-v${VERSION}.zip`;
await fs.writeFile(path.join(DIST, zipName), createZip(zipEntries));
console.log(`\ndist/${zipName}`);
for (const z of singleZips) console.log(`dist/${z}`);
