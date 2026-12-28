import test from 'node:test';
import assert from 'node:assert/strict';
import docSo, { docTien, toWords } from '../src/index.mjs';

test('docSo reads numbers as words', () => {
  assert.equal(docSo(0), 'Không');
  assert.equal(docSo(15), 'Mười lăm');
  assert.equal(docSo(21), 'Hai mươi mốt');
  assert.equal(docSo(1234567), 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy');
  assert.equal(toWords(1000000000n), 'Một tỷ');
  assert.equal(docSo('1.234.567'), 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy');
});

test('docTien appends the currency unit', () => {
  assert.equal(docTien(1000), 'Một nghìn đồng');
  assert.equal(docTien(2500000, 'USD'), 'Hai triệu năm trăm nghìn USD');
});
