const test = require('node:test');
const assert = require('node:assert');
const C = require('../countdown.js');
const at = (d, h, m = 0, s = 0) => new Date(2026, 11, d, h, m, s);

test('days are full 24h periods, hours are total whole hours', () => {
  assert.deepStrictEqual(C.remaining(at(3, 19)), {days: 24, hours: 576});
  assert.deepStrictEqual(C.remaining(at(3, 19, 0, 1)), {days: 23, hours: 575});
  assert.deepStrictEqual(C.remaining(at(27, 18)), {days: 0, hours: 1});
});
test('stays at zero at and after the target', () => {
  for (const d of [at(27, 19), at(31, 0), new Date(2027, 5, 1)]) assert.deepStrictEqual(C.remaining(d), {days: 0, hours: 0});
});
test('scene by hour, start included, end excluded', () => {
  const want = {0: 'night', 4: 'night', 5: 'forest', 11: 'forest', 12: 'winter', 16: 'winter', 17: 'autumn', 20: 'autumn', 21: 'night', 23: 'night'};
  for (const [h, s] of Object.entries(want)) assert.strictEqual(C.sceneFor(at(5, +h)), s, h);
});
test('number words', () => {
  const w = (l, n) => C.word(l, n);
  assert.deepStrictEqual([0, 1, 13, 20, 24, 31].map(n => w('en', n)), ['zero', 'one', 'thirteen', 'twenty', 'twenty-four', 'thirty-one']);
  assert.deepStrictEqual([0, 2, 12, 20, 22, 30].map(n => w('hu', n)), ['nulla', 'kettő', 'tizenkettő', 'húsz', 'huszonkettő', 'harminc']);
  assert.deepStrictEqual([0, 1, 17, 21, 23, 28].map(n => w('it', n)), ['zero', 'uno', 'diciassette', 'ventuno', 'ventitré', 'ventotto']);
  assert.strictEqual(w('en', 120), '120');
});
test('lines use correct singular and attributive forms', () => {
  assert.strictEqual(C.line('en', 'autumn', 1), 'One leaf left to fall.');
  assert.strictEqual(C.line('en', 'forest', 24), 'Twenty-four acorns left to gather.');
  assert.strictEqual(C.line('it', 'night', 1), 'Ancora una notte fino alla vetta.');
  assert.strictEqual(C.line('hu', 'winter', 22), 'Még huszonkét havas reggel van hátra.');
});
