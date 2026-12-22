'use strict';

/**
 * vietnamese-number-to-words — đọc số nguyên thành chữ tiếng Việt.
 * Zero dependency, 1 file, không cần build. Chỉ sửa khi quy tắc tiếng Việt đổi.
 */

const DIGITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

// Bậc theo nhóm 3 chữ số: 10^0, 10^3, 10^6, ...
const SCALES = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ', 'triệu tỷ', 'tỷ tỷ'];

const MAX_DIGITS = 21; // 10^21 - 1 (đủ cho mọi số thực tế: tiền, dân số, nợ công)

/** Chuẩn hoá input thành chuỗi chữ số (chấp nhận dấu phân cách . , _ và khoảng trắng). */
function normalize(input) {
  if (typeof input === 'bigint') return input.toString();
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) throw new TypeError('Số không hợp lệ (NaN/Infinity)');
    if (!Number.isInteger(input)) {
      throw new TypeError('Chỉ nhận số nguyên. Hãy làm tròn trước khi đọc (vd Math.round(x)).');
    }
    return BigInt(input).toString();
  }
  if (typeof input !== 'string') throw new TypeError('Input phải là number, bigint hoặc string');

  let s = input.trim().replace(/[\s_]/g, '');
  if (!s) throw new TypeError('Chuỗi rỗng');

  let negative = false;
  if (s.startsWith('-')) {
    negative = true;
    s = s.slice(1);
  } else if (s.startsWith('+')) {
    s = s.slice(1);
  }

  // 1.234.567 hoặc 1,234,567 -> bỏ dấu phân cách (chỉ khi đúng nhóm 3 số)
  if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, '');
  else if (/^\d+[.,]\d+$/.test(s)) {
    throw new TypeError('Chỉ nhận số nguyên, không nhận phần thập phân: ' + input);
  }

  if (!/^\d+$/.test(s)) throw new TypeError('Không phải số nguyên hợp lệ: ' + input);
  s = s.replace(/^0+(?=\d)/, '');
  if (s.length > MAX_DIGITS) throw new RangeError('Số quá lớn (tối đa ' + MAX_DIGITS + ' chữ số)');
  return (negative ? '-' : '') + s;
}

/** Đọc 1 nhóm 3 chữ số. forceHundred: nhóm đứng sau nhóm khác -> đọc "không trăm" nếu cần. */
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
    else if (u === 4 && t > 1 && fourAsTu) out.push('tư'); // 24 -> hai mươi tư (tuỳ chọn)
    else out.push(DIGITS[u]);
  }
  return out;
}

/** Đọc chuỗi chữ số đã chuẩn hoá. */
function readNormalized(digits, fourAsTu) {
  // Tách thành các nhóm 3 chữ số từ phải sang trái
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) {
    groups.unshift(Number(digits.slice(Math.max(0, end - 3), end)));
  }
  if (groups.length > SCALES.length) throw new RangeError('Số quá lớn');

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
 * Đọc số nguyên thành chữ tiếng Việt.
 * @param {number|bigint|string} input
 * @param {{capitalize?: boolean, unit?: string, upperFirst?: boolean, fourAsTu?: boolean}} [options]
 *   capitalize (mặc định true): viết hoa chữ đầu. unit: thêm đơn vị ("đồng", "người", ...).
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
    // "1 đồng" cho số tròn đơn vị thì vẫn đọc đủ chữ: một đồng
    words = words + ' ' + unit;
  }

  return capitalize ? words.charAt(0).toUpperCase() + words.slice(1) : words;
}

/** Đọc số tiền VND: toWords(1234, {unit:'đồng'}). */
function toWordsCurrency(input, unit) {
  return toWords(input, { unit: unit === undefined ? 'đồng' : unit });
}

module.exports = { toWords, toWordsCurrency };
module.exports.default = toWords;