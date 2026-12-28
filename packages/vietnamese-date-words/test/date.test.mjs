import test from 'node:test';
import assert from 'node:assert/strict';
import dateToWords, { monthYearToWords, weekdayName, parseDate } from '../src/index.mjs';

test('reads date in words', () => {
  assert.equal(dateToWords('2025-03-15'), 'Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm');
  assert.equal(dateToWords('15/03/2025'), 'Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm');
  assert.equal(dateToWords({ day: 1, month: 1, year: 1900 }), 'Ngày một tháng một năm một nghìn chín trăm');
  assert.equal(dateToWords('2024-12-25', { prefix: false }), 'Hai mươi lăm tháng mười hai năm hai nghìn không trăm hai mươi bốn');
  assert.equal(dateToWords('2025-03-15', { weekday: true }), 'Thứ Bảy, ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm');
  assert.equal(dateToWords(new Date(2025, 2, 15)), 'Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm');
});

test('month/year and weekday', () => {
  assert.equal(monthYearToWords(3, 2025), 'Tháng ba năm hai nghìn không trăm hai mươi lăm');
  assert.equal(weekdayName('2025-03-16'), 'Chủ Nhật');
  assert.equal(weekdayName('2025-03-17'), 'Thứ Hai');
  assert.deepEqual(parseDate('29/02/2024'), { day: 29, month: 2, year: 2024 });
});

test('rejects invalid dates', () => {
  assert.throws(() => dateToWords('29/02/2025'), RangeError);
  assert.throws(() => dateToWords('32/01/2025'), RangeError);
  assert.throws(() => dateToWords('13/2025-01'), TypeError);
  assert.throws(() => dateToWords({ day: 1, month: 13, year: 2025 }), RangeError);
});
