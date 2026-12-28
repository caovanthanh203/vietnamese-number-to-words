'use strict';

/**
 * vnd-in-words — đọc SỐ TIỀN thành chữ cho hoá đơn / hợp đồng / phiếu thu-chi.
 * Chuẩn đầu ra: "Hai triệu đồng chẵn", "Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu",
 * viết hoa toàn bộ cho dòng "Số tiền bằng chữ" trên chứng từ.
 * Zero-dependency: tự đọc số bằng engine của vietnamese-number-to-words (không cần cài thêm gì).
 */

const DIGITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
const SCALES = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ', 'triệu tỷ', 'tỷ tỷ'];
const MAX_DIGITS = 21;

/** Đọc 1 nhóm 3 chữ số. */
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
    if (u === 1 && t > 1) out.push('mốt');
    else if (u === 5 && t > 0) out.push('lăm');
    else if (u === 4 && t > 1 && fourAsTu) out.push('tư');
    else out.push(DIGITS[u]);
  }
  return out;
}

/** Đọc chuỗi chữ số nguyên (không dấu, không rỗng) thành chữ, chữ thường. */
function readDigits(digits, fourAsTu) {
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) {
    groups.unshift(Number(digits.slice(Math.max(0, end - 3), end)));
  }
  if (groups.length > SCALES.length) throw new RangeError('Số quá lớn');

  const words = [];
  let started = false;
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i];
    if (g === 0) continue;
    words.push(...readGroup(g, started, fourAsTu));
    const scale = SCALES[groups.length - 1 - i];
    if (scale) words.push(scale);
    started = true;
  }
  return started ? words.join(' ') : 'không';
}

/** Tách input thành { negative, intDigits, fracDigits } — chấp nhận 1.234.567 / 1234,56 / 1.234,56. */
function parseAmount(input) {
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) throw new TypeError('Số tiền không hợp lệ (NaN/Infinity)');
    return parseAmount(String(input));
  }
  if (typeof input === 'bigint') return parseAmount(input.toString());
  if (typeof input !== 'string') throw new TypeError('Số tiền phải là number, bigint hoặc string');

  let s = input.trim().replace(/[\s_₫]/g, '').replace(/đ|d$/i, '');
  if (!s) throw new TypeError('Chuỗi rỗng');

  let negative = false;
  if (s[0] === '-') { negative = true; s = s.slice(1); }
  else if (s[0] === '+') s = s.slice(1);

  // Bỏ ký hiệu tiền tệ phía trước: VND, VNĐ, ₫
  s = s.replace(/^(vnd|vnđ|vnđ|₫)/i, '');

  let intPart = s;
  let fracPart = '';

  const hasDot = s.includes('.');
  const hasComma = s.includes(',');

  if (hasDot && hasComma) {
    // Dạng VN: 1.234.567,89 -> chấm là phân cách nghìn, phẩy là thập phân
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
      const i = s.lastIndexOf(',');
      intPart = s.slice(0, i);
      fracPart = s.slice(i + 1);
      intPart = intPart.replace(/\./g, '');
    } else {
      // Dạng EN: 1,234,567.89
      const i = s.lastIndexOf('.');
      intPart = s.slice(0, i).replace(/,/g, '');
      fracPart = s.slice(i + 1);
    }
  } else if (hasComma) {
    if (/^\d{1,3}(,\d{3})+$/.test(s)) intPart = s.replace(/,/g, '');
    else {
      const i = s.lastIndexOf(',');
      intPart = s.slice(0, i).replace(/,/g, '');
      fracPart = s.slice(i + 1);
    }
  } else if (hasDot) {
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) intPart = s.replace(/\./g, '');
    else {
      const i = s.lastIndexOf('.');
      intPart = s.slice(0, i).replace(/\./g, '');
      fracPart = s.slice(i + 1);
    }
  }

  if (!/^\d*$/.test(intPart) || !/^\d*$/.test(fracPart)) {
    throw new TypeError('Không phải số tiền hợp lệ: ' + input);
  }
  intPart = (intPart || '0').replace(/^0+(?=\d)/, '') || '0';
  if (intPart.length > MAX_DIGITS) throw new RangeError('Số tiền quá lớn (tối đa ' + MAX_DIGITS + ' chữ số)');
  return { negative, intDigits: intPart, fracDigits: fracPart };
}

function upperFirst(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Đọc số tiền thành chữ.
 * @param {number|bigint|string} amount
 * @param {object} [options]
 * @param {string} [options.unit='đồng']      đơn vị tiền tệ
 * @param {string} [options.subUnit='xu']     đơn vị phần lẻ
 * @param {boolean} [options.uppercase=false] IN HOA TOÀN BỘ (dòng "Số tiền bằng chữ")
 * @param {boolean} [options.capitalize=true] viết hoa chữ đầu
 * @param {boolean} [options.full=false]      thêm "chẵn" khi số tròn (hoá đơn)
 * @param {boolean} [options.fourAsTu=false]  24 -> "hai mươi tư"
 * @param {string} [options.negativeWord='Âm'] "Âm" hoặc "Nợ"
 * @param {'round'|'floor'|'ceil'} [options.round] làm tròn phần đồng trước khi đọc
 * @param {boolean} [options.dropFraction=false] bỏ phần lẻ thay vì đọc "xu"
 * @returns {string}
 */
function vndInWords(amount, options) {
  const opt = options || {};
  const unit = opt.unit === undefined ? 'đồng' : String(opt.unit);
  const subUnit = opt.subUnit === undefined ? 'xu' : String(opt.subUnit);
  const negativeWord = opt.negativeWord === undefined ? 'Âm' : String(opt.negativeWord);

  let { negative, intDigits, fracDigits } = parseAmount(amount);

  // Làm tròn phần đồng nếu được yêu cầu
  if (opt.round && fracDigits) {
    const up = /^[5-9]/.test(fracDigits);
    const roundUp = opt.round === 'ceil' || (opt.round === 'round' && up);
    if (roundUp) intDigits = (BigInt(intDigits) + 1n).toString();
    fracDigits = '';
  } else if (opt.round) {
    const mode = opt.round;
    if (mode === 'ceil' || mode === 'floor' || mode === 'round') fracDigits = '';
  }

  if (opt.dropFraction) fracDigits = '';

  // Phần lẻ: pad 2 chữ số, đọc như số nguyên + đơn vị lẻ
  let fracValue = 0;
  if (fracDigits) {
    const padded = (fracDigits + '00').slice(0, 2);
    fracValue = Number(padded);
  }

  const isZero = intDigits === '0' && fracValue === 0;

  let words = readDigits(intDigits, opt.fourAsTu === true);

  if (unit) words += ' ' + unit;

  if (fracValue > 0) {
    // "một nghìn đồng linh năm xu" cho phần lẻ < 10
    words += (fracValue < 10 ? ' linh ' : ' ') + readDigits(String(fracValue), opt.fourAsTu === true) + ' ' + subUnit;
  } else if (opt.full && !isZero) {
    words += ' chẵn';
  }

  if (negative && !isZero) {
    words = (negativeWord ? negativeWord + ' ' : 'âm ') + words;
    return opt.uppercase ? words.toUpperCase() : upperFirst(words);
  }

  if (opt.uppercase) return words.toUpperCase();
  return opt.capitalize === false ? words : upperFirst(words);
}

/** Alias cho hợp đồng/hoá đơn: viết hoa toàn bộ + "chẵn" khi tròn. */
function vndInWordsUpper(amount, options) {
  return vndInWords(amount, Object.assign({ uppercase: true, full: true }, options));
}

/** Alias tiếng Anh (intent "amount in words"). */
function amountInWords(amount, options) {
  return vndInWords(amount, options);
}

/** Định dạng số tiền kiểu VN: 1234567 -> "1.234.567" (symbol: true -> "1.234.567 ₫"). */
function formatVnd(amount, options) {
  const opt = options || {};
  const { negative, intDigits, fracDigits } = parseAmount(amount);
  const grouped = intDigits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const frac = fracDigits ? ',' + (fracDigits + '00').slice(0, 2) : '';
  const sign = negative ? '-' : '';
  const out = sign + grouped + frac;
  if (opt.symbol === false) return out;
  return opt.symbol === true ? out + ' ₫' : out;
}

module.exports = { vndInWords, vndInWordsUpper, amountInWords, formatVnd };
module.exports.default = vndInWords;
