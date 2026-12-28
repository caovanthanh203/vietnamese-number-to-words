'use strict';

/**
 * vietnamese-words-to-number — đọc CHỮ tiếng Việt thành SỐ (ngược của vietnamese-number-to-words).
 * "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy" -> 1234567
 * Chấp nhận chữ có dấu hoặc không dấu, "âm", "rưỡi", "phẩy".
 */

const DIGIT_WORDS = {
  khong: 0, linh: 0, le: 0,
  mot: 1, moi: 1,
  hai: 2,
  ba: 3,
  bon: 4, tu: 4,
  nam: 5, lam: 5,
  sau: 6,
  bay: 7,
  tam: 8,
  chin: 9,
};

// bậc theo nhóm 3 chữ số
const SCALE_EXP = {
  nghin: 1, // nghìn = 10^3
  trieu: 2, // triệu = 10^6
  ty: 3,    // tỷ / tỉ = 10^9
  ti: 3,
};

// Từ không mang giá trị số (đơn vị tiền, từ nối) — bỏ qua khi đọc
const IGNORED = new Set([
  'dong', 'vnd', 'chan', 'xu', 'hao', 'va', 'bang', 'so', 'tien', 'la', 'co', 'do', 'tren',
]);

/** Bỏ dấu tiếng Việt, lower, đ -> d, NFD. */
function stripDiacritics(str) {
  let s = String(str).toLowerCase().replace(/đ/g, 'd');
  s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return s;
}

/** Tách câu thành token chữ (bỏ dấu câu, ký hiệu). */
function tokenize(input) {
  const s = stripDiacritics(input)
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return s ? s.split(' ') : [];
}

function pow10n(exp) {
  return 10n ** BigInt(3 * exp);
}

/**
 * Đọc dãy token thành số nguyên (BigInt).
 * @param {string[]} tokens token đã bỏ dấu
 */
function parseIntegerTokens(tokens) {
  let total = 0n;
  let acc = 0;    // giá trị < 1000 đang gom
  let cur = null; // chữ số vừa đọc, chưa cộng vào acc (để hiểu "hai mươi", "ba trăm")

  const pushCur = () => {
    if (cur !== null) { acc += cur; cur = null; }
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];

    if (t in DIGIT_WORDS) {
      pushCur();
      cur = DIGIT_WORDS[t];
      continue;
    }

    if (t === 'muoi') {
      // "mười" (cur === null -> 10) | "hai mươi" (cur = 2 -> 20)
      acc += (cur === null ? 1 : cur) * 10;
      cur = null;
      continue;
    }

    if (t === 'tram') {
      acc += (cur === null ? 1 : cur) * 100;
      cur = null;
      continue;
    }

    if (t in SCALE_EXP) {
      pushCur();
      let exp = SCALE_EXP[t];
      // "nghìn tỷ" = 10^12, "triệu tỷ" = 10^15, "tỷ tỷ" = 10^18
      while (i + 1 < tokens.length && tokens[i + 1] in SCALE_EXP) {
        exp += SCALE_EXP[tokens[i + 1]];
        i++;
      }
      total += BigInt(acc) * pow10n(exp);
      acc = 0;
      cur = null;
      continue;
    }

    if (IGNORED.has(t)) continue;

    throw new TypeError('Không hiểu từ "' + t + '" trong chuỗi chữ số');
  }

  pushCur();
  total += BigInt(acc);
  return total;
}

/**
 * Đọc chữ tiếng Việt thành số.
 * @param {string} input vd "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
 * @param {{bigint?: boolean, strict?: boolean}} [options]
 *   bigint: true -> luôn trả BigInt. strict: false -> bỏ qua từ lạ thay vì ném lỗi.
 * @returns {number|bigint}
 */
function wordsToNumber(input, options) {
  const opt = options || {};
  if (typeof input === 'number') return input;
  if (typeof input !== 'string') throw new TypeError('Input phải là chuỗi chữ tiếng Việt');

  let tokens = tokenize(input).filter((t) => (IGNORED.has(t) ? false : true));
  if (!tokens.length) throw new TypeError('Chuỗi rỗng');

  let negative = false;
  if (tokens[0] === 'am' || tokens[0] === 'tru') {
    negative = true;
    tokens = tokens.slice(1);
  }

  // "rưỡi" = +0,5
  let half = false;
  const ruoiIdx = tokens.indexOf('ruoi');
  if (ruoiIdx !== -1) {
    half = true;
    tokens.splice(ruoiIdx, 1);
  }

  // "phẩy" -> phần thập phân đọc từng chữ số
  let fracText = '';
  const phayIdx = tokens.indexOf('phay');
  if (phayIdx !== -1) {
    const fracTokens = tokens.slice(phayIdx + 1);
    tokens = tokens.slice(0, phayIdx);
    for (const ft of fracTokens) {
      if (!(ft in DIGIT_WORDS)) throw new TypeError('Phần thập phân không hợp lệ: "' + ft + '"');
      fracText += String(DIGIT_WORDS[ft]);
    }
  }

  let intValue = 0n;
  if (tokens.length) {
    try {
      intValue = parseIntegerTokens(tokens);
    } catch (err) {
      if (opt.strict === false) {
        const kept = tokens.filter((t) => t in DIGIT_WORDS || t in SCALE_EXP || t === 'muoi' || t === 'tram');
        intValue = kept.length ? parseIntegerTokens(kept) : 0n;
      } else {
        throw err;
      }
    }
  }

  // Ghép kết quả
  if (half || fracText) {
    let n = Number(intValue);
    if (half) n += 0.5;
    if (fracText) n = Number(n.toFixed(0) + '.' + fracText);
    return negative ? -n : n;
  }

  if (negative) intValue = -intValue;

  if (opt.bigint) return intValue;
  const asNumber = Number(intValue);
  if (BigInt(Number.isSafeInteger(asNumber) ? asNumber : 0) === intValue && Number.isSafeInteger(asNumber)) {
    return asNumber;
  }
  return intValue;
}

/** Alias: đọc chữ thành số tiền (bỏ "đồng", "chẵn", "xu"...). */
function wordsToAmount(input, options) {
  return wordsToNumber(input, options);
}

module.exports = { wordsToNumber, wordsToAmount, stripDiacritics };
module.exports.default = wordsToNumber;
