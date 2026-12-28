import test from 'node:test';
import assert from 'node:assert/strict';
import wordsToNumber, { wordsToAmount, stripDiacritics } from '../src/index.mjs';
import { toWords } from 'vietnamese-number-to-words';

test('reads basic word sequences', () => {
  assert.equal(wordsToNumber('không'), 0);
  assert.equal(wordsToNumber('mười lăm'), 15);
  assert.equal(wordsToNumber('hai mươi mốt'), 21);
  assert.equal(wordsToNumber('một trăm lẻ năm'), 105);
  assert.equal(wordsToNumber('ba trăm hai mươi tư'), 324);
  assert.equal(wordsToNumber('Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy'), 1234567);
});

test('accepts accent-free text and large numbers (BigInt)', () => {
  assert.equal(wordsToNumber('mot trieu hai tram ba muoi bon nghin'), 1234000);
  assert.equal(wordsToNumber('một tỷ'), 1000000000);
  assert.equal(wordsToNumber('một nghìn tỷ'), 1000000000000);
  assert.equal(wordsToNumber('một triệu tỷ', { bigint: true }), 1000000000000000n);
});

test('negative, half, decimal point and currency units', () => {
  assert.equal(wordsToNumber('âm năm nghìn'), -5000);
  assert.equal(wordsToNumber('hai rưỡi'), 2.5);
  assert.equal(wordsToNumber('một phẩy năm'), 1.5);
  assert.equal(wordsToAmount('Hai triệu đồng chẵn'), 2000000);
  assert.equal(wordsToAmount('Một nghìn hai trăm đồng'), 1200);
});

test('roundtrip with vietnamese-number-to-words', () => {
  const nums = [0, 1, 5, 11, 15, 21, 24, 25, 105, 1000, 1234, 999999, 1234567, 1000000000, 2000000005, 1234567890123];
  for (const n of nums) {
    const w = toWords(n);
    assert.equal(wordsToNumber(w), n, `roundtrip ${n} <- "${w}"`);
  }
});

test('stripDiacritics and errors', () => {
  assert.equal(stripDiacritics('Đọc Số Thành Chữ'), 'doc so thanh chu');
  assert.throws(() => wordsToNumber('một triệu blah'), TypeError);
  assert.throws(() => wordsToNumber(''), TypeError);
  assert.equal(wordsToNumber('một triệu blah', { strict: false }), 1000000); // drops unknown words
});
