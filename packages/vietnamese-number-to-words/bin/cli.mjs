#!/usr/bin/env node
import { toWords } from '../src/index.mjs';

const args = process.argv.slice(2);
const useUnit = args.includes('--unit') || args.includes('-u');

function print(v) {
  const clean = String(v).replace(/^--?unit$|^-u$/, '');
  if (!clean) return;
  console.log(toWords(clean, { unit: useUnit ? 'đồng' : undefined }));
}

const nums = args.filter((a) => !a.startsWith('-') || /^-\d/.test(a));
if (nums.length) {
  for (const n of nums) print(n);
} else {
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (d) => { buf += d; });
  process.stdin.on('end', () => {
    for (const line of buf.split(/\r?\n/)) {
      const v = line.trim();
      if (v) print(v);
    }
  });
}
