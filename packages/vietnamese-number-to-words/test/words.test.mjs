import test from 'node:test';
import assert from 'node:assert/strict';
import { toWords, toWordsCurrency } from '../src/index.mjs';

const cases = [
  [0, 'Không'],
  [1, 'Một'],
  [5, 'Năm'],
  [10, 'Mười'],
  [11, 'Mười một'],
  [15, 'Mười lăm'],
  [20, 'Hai mươi'],
  [21, 'Hai mươi mốt'],
  [24, 'Hai mươi bốn'],
  [25, 'Hai mươi lăm'],
  [100, 'Một trăm'],
  [101, 'Một trăm lẻ một'],
  [105, 'Một trăm lẻ năm'],
  [110, 'Một trăm mười'],
  [115, 'Một trăm mười lăm'],
  [120, 'Một trăm hai mươi'],
  [999, 'Chín trăm chín mươi chín'],
  [1000, 'Một nghìn'],
  [1005, 'Một nghìn không trăm lẻ năm'],
  [1234, 'Một nghìn hai trăm ba mươi bốn'],
  [2005, 'Hai nghìn không trăm lẻ năm'],
  [10000, 'Mười nghìn'],
  [123456, 'Một trăm hai mươi ba nghìn bốn trăm năm mươi sáu'],
  [1000000, 'Một triệu'],
  [1000005, 'Một triệu không trăm lẻ năm'],
  [1234567, 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy'],
  [1234005, 'Một triệu hai trăm ba mươi bốn nghìn không trăm lẻ năm'],
  [1000100, 'Một triệu một trăm'],
  [1000000000, 'Một tỷ'],
  [1234567890, 'Một tỷ hai trăm ba mươi bốn triệu năm trăm sáu mươi bảy nghìn tám trăm chín mươi'],
];

test('reads numbers correctly', () => {
  for (const [n, expected] of cases) assert.equal(toWords(n), expected, `number ${n}`);
});

test('negative numbers', () => {
  assert.equal(toWords(-5000), 'Âm năm nghìn');
  assert.equal(toWords('-21'), 'Âm hai mươi mốt');
});

test('strings with separators', () => {
  assert.equal(toWords('1.234.567'), 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy');
  assert.equal(toWords('1,234,567'), 'Một triệu hai trăm ba mươi bốn nghìn năm trăm sáu mươi bảy');
  assert.equal(toWords(' 007 '), 'Bảy');
  assert.equal(toWords('0'), 'Không');
});

test('bigint and very large numbers', () => {
  assert.equal(toWords(9007199254740993n), 'Chín triệu tỷ không trăm lẻ bảy nghìn tỷ một trăm chín mươi chín tỷ hai trăm năm mươi bốn triệu bảy trăm bốn mươi nghìn chín trăm chín mươi ba');
  assert.equal(toWords('1000000000000000000'), 'Một tỷ tỷ');
  assert.throws(() => toWords('1000000000000000000000'), RangeError);
});

test('options', () => {
  assert.equal(toWords(15, { capitalize: false }), 'mười lăm');
  assert.equal(toWords(1234, { unit: 'đồng' }), 'Một nghìn hai trăm ba mươi bốn đồng');
  assert.equal(toWordsCurrency(500000), 'Năm trăm nghìn đồng');
  assert.equal(toWordsCurrency(500000, 'VNĐ'), 'Năm trăm nghìn VNĐ');
  assert.equal(toWords(24, { fourAsTu: true }), 'Hai mươi tư');
  assert.equal(toWords(1234, { capitalize: false, fourAsTu: true }), 'một nghìn hai trăm ba mươi tư');
});

test('invalid input', () => {
  assert.throws(() => toWords(1.5), TypeError);
  assert.throws(() => toWords('abc'), TypeError);
  assert.throws(() => toWords(''), TypeError);
  assert.throws(() => toWords(NaN), TypeError);
  assert.throws(() => toWords('1.5'), TypeError);
  assert.throws(() => toWords(null), TypeError);
  assert.throws(() => toWords('1'.repeat(25)), RangeError);
});
