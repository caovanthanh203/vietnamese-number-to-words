'use strict';

/**
 * vnd-in-words — read a MONEY AMOUNT aloud for invoices, contracts and receipts.
 * Output style: "Hai triệu đồng chẵn", "Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu",
 * and full upper case for the "amount in words" line on official documents.
 * Zero dependencies: the number reading is implemented here, nothing else to install.
 */

const DIGITS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
const SCALES = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ', 'triệu tỷ', 'tỷ tỷ'];
const MAX_DIGITS = 21;

/** Read one group of three digits. */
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

/** Read a non-empty digit string as lower-case words. */
function readDigits(digits, fourAsTu) {
  const groups = [];
  for (let end = digits.length; end > 0; end -= 3) {
    groups.unshift(Number(digits.slice(Math.max(0, end - 3), end)));
  }
  if (groups.length > SCALES.length) throw new RangeError('Number too large');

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

/** Split the input into { negative, intDigits, fracDigits } — accepts 1.234.567 / 1234,56 / 1.234,56. */
function parseAmount(input) {
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) throw new TypeError('Invalid amount (NaN/Infinity)');
    return parseAmount(String(input));
  }
  if (typeof input === 'bigint') return parseAmount(input.toString());
  if (typeof input !== 'string') throw new TypeError('Amount must be a number, bigint or string');

  let s = input.trim().replace(/[\s_₫]/g, '').replace(/đ|d$/i, '');
  if (!s) throw new TypeError('Empty string');

  let negative = false;
  if (s[0] === '-') { negative = true; s = s.slice(1); }
  else if (s[0] === '+') s = s.slice(1);

  // Strip a leading currency symbol: VND, VNĐ, ₫
  s = s.replace(/^(vnd|vnđ|vnđ|₫)/i, '');

  let intPart = s;
  let fracPart = '';

  const hasDot = s.includes('.');
  const hasComma = s.includes(',');

  if (hasDot && hasComma) {
    // Vietnamese style: 1.234.567,89 -> dot groups thousands, comma is the decimal mark
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
      const i = s.lastIndexOf(',');
      intPart = s.slice(0, i);
      fracPart = s.slice(i + 1);
      intPart = intPart.replace(/\./g, '');
    } else {
      // English style: 1,234,567.89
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
    throw new TypeError('Not a valid amount: ' + input);
  }
  intPart = (intPart || '0').replace(/^0+(?=\d)/, '') || '0';
  if (intPart.length > MAX_DIGITS) throw new RangeError('Amount too large (max ' + MAX_DIGITS + ' digits)');
  return { negative, intDigits: intPart, fracDigits: fracPart };
}

function upperFirst(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Read a money amount as words.
 * @param {number|bigint|string} amount
 * @param {object} [options]
 * @param {string} [options.unit='đồng']      main currency unit
 * @param {string} [options.subUnit='xu']     subunit of the fraction
 * @param {boolean} [options.uppercase=false] UPPER CASE EVERYTHING (the "amount in words" line)
 * @param {boolean} [options.capitalize=true] upper-case the first letter
 * @param {boolean} [options.full=false]      append "chẵn" when there is no fraction (invoices)
 * @param {boolean} [options.fourAsTu=false]  24 -> "hai mươi tư"
 * @param {string} [options.negativeWord='Âm'] prefix for negatives: "Âm" or "Nợ"
 * @param {'round'|'floor'|'ceil'} [options.round] round the whole units before reading
 * @param {boolean} [options.dropFraction=false] drop the fraction instead of reading "xu"
 * @returns {string}
 */
function vndInWords(amount, options) {
  const opt = options || {};
  const unit = opt.unit === undefined ? 'đồng' : String(opt.unit);
  const subUnit = opt.subUnit === undefined ? 'xu' : String(opt.subUnit);
  const negativeWord = opt.negativeWord === undefined ? 'Âm' : String(opt.negativeWord);

  let { negative, intDigits, fracDigits } = parseAmount(amount);

  // Round the whole units when requested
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

  // Fraction: pad to 2 digits, read as an integer plus the subunit
  let fracValue = 0;
  if (fracDigits) {
    const padded = (fracDigits + '00').slice(0, 2);
    fracValue = Number(padded);
  }

  const isZero = intDigits === '0' && fracValue === 0;

  let words = readDigits(intDigits, opt.fourAsTu === true);

  if (unit) words += ' ' + unit;

  if (fracValue > 0) {
    // "một nghìn đồng linh năm xu" when the fraction is below 10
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

/** Alias for contracts/invoices: all upper case plus "chẵn" when the amount is round. */
function vndInWordsUpper(amount, options) {
  return vndInWords(amount, Object.assign({ uppercase: true, full: true }, options));
}

/** English-friendly alias (search intent "amount in words"). */
function amountInWords(amount, options) {
  return vndInWords(amount, options);
}

/** Format an amount the Vietnamese way: 1234567 -> "1.234.567" (symbol: true -> "1.234.567 ₫"). */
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
