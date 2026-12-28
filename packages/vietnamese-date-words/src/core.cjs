'use strict';

/**
 * vietnamese-date-words — đọc NGÀY THÁNG NĂM bằng chữ tiếng Việt.
 * "2025-03-15" -> "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"
 * Zero-dependency, dùng engine của vietnamese-number-to-words.
 */

const { toWords } = require('vietnamese-number-to-words');

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const MONTH_WORDS = [
  'không', 'một', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai',
];

function lower(s) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function isLeap(y) {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function daysInMonth(m, y) {
  if (m === 2) return isLeap(y) ? 29 : 28;
  return [4, 6, 9, 11].includes(m) ? 30 : 31;
}

/** Chuẩn hoá input -> {day, month, year} */
function parseDate(input) {
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) throw new TypeError('Date không hợp lệ');
    return { day: input.getDate(), month: input.getMonth() + 1, year: input.getFullYear() };
  }
  if (typeof input === 'object' && input !== null) {
    const { day, month, year } = input;
    return validate(Number(day), Number(month), Number(year));
  }
  if (typeof input === 'number') return parseDate(new Date(input));
  if (typeof input !== 'string') throw new TypeError('Input phải là Date, "YYYY-MM-DD", "DD/MM/YYYY" hoặc {day, month, year}');

  const s = input.trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (m) return validate(Number(m[3]), Number(m[2]), Number(m[1]));
  m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(s); // DD/MM/YYYY (chuẩn VN)
  if (m) return validate(Number(m[1]), Number(m[2]), Number(m[3]));
  throw new TypeError('Không nhận dạng được ngày: ' + input);
}

function validate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    throw new TypeError('Ngày/tháng/năm phải là số nguyên');
  }
  if (year < 1 || year > 9999) throw new RangeError('Năm phải trong 1..9999');
  if (month < 1 || month > 12) throw new RangeError('Tháng phải trong 1..12');
  const max = daysInMonth(month, year);
  if (day < 1 || day > max) throw new RangeError(`Tháng ${month}/${year} chỉ có ${max} ngày`);
  return { day, month, year };
}

/** Đọc năm: 2025 -> "hai nghìn không trăm hai mươi lăm". */
function yearToWords(year, options) {
  const opt = options || {};
  const y = Number(year);
  // Năm 4 chữ số đọc theo kiểu năm (1900 -> "một nghìn chín trăm")
  const words = lower(toWords(y, { capitalize: false }));
  return opt.capitalize === false ? words : words;
}

/**
 * Đọc ngày đầy đủ.
 * @param {Date|string|{day:number,month:number,year:number}} input
 * @param {{prefix?: boolean, capitalize?: boolean, weekday?: boolean}} [options]
 *   prefix (mặc định true): thêm "Ngày ..."; weekday: thêm "Thứ ..., ngày ..."
 */
function dateToWords(input, options) {
  const opt = options || {};
  const { day, month, year } = parseDate(input);
  const cap = opt.capitalize !== false;

  let body = '';
  if (opt.prefix !== false) {
    body += 'ngày ' + lower(toWords(day, { capitalize: false }));
    body += ' tháng ' + MONTH_WORDS[month];
    body += ' năm ' + yearToWords(year);
  } else {
    body += lower(toWords(day, { capitalize: false })) + ' tháng ' + MONTH_WORDS[month] + ' năm ' + yearToWords(year);
  }

  if (opt.weekday) body = lower(weekdayName(input)) + ', ' + body;

  return cap ? body.charAt(0).toUpperCase() + body.slice(1) : body;
}

/** "Tháng ba năm hai nghìn không trăm hai mươi lăm" */
function monthYearToWords(month, year, options) {
  const opt = options || {};
  const m = Number(month);
  const y = Number(year);
  if (!Number.isInteger(m) || m < 1 || m > 12) throw new RangeError('Tháng phải trong 1..12');
  if (!Number.isInteger(y) || y < 1 || y > 9999) throw new RangeError('Năm phải trong 1..9999');
  let body = 'tháng ' + MONTH_WORDS[m] + ' năm ' + yearToWords(y);
  if (opt.short) body = 'tháng ' + MONTH_WORDS[m] + ' ' + y;
  return opt.capitalize === false ? body : body.charAt(0).toUpperCase() + body.slice(1);
}

/** Tên thứ trong tuần: "Thứ Bảy". */
function weekdayName(input) {
  if (input instanceof Date && !Number.isNaN(input.getTime())) return WEEKDAYS[input.getDay()];
  const { day, month, year } = parseDate(input);
  const d = new Date(Date.UTC(year, month - 1, day));
  return WEEKDAYS[d.getUTCDay()];
}

module.exports = { dateToWords, monthYearToWords, weekdayName, yearToWords, parseDate };
module.exports.default = dateToWords;
