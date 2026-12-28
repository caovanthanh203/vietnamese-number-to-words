'use strict';

/**
 * vietnamese-number-to-words — read an integer out loud as Vietnamese words.
 * Zero dependencies, single file, no build step. Only change it when the
 * Vietnamese reading rules change.
 */

const DIGITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

// Scales for groups of three digits: 10^0, 10^3, 10^6, ...
const SCALES = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ', 'triệu tỷ', 'tỷ tỷ'];

const MAX_DIGITS = 21; // 10^21 - 1 (enough for any real-world number: money, population, debt)

/** Normalise the input into a digit string (accepts . , _ and space separators). */
function normalize(input) {
  if (typeof input === 'bigint') return input.toString();
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) throw new TypeError('Invalid number (NaN/Infinity)');
    if (!Number.isInteger(input)) {
      throw new TypeError('Integer values only. Round the number before reading it (e.g. Math.round(x)).');
    }
    return BigInt(input).toString();
  }
  if (typeof input !== 'string') throw new TypeError('Input must be a number, bigint or string');

  let s = input.trim().replace(/[\s_]/g, '');
  if (!s) throw new TypeError('Empty string');

  let negative = false;
  if (s.startsWith('-')) {
    negative = true;
    s = s.slice(1);
  } else if (s.startsWith('+')) {
    s = s.slice(1);
  }

  // 1.234.567 or 1,234,567 -> drop the separators (only when grouped by three digits)
  if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, '');
  else if (/^\d+[.,]\d+$/.test(s)) {
    throw new TypeError('Integer values only, decimals are not supported: ' + input);
  }

  if (!/^\d+$/.test(s)) throw new TypeError('Not a valid integer: ' + input);
  s = s.replace(/^0+(?=\d)/, '');
  if (s.length > MAX_DIGITS) throw new RangeError('Number too large (max ' + MAX_DIGITS + ' digits)');
  return (negative ? '-' : '') + s;
}

/** Read one group of three digits. forceHundred: a group after another one must say "không trăm" when needed. */
function readGroup(n, forceHundred, fourAsTu) {
  const out = [];
  const h = Math.floor(n / 100);
  const t = Math.floor(n / 10) % 10;
  const u = n % 10;

  if (h > 0 || forceHundred) out.push(DIGITS[h], 'trăm');

  if (t === 0) {
    if (u > 0 && (h > 0 || forceHundred)) out.push('lẻ');
  } else if (t === 1) {
    out.push('mười');
  } else {
    out.push(DIGITS[t], 'mươi');
  }

  if (u > 0) {
    if (u === 1 && t > 1) out.push('mốt'); // 21 -> hai mươi mốt
    else if (u === 5 && t > 0) out.push('lăm'); // 15, 25 -> ... lăm
    else if (u === 4 && t > 1 && fourAsTu) out.push('tư'); // 24 -> hai mươi tư (optional)
    else out.push(DIGITS[u]);
  }
  return out;
}

/** Read an already normalised digit string. */
function readNormalized(digits, fourAsTu) {
  // Split into groups of three digits, from right to left
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) {
    groups.unshift(Number(digits.slice(Math.max(0, end - 3), end)));
  }
  if (groups.length > SCALES.length) throw new RangeError('Number too large');

  const words = [];
  let started = false;
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    const scale = SCALES[groups.length - 1 - i];
    if (g === 0) continue;
    words.push(...readGroup(g, started, fourAsTu));
    if (scale) words.push(scale);
    started = true;
  }
  if (!started) return 'không';
  return words.join(' ');
}

/**
 * Read an integer as Vietnamese words.
 * @param {number|bigint|string} input
 * @param {{capitalize?: boolean, unit?: string, upperFirst?: boolean, fourAsTu?: boolean}} [options]
 *   capitalize (default true): upper-case the first letter. unit: append a unit ("đồng", "người", ...).
 * @returns {string}
 */
function toWords(input, options) {
  const opt = options || {};
  const capitalize = opt.capitalize !== false && opt.upperFirst !== false;
  const normalized = normalize(input);
  const negative = normalized.startsWith('-');
  const digits = negative ? normalized.slice(1) : normalized;

  let words = readNormalized(digits, opt.fourAsTu === true);
  if (negative) words = 'âm ' + words;

  if (typeof opt.unit === 'string' && opt.unit.trim()) {
    const unit = opt.unit.trim();
    // Even a value of exactly one keeps the full wording: "một đồng"
    words = words + ' ' + unit;
  }

  return capitalize ? words.charAt(0).toUpperCase() + words.slice(1) : words;
}

/** Read a VND amount: toWords(1234, {unit:'đồng'}). */
function toWordsCurrency(input, unit) {
  return toWords(input, { unit: unit === undefined ? 'đồng' : unit });
}

module.exports = { toWords, toWordsCurrency };
module.exports.default = toWords;
