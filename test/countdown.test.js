const test = require('node:test');
const assert = require('node:assert');
const C = require('../countdown.js');
const at = (d, h, m = 0, s = 0) => new Date(2026, 11, d, h, m, s);

test('days are calendar days to the target date, hours are total whole hours', () => {
  assert.deepStrictEqual(C.remaining(at(3, 19)), {days: 24, hours: 576});
  assert.deepStrictEqual(C.remaining(at(3, 23, 59)), {days: 24, hours: 571});
  assert.deepStrictEqual(C.remaining(at(26, 20)), {days: 1, hours: 23});
  assert.deepStrictEqual(C.remaining(at(27, 0)), {days: 0, hours: 19});
  // across a clock change the day count stays whole
  assert.strictEqual(C.remaining(new Date(2026, 9, 24, 12)).days, 64);
});
test('stays at zero at and after the target', () => {
  for (const d of [at(27, 19), at(31, 0), new Date(2027, 5, 1)]) assert.deepStrictEqual(C.remaining(d), {days: 0, hours: 0});
});
test('scene by hour, start included, end excluded', () => {
  const want = {0: 'night', 4: 'night', 5: 'forest', 11: 'forest', 12: 'forest', 13: 'winter', 16: 'winter', 17: 'autumn', 20: 'autumn', 21: 'night', 23: 'night'};
  for (const [h, s] of Object.entries(want)) assert.strictEqual(C.sceneFor(at(5, +h)), s, h);
  assert.strictEqual(C.sceneFor(at(5, 12, 59)), 'forest');
  assert.strictEqual(C.sceneFor(at(5, 16, 59)), 'winter');
});
test('cardDays keeps the evening\'s day until 05:00, so the night card stays past midnight', () => {
  assert.strictEqual(C.cardDays(at(24, 23, 59)), 3);
  assert.strictEqual(C.cardDays(at(25, 0)), 3);
  assert.strictEqual(C.cardDays(at(25, 4, 59)), 3);
  assert.strictEqual(C.cardDays(at(25, 5)), 2);
  assert.strictEqual(C.remaining(at(25, 0)).days, 2); // the count itself still drops at midnight
  assert.strictEqual(C.cardDays(at(27, 2)), 1);
  assert.strictEqual(C.cardDays(at(28, 2)), 0);
});
test('number words', () => {
  const w = (l, n) => C.word(l, n);
  assert.deepStrictEqual([0, 1, 13, 20, 24, 31].map(n => w('en', n)), ['zero', 'one', 'thirteen', 'twenty', 'twenty-four', 'thirty-one']);
  assert.deepStrictEqual([0, 2, 12, 20, 22, 30].map(n => w('hu', n)), ['nulla', 'kettő', 'tizenkettő', 'húsz', 'huszonkettő', 'harminc']);
  assert.deepStrictEqual([0, 1, 17, 21, 23, 28].map(n => w('it', n)), ['zero', 'uno', 'diciassette', 'ventuno', 'ventitré', 'ventotto']);
  assert.strictEqual(w('en', 120), '120');
});
test('lines use correct singular and attributive forms', () => {
  assert.strictEqual(C.line('en', 'autumn', 1), 'One leaf left. Unbe-leaf-able.\n(The tree is not handling it well).');
  assert.strictEqual(C.line('en', 'winter', 1), 'One more day of cold hands.');
  assert.strictEqual(C.line('en', 'night', 24), 'Twenty-four nights to the Mountain.');
  assert.strictEqual(C.line('en', 'forest', 24), 'Twenty-four acorns left to gather.');
  assert.strictEqual(C.line('it', 'night', 1), 'Ancora una notte fino alla Montagna.');
  assert.strictEqual(C.line('hu', 'winter', 22), 'Még huszonkét napig fázik a kezünk.');
});
test('end time from settings is read as local time; bad values are rejected', () => {
  assert.deepStrictEqual(C.parseTarget('2027-01-02T08:30'), new Date(2027, 0, 2, 8, 30));
  for (const bad of [undefined, '', 'soon', '2027-13-40T99:99', '2027-01-02T08:30Z']) assert.strictEqual(C.parseTarget(bad), null, String(bad));
});
test('remaining accepts a different end time', () => {
  assert.deepStrictEqual(C.remaining(at(3, 19), at(5, 20)), {days: 2, hours: 49});
});

test('cardFor picks the card for the days left and time slot', () => {
  const s = {10: [61, 62, 63, 64], 6: [122, 123]};
  assert.deepStrictEqual(['forest', 'winter', 'autumn', 'night'].map(x => C.cardFor(s, 10, x)), [61, 62, 63, 64]);
  assert.deepStrictEqual(['forest', 'winter', 'autumn', 'night'].map(x => C.cardFor(s, 6, x)), [122, 123, 63, 64]);
});

test('cardFor uses the "default" entry for days without numbers', () => {
  const s = {default: [133, 134, 135, 136], 22: [86]};
  assert.strictEqual(C.cardFor(s, 21, 'autumn'), 135);
  assert.deepStrictEqual(['forest', 'winter', 'autumn', 'night'].map(x => C.cardFor(s, 22, x)), [86, 134, 135, 136]);
});

test('cardFor keeps a switched card on later days until it is switched again', () => {
  const s = {default: [133, 134, 135, 136], 22: [86], 18: [92, 134, 105]};
  const day = d => ['forest', 'winter', 'autumn', 'night'].map(x => C.cardFor(s, d, x));
  assert.deepStrictEqual(day(23), [133, 134, 135, 136]);
  assert.deepStrictEqual(day(19), [86, 134, 135, 136]);
  assert.deepStrictEqual(day(0), [92, 134, 105, 136]);
});

test('cardFor returns null for missing or bad entries', () => {
  for (const s of [null, {}, {5: []}, {5: 'x'}, {5: ['61']}, {5: [-1]}]) assert.strictEqual(C.cardFor(s, 5, 'forest'), null);
});

test('fillLine fills the number word and picks singular or plural', () => {
  const en = '[{n} night|{n} nights] to go.';
  assert.strictEqual(C.fillLine('en', en, 1), 'One night to go.');
  assert.strictEqual(C.fillLine('en', en, 3), 'Three nights to go.');
  assert.strictEqual(C.fillLine('it', '[Una notte|{n} notti].', 1), 'Una notte.');
  assert.strictEqual(C.fillLine('hu', 'Még {n} éjszaka.', 2), 'Még két éjszaka.');
});

// cards.js is the copy that lets catalogue.html open with a double-click
const fs = require('node:fs'), path = require('node:path');
const copy = path.join(__dirname, '../cards/cards.js');
test('cards.js matches cards.json', {skip: !fs.existsSync(copy) && 'no local copy'}, () => {
  assert.strictEqual(fs.readFileSync(copy, 'utf8'), 'window.CARDS = ' + fs.readFileSync(path.join(__dirname, '../cards/cards.json'), 'utf8').trim() + ';\n');
});

test('units: a manual-breaks card keeps every written line as its own line', () => {
  assert.strictEqual(C.units('A <b>\nB', 'manual'), 'A &lt;b&gt;<br>B');
});
test('units: each written line becomes its own unbreakable-by-choice span, text is escaped', () => {
  assert.strictEqual(C.units('One line'), '<span>One line</span>');
  // the first unit (the count) stays apart from the rest, so if a new line is needed the count is what stands alone
  assert.strictEqual(C.units('A day.\nB <c>\nD'), '<span>A day.</span> <span><span>B &lt;c&gt;</span> <span>D</span></span>');
});
