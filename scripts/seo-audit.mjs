#!/usr/bin/env node
/**
 * seo-audit.mjs — score the npm SEO of every package in the monorepo (npm search + npm page).
 * Run:  node scripts/seo-audit.mjs            -> offline score only
 *       node scripts/seo-audit.mjs --npm      -> also real npm search rank + downloads
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgsDir = join(root, 'packages');
const withNpm = process.argv.includes('--npm');

/** Target queries the package wants to rank for (used with --npm) */
const TARGET_QUERIES = {
  'vietnamese-number-to-words': ['vietnamese number to words', 'number to words vietnamese', 'doc so thanh chu'],
  'so-thanh-chu': ['so thanh chu', 'doc so thanh chu', 'doc so'],
  'vnd-in-words': ['so tien bang chu', 'amount in words vietnamese', 'vnd in words'],
  'vietnamese-words-to-number': ['vietnamese words to number', 'chu thanh so', 'words to number vietnamese'],
  'vietnamese-date-words': ['ngay thang nam bang chu', 'vietnamese date words', 'doc ngay thang nam'],
};

function scorePackage(name, pkg, dir) {
  const items = [];
  const add = (label, points, max, detail) => items.push({ label, points, max, detail });

  // 1. The package name carries the main keyword
  const nameKw = name.split('-').length >= 3 || /\d/.test(name) === false;
  add('keyword-rich name', nameKw ? 10 : 6, 10, `${name} (${name.length} chars)`);

  // 2. Description: length + names the domain and the key features (npm search reads it)
  const d = pkg.description || '';
  let dPts = 0;
  if (d.length >= 90) dPts += 6;
  if (d.length >= 120) dPts += 4;
  if (/vietnamese|vnd/i.test(d)) dPts += 3;
  if (/zero[- ]dependenc|typescript|esm|bigint|cli/i.test(d)) dPts += 2;
  add('description', dPts, 15, `${d.length} chars`);

  // 3. Keywords
  const kw = pkg.keywords || [];
  const noDiacritic = (kw || []).filter((k) => /\s/.test(k)).length;
  let kPts = 0;
  if (kw.length >= 10) kPts += 5;
  if (kw.length >= 18) kPts += 5;
  if (noDiacritic >= 3) kPts += 5;
  add('keywords', kPts, 15, `${kw.length} keywords, ${noDiacritic} multi-word phrases (accent-free search queries)`);

  // 4. README
  const readmePath = join(dir, 'README.md');
  const readme = existsSync(readmePath) ? readFileSync(readmePath, 'utf8') : '';
  let rPts = 0;
  const rNotes = [];
  if (readme.length >= 1500) { rPts += 4; } else rNotes.push('too short');
  if (readme.length >= 3000) rPts += 3;
  if (/^#\s+.*$/.test(readme)) rPts += 2;
  if (readme.includes('shields.io')) { rPts += 3; } else rNotes.push('missing badges');
  if (/```(js|bash|ts)/.test(readme)) rPts += 3; else rNotes.push('missing code block');
  if (/\|\s*Function\s*\|/.test(readme)) rPts += 3; else rNotes.push('missing API table');
  if (readme.includes('npm i ') || readme.includes('npm install ')) rPts += 2;
  if (/FAQ/.test(readme)) rPts += 2; else rNotes.push('missing FAQ');
  if (readme.includes('npmjs.com/package/') && readme.split('npmjs.com/package/').length > 2) rPts += 3; else rNotes.push('missing links to sibling packages');
  add('README', rPts, 25, rNotes.length ? 'missing: ' + rNotes.join(', ') : 'complete');

  // 5. Packaging / DX
  let pPts = 0;
  if (pkg.types || (pkg.exports && JSON.stringify(pkg.exports).includes('.d.ts'))) pPts += 4;
  if (pkg.exports && pkg.exports['.'] && pkg.exports['.'].import && pkg.exports['.'].require) pPts += 4;
  if (pkg.license) pPts += 2;
  if (pkg.engines) pPts += 1;
  if (pkg.files) pPts += 1;
  if (pkg.sideEffects === false) pPts += 1;
  if (pkg.homepage && !/npmjs\.com/.test(pkg.homepage)) pPts += 2; // a dedicated homepage is a stronger SEO signal
  add('packaging & DX', pPts, 15, pkg.homepage && /npmjs\.com/.test(pkg.homepage) ? 'homepage points at npmjs (a dedicated site + GitHub repo is better)' : '');

  // 6. Test + changelog
  let tPts = 0;
  const testDir = join(dir, 'test');
  if (existsSync(testDir) && readdirSync(testDir).length) tPts += 6;
  if (existsSync(join(dir, 'CHANGELOG.md'))) tPts += 4;
  add('tests & changelog', tPts, 10, existsSync(join(dir, 'CHANGELOG.md')) ? '' : 'missing CHANGELOG.md');

  // 7. Repo metadata (repository/bugs) — npm quality score + link juice
  let mPts = 0;
  if (pkg.repository) mPts += 5;
  if (pkg.bugs) mPts += 3;
  if (pkg.author && typeof pkg.author === 'object') mPts += 2;
  add('repo metadata', mPts, 10, pkg.repository ? '' : 'missing repository/bugs (needs a public GitHub repo)');

  const total = items.reduce((s, i) => s + i.points, 0);
  const max = items.reduce((s, i) => s + i.max, 0);
  return { items, total, max, readmeLen: readme.length };
}

async function npmFacts(name) {
  const out = { downloads: null, ranks: {} };
  try {
    const r = await fetch(`https://api.npmjs.org/downloads/point/last-month/${name}`);
    const j = await r.json();
    out.downloads = j.downloads ?? null;
  } catch { /* ignore */ }
  for (const q of TARGET_QUERIES[name] || []) {
    try {
      const u = new URL('https://registry.npmjs.org/-/v1/search');
      u.searchParams.set('text', q);
      u.searchParams.set('size', '250');
      const j = await (await fetch(u)).json();
      const idx = j.objects.findIndex((o) => o.package.name === name);
      out.ranks[q] = idx === -1 ? '>250' : idx + 1;
    } catch { out.ranks[q] = 'error'; }
  }
  return out;
}

const dirs = readdirSync(pkgsDir).filter((d) => existsSync(join(pkgsDir, d, 'package.json')));
const rows = [];
for (const dir of dirs) {
  const dirPath = join(pkgsDir, dir);
  const pkg = JSON.parse(readFileSync(join(dirPath, 'package.json'), 'utf8'));
  const s = scorePackage(pkg.name, pkg, dirPath);
  const facts = withNpm ? await npmFacts(pkg.name) : null;
  rows.push({ dir, pkg, s, facts });
}

rows.sort((a, b) => b.s.total - a.s.total);

const bar = (p, m) => '█'.repeat(Math.round((p / m) * 10)).padEnd(10, '·');
let md = '# SEO audit — Vietnamese number/text package ecosystem\n\n';
md += `Scored on: name, description, keywords, README, packaging/DX, tests, repo metadata.\n\n`;
md += '| Package | Score | Max | Downloads 30d | npm search rank |\n| --- | --- | --- | --- | --- |\n';
for (const r of rows) {
  const ranks = r.facts ? Object.entries(r.facts.ranks).map(([q, k]) => `${q}: #${k}`).join('<br>') : '';
  md += `| \`${r.pkg.name}\` | **${r.s.total}** | ${r.s.max} | ${r.facts ? (r.facts.downloads ?? '–') : ''} | ${ranks} |\n`;
}
md += '\n';
for (const r of rows) {
  md += `## ${r.pkg.name} — ${r.s.total}/${r.s.max}\n\n`;
  md += '| Item | Score | Notes |\n| --- | --- | --- |\n';
  for (const i of r.s.items) md += `| ${i.label} | ${bar(i.points, i.max)} ${i.points}/${i.max} | ${i.detail || ''} |\n`;
  md += '\n';
}

console.log(md);
