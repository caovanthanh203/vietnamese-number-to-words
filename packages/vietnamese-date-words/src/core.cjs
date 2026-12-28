'use strict';

/**
 * vietnamese-date-words — read a DATE out loud in Vietnamese words.
 * "2025-03-15" -> "Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm"
 * Zero dependencies of its own: the number engine comes from vietnamese-number-to-words.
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

/** Normalise the input into {day, month, year}. */
function parseDate(input) {
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) throw new TypeError('Invalid Date object');
    return { day: input.getDate(), month: input.getMonth() + 1, year: input.getFullYear() };
  }
  if (typeof input === 'object' && input !== null) {
    const { day, month, year } = input;
    return validate(Number(day), Number(month), Number(year));
  }
  if (typeof input === 'number') return parseDate(new Date(input));
  if (typeof input !== 'string') throw new TypeError('Input must be a Date, "YYYY-MM-DD", "DD/MM/YYYY" or {day, month, year}');

  const s = input.trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (m) return validate(Number(m[3]), Number(m[2]), Number(m[1]));
  m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(s); // DD/MM/YYYY (Vietnamese convention)
  if (m) return validate(Number(m[1]), Number(m[2]), Number(m[3]));
  throw new TypeError('Unrecognised date: ' + input);
}

function validate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    throw new TypeError('day/month/year must be integers');
  }
  if (year < 1 || year > 9999) throw new RangeError('Year must be between 1 and 9999');
  if (month < 1 || month > 12) throw new RangeError('Month must be between 1 and 12');
  const max = daysInMonth(month, year);
  if (day < 1 || day > max) throw new RangeError(`Month ${month}/${year} only has ${max} days`);
  return { day, month, year };
}

/** Read a year: 2025 -> "hai nghìn không trăm hai mươi lăm". */
function yearToWords(year, options) {
  const opt = options || {};
  const y = Number(year);
  // Four-digit years read as a plain number (1900 -> "một nghìn chín trăm")
  const words = lower(toWords(y, { capitalize: false }));
  return opt.capitalize === false ? words : words;
}

/**
 * Read a full date.
 * @param {Date|string|{day:number,month:number,year:number}} input
 * @param {{prefix?: boolean, capitalize?: boolean, weekday?: boolean}} [options]
 *   prefix (default true): start with "Ngày ..."; weekday: prepend "Thứ ..., "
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
  if (!Number.isInteger(m) || m < 1 || m > 12) throw new RangeError('Month must be between 1 and 12');
  if (!Number.isInteger(y) || y < 1 || y > 9999) throw new RangeError('Year must be between 1 and 9999');
  let body = 'tháng ' + MONTH_WORDS[m] + ' năm ' + yearToWords(y);
  if (opt.short) body = 'tháng ' + MONTH_WORDS[m] + ' ' + y;
  return opt.capitalize === false ? body : body.charAt(0).toUpperCase() + body.slice(1);
}

/** Weekday name: "Thứ Bảy". */
function weekdayName(input) {
  if (input instanceof Date && !Number.isNaN(input.getTime())) return WEEKDAYS[input.getDay()];
  const { day, month, year } = parseDate(input);
  const d = new Date(Date.UTC(year, month - 1, day));
  return WEEKDAYS[d.getUTCDay()];
}

module.exports = { dateToWords, monthYearToWords, weekdayName, yearToWords, parseDate };
module.exports.default = dateToWords;
