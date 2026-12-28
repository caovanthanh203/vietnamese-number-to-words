import test from 'node:test';
import assert from 'node:assert/strict';
import vndInWords, { vndInWordsUpper, amountInWords, formatVnd } from '../src/index.mjs';

test('reads a basic money amount', () => {
  assert.equal(vndInWords(0), 'Không đồng');
  assert.equal(vndInWords(1000), 'Một nghìn đồng');
  assert.equal(vndInWords(1234567), 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy đồng');
  assert.equal(vndInWords(2000000, { full: true }), 'Hai triệu đồng chẵn');
  assert.equal(vndInWords(20, { unit: 'USD' }), 'Hai mươi USD');
  assert.equal(vndInWords(1234, { capitalize: false }), 'một nghìn hai trăm ba mươi bốn đồng');
});

test('upper case for the "amount in words" line', () => {
  assert.equal(vndInWordsUpper(2500000), 'HAI TRIỆU NĂM TRĂM NGHÌN ĐỒNG CHẴN');
  assert.equal(amountInWords(1000000, { uppercase: true }), 'MỘT TRIỆU ĐỒNG');
});

test('fraction (xu) and negative amounts', () => {
  assert.equal(vndInWords(1234.56), 'Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu');
  assert.equal(vndInWords(1000.05), 'Một nghìn đồng linh năm xu');
  assert.equal(vndInWords(-5000), 'Âm năm nghìn đồng');
  assert.equal(vndInWords(-5000, { negativeWord: 'Nợ' }), 'Nợ năm nghìn đồng');
  assert.equal(vndInWords(1234.56, { dropFraction: true }), 'Một nghìn hai trăm ba mươi bốn đồng');
  assert.equal(vndInWords(1234.56, { round: 'round' }), 'Một nghìn hai trăm ba mươi lăm đồng');
  assert.equal(vndInWords(1234.4, { round: 'round' }), 'Một nghìn hai trăm ba mươi bốn đồng');
});

test('accepts Vietnamese/English number strings', () => {
  assert.equal(vndInWords('1.234.567'), 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy đồng');
  assert.equal(vndInWords('1.234,56'), 'Một nghìn hai trăm ba mươi bốn đồng năm mươi sáu xu');
  assert.equal(vndInWords('1000000000000000'), 'Một triệu tỷ đồng');
  assert.equal(vndInWords(1234567890123456789n), vndInWords('1234567890123456789'));
  assert.match(vndInWords(1234567890123456789n), /tỷ tỷ|triệu tỷ|đồng$/);
  assert.throws(() => vndInWords('1000000000000000000000'), RangeError);
});

test('formatVnd', () => {
  assert.equal(formatVnd(1234567), '1.234.567');
  assert.equal(formatVnd(1234567, { symbol: true }), '1.234.567 ₫');
  assert.equal(formatVnd(1234.5), '1.234,50');
  assert.equal(formatVnd(-1000), '-1.000');
});

test('invalid input', () => {
  assert.throws(() => vndInWords('abc'), TypeError);
  assert.throws(() => vndInWords(NaN), TypeError);
  assert.throws(() => vndInWords(Infinity), TypeError);
});
