#!/usr/bin/env node
import { docSo } from '../src/index.mjs';

const args = process.argv.slice(2);
const useUnit = args.includes('--unit') || args.includes('-u');
const nums = args.filter((a) => !a.startsWith('-') || /^-\d/.test(a));

function print(v) {
  const clean = String(v).trim();
  if (!clean) return;
  console.log(docSo(clean, { unit: useUnit ? 'đồng' : undefined }));
}

if (nums.length) {
  for (const n of nums) print(n);
} else {
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (d) => { buf += d; });
  process.stdin.on('end', () => {
    for (const line of buf.split(/\r?\n/)) print(line);
  });
}
