#!/usr/bin/env node
/**
 * seo-audit.mjs — chấm điểm SEO cho từng package trong monorepo (npm search + trang npm).
 * Chạy:  node scripts/seo-audit.mjs            -> điểm offline
 *        node scripts/seo-audit.mjs --npm      -> kèm thứ hạng trên npm search + downloads thật
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgsDir = join(root, 'packages');
const withNpm = process.argv.includes('--npm');

/** Truy vấn mục tiêu mà package muốn đứng top (dùng khi --npm) */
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

  // 1. Tên package chứa từ khoá chính
  const nameKw = name.split('-').length >= 3 || /\d/.test(name) === false;
  add('tên có từ khoá rõ ràng', nameKw ? 10 : 6, 10, `${name} (${name.length} ký tự)`);

  // 2. Description: độ dài + có cả tiếng Anh và tiếng Việt
  const d = pkg.description || '';
  let dPts = 0;
  if (d.length >= 90) dPts += 6;
  if (d.length >= 120) dPts += 4;
  if (/vietnamese|vnd|tiếng việt/i.test(d)) dPts += 3;
  if (/[àáảãạăâđêôơư]/i.test(d)) dPts += 2;
  add('description', dPts, 15, `${d.length} ký tự`);

  // 3. Keywords
  const kw = pkg.keywords || [];
  const noDiacritic = (kw || []).filter((k) => /\s/.test(k)).length;
  let kPts = 0;
  if (kw.length >= 10) kPts += 5;
  if (kw.length >= 18) kPts += 5;
  if (noDiacritic >= 3) kPts += 5;
  add('keywords', kPts, 15, `${kw.length} từ khoá, ${noDiacritic} cụm có khoảng trắng (truy vấn tiếng Việt không dấu)`);

  // 4. README
  const readmePath = join(dir, 'README.md');
  const readme = existsSync(readmePath) ? readFileSync(readmePath, 'utf8') : '';
  let rPts = 0;
  const rNotes = [];
  if (readme.length >= 1500) { rPts += 4; } else rNotes.push('quá ngắn');
  if (readme.length >= 3000) rPts += 3;
  if (/^#\s+.*$/.test(readme)) rPts += 2;
  if (readme.includes('shields.io')) { rPts += 3; } else rNotes.push('thiếu badge');
  if (/```(js|bash|ts)/.test(readme)) rPts += 3; else rNotes.push('thiếu code block');
  if (/\|\s*Hàm\s*\|/.test(readme) || /\|\s*Function\s*\|/.test(readme)) rPts += 3; else rNotes.push('thiếu bảng API');
  if (readme.includes('npm i ') || readme.includes('npm install ')) rPts += 2;
  if (/FAQ|Câu hỏi/.test(readme)) rPts += 2; else rNotes.push('thiếu FAQ');
  if (readme.includes('npmjs.com/package/') && readme.split('npmjs.com/package/').length > 2) rPts += 3; else rNotes.push('thiếu cross-link package khác');
  add('README', rPts, 25, rNotes.length ? 'thiếu: ' + rNotes.join(', ') : 'đầy đủ');

  // 5. Packaging / DX
  let pPts = 0;
  if (pkg.types || (pkg.exports && JSON.stringify(pkg.exports).includes('.d.ts'))) pPts += 4;
  if (pkg.exports && pkg.exports['.'] && pkg.exports['.'].import && pkg.exports['.'].require) pPts += 4;
  if (pkg.license) pPts += 2;
  if (pkg.engines) pPts += 1;
  if (pkg.files) pPts += 1;
  if (pkg.sideEffects === false) pPts += 1;
  if (pkg.homepage && !/npmjs\.com/.test(pkg.homepage)) pPts += 2; // homepage riêng = tín hiệu SEO tốt hơn
  add('đóng gói & DX', pPts, 15, pkg.homepage && /npmjs\.com/.test(pkg.homepage) ? 'homepage đang trỏ về npmjs (nên có site riêng + GitHub repo)' : '');

  // 6. Test + changelog
  let tPts = 0;
  const testDir = join(dir, 'test');
  if (existsSync(testDir) && readdirSync(testDir).length) tPts += 6;
  if (existsSync(join(dir, 'CHANGELOG.md'))) tPts += 4;
  add('test & changelog', tPts, 10, existsSync(join(dir, 'CHANGELOG.md')) ? '' : 'thiếu CHANGELOG.md');

  // 7. Repo metadata (repository/bugs) — npm quality score + link juice
  let mPts = 0;
  if (pkg.repository) mPts += 5;
  if (pkg.bugs) mPts += 3;
  if (pkg.author && typeof pkg.author === 'object') mPts += 2;
  add('metadata repo', mPts, 10, pkg.repository ? '' : 'thiếu repository/bugs (cần GitHub repo công khai)');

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
    } catch { out.ranks[q] = 'lỗi'; }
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
let md = '# SEO audit — hệ sinh thái Vietnamese number/text packages\n\n';
md += `Chấm theo: tên, description, keywords, README, đóng gói/DX, test, metadata repo.\n\n`;
md += '| Package | Điểm | / | Downloads 30d | Hạng npm search |\n| --- | --- | --- | --- | --- |\n';
for (const r of rows) {
  const ranks = r.facts ? Object.entries(r.facts.ranks).map(([q, k]) => `${q}: #${k}`).join('<br>') : '';
  md += `| \`${r.pkg.name}\` | **${r.s.total}** | ${r.s.max} | ${r.facts ? (r.facts.downloads ?? '–') : ''} | ${ranks} |\n`;
}
md += '\n';
for (const r of rows) {
  md += `## ${r.pkg.name} — ${r.s.total}/${r.s.max}\n\n`;
  md += '| Hạng mục | Điểm | Ghi chú |\n| --- | --- | --- |\n';
  for (const i of r.s.items) md += `| ${i.label} | ${bar(i.points, i.max)} ${i.points}/${i.max} | ${i.detail || ''} |\n`;
  md += '\n';
}

console.log(md);
