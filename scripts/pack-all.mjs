#!/usr/bin/env node
/**
 * pack-all.mjs — dry pack every package (npm pack) into dist/ and print size + file count,
 * so the result can be reviewed before publishing (no network, no token needed).
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, statSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const pkgs = readdirSync(join(root, 'packages'));
let total = 0;
const rows = [];

for (const p of pkgs) {
  const dir = join(root, 'packages', p);
  let out;
  try {
    out = execFileSync('npm', ['pack', '--pack-destination', dist, '--json'], { cwd: dir, encoding: 'utf8' });
  } catch (e) {
    console.error('pack failed:', p, e.stderr || e.message);
    process.exit(1);
  }
  const info = JSON.parse(out)[0];
  const size = statSync(join(dist, info.filename)).size;
  total += size;
  rows.push({
    name: info.name,
    version: info.version,
    file: info.filename,
    sizeKB: (size / 1024).toFixed(1),
    files: info.files.length,
    unpackedKB: (info.unpackedSize / 1024).toFixed(1),
  });
}

rows.sort((a, b) => a.name.localeCompare(b.name));
console.log('| Package | Version | Files | Packed (KB) | Unpacked (KB) | Tarball |');
console.log('| --- | --- | --- | --- | --- | --- |');
for (const r of rows) console.log(`| ${r.name} | ${r.version} | ${r.files} | ${r.sizeKB} | ${r.unpackedKB} | ${r.file} |`);
console.log(`\nTotal: ${rows.length} packages, ${(total / 1024).toFixed(1)} KB packed → ${dist}`);
