'use strict';

/**
 * vietnamese-words-to-number — read Vietnamese WORDS back into a NUMBER
 * (the reverse of vietnamese-number-to-words).
 * "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy" -> 1234567
 * Accepts accented or accent-free text, plus "âm", "rưỡi" and "phẩy".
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

// scale exponents for groups of three digits
const SCALE_EXP = {
  nghin: 1, // nghìn = 10^3
  trieu: 2, // triệu = 10^6
  ty: 3,    // tỷ / tỉ = 10^9
  ti: 3,
};

// Words that carry no numeric value (currency units, filler words) — skipped while parsing
const IGNORED = new Set([
  'dong', 'vnd', 'chan', 'xu', 'hao', 'va', 'bang', 'so', 'tien', 'la', 'co', 'do', 'tren',
]);

/** Strip Vietnamese diacritics: lower-case, đ -> d, then NFD decomposition. */
function stripDiacritics(str) {
  let s = String(str).toLowerCase().replace(/đ/g, 'd');
  s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return s;
}

/** Split the sentence into word tokens (punctuation and symbols removed). */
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
 * Read a token sequence as an integer (BigInt).
 * @param {string[]} tokens accent-free tokens
 */
function parseIntegerTokens(tokens) {
  let total = 0n;
  let acc = 0;    // current sub-1000 value being accumulated
  let cur = null; // last digit read, not added to acc yet (so "hai mươi" / "ba trăm" work)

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

    throw new TypeError('Unknown word "' + t + '" in the number words');
  }

  pushCur();
  total += BigInt(acc);
  return total;
}

/**
 * Read Vietnamese words as a number.
 * @param {string} input e.g. "Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy"
 * @param {{bigint?: boolean, strict?: boolean}} [options]
 *   bigint: true -> always return a BigInt. strict: false -> skip unknown words instead of throwing.
 * @returns {number|bigint}
 */
function wordsToNumber(input, options) {
  const opt = options || {};
  if (typeof input === 'number') return input;
  if (typeof input !== 'string') throw new TypeError('Input must be a string of Vietnamese words');

  let tokens = tokenize(input).filter((t) => (IGNORED.has(t) ? false : true));
  if (!tokens.length) throw new TypeError('Empty string');

  let negative = false;
  if (tokens[0] === 'am' || tokens[0] === 'tru') {
    negative = true;
    tokens = tokens.slice(1);
  }

  // "rưỡi" = +0.5
  let half = false;
  const ruoiIdx = tokens.indexOf('ruoi');
  if (ruoiIdx !== -1) {
    half = true;
    tokens.splice(ruoiIdx, 1);
  }

  // "phẩy" -> decimal part, read digit by digit
  let fracText = '';
  const phayIdx = tokens.indexOf('phay');
  if (phayIdx !== -1) {
    const fracTokens = tokens.slice(phayIdx + 1);
    tokens = tokens.slice(0, phayIdx);
    for (const ft of fracTokens) {
      if (!(ft in DIGIT_WORDS)) throw new TypeError('Invalid decimal part: "' + ft + '"');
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

  // Assemble the result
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

/** Alias: read a money amount written in words (ignores "đồng", "chẵn", "xu", ...). */
function wordsToAmount(input, options) {
  return wordsToNumber(input, options);
}

module.exports = { wordsToNumber, wordsToAmount, stripDiacritics };
module.exports.default = wordsToNumber;
