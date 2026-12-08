const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../countdown.js');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const schedule = JSON.parse(read('schedule.json'));
const cards = JSON.parse(read('cards/cards.json'));

// ---- the number typed on preview.html ----
test('parseDay accepts whole numbers from 0 to the last day', () => {
  assert.strictEqual(C.parseDay('0', 99), 0);
  assert.strictEqual(C.parseDay('19', 99), 19);
  assert.strictEqual(C.parseDay('99', 99), 99);
  assert.strictEqual(C.parseDay(' 7 ', 99), 7);
  assert.strictEqual(C.parseDay('007', 99), 7);
});
test('parseDay refuses everything else', () => {
  for (const bad of ['', ' ', '-1', '100', '1.5', '1e1', '+3', 'abc', '3 4', null, undefined, NaN])
    assert.strictEqual(C.parseDay(bad, 99), null, String(bad));
});
test('parseDay takes any day up to 365', () => {
  for (const day of [100, 199, 200, 300, 364, 365]) assert.strictEqual(C.parseDay(String(day), 365), day);
  assert.strictEqual(C.parseDay('366', 365), null);
});
test('parseDay follows the last day it is given', () => {
  assert.strictEqual(C.parseDay('120', 150), 120);
  assert.strictEqual(C.parseDay('120', 99), null);
});
test('lastDayOf is 365, or the highest day in the schedule if that is more', () => {
  assert.strictEqual(C.lastDayOf({default: [1, 2, 3, 4], 10: [5, 6, 7, 8]}), 365);
  assert.strictEqual(C.lastDayOf({default: [1, 2, 3, 4], 400: [5, 6, 7, 8], 12: [1, 2, 3, 4]}), 400);
  assert.strictEqual(C.lastDayOf({default: [1, 2, 3, 4]}), 365);
});
test('turnSlot goes round the four times of the day, both ways', () => {
  assert.strictEqual(C.turnSlot(0, 1), 1);
  assert.strictEqual(C.turnSlot(3, 1), 0);
  assert.strictEqual(C.turnSlot(0, -1), 3);
  assert.strictEqual(C.turnSlot(2, -1), 1);
});

// ---- what preview.html shows has to exist ----
test('every day from 0 to the last day has four published cards, with phrases in all three languages', () => {
  const byNumber = Object.fromEntries(cards.map(c => [c.n, c]));
  const grid = C.dayGrid(schedule, C.lastDayOf(schedule));
  grid.forEach((row, day) => {
    assert.strictEqual(row.length, 4, `day ${day}`);
    for (const n of row) {
      assert.ok(byNumber[n], `day ${day}: card ${n} is not in cards.json`);
      assert.ok(fs.existsSync(path.join(root, 'cards', String(n).padStart(3, '0') + '.svg')), `day ${day}: cards/${n}.svg is missing`);
      for (const lang of ['en', 'hu', 'it']) assert.ok(byNumber[n].phrases[lang], `card ${n} has no ${lang} phrase`);
    }
  });
});
test('every day of the preview can be drawn in each language', () => {
  const grid = C.dayGrid(schedule, C.lastDayOf(schedule));
  for (const lang of ['en', 'hu', 'it']) for (let day = 0; day < grid.length; day++) {
    assert.ok(C.word(lang, day), `${lang} ${day}`);
    assert.ok(C.UI[lang].days(day) && C.UI[lang].hours(day * 24), `${lang} ${day}`);
  }
});
test('cards/cards.js is a current copy of cards.json (the page reads cards.js)', () => {
  const sandbox = {window: {}};
  vm.runInNewContext(read('cards/cards.js'), sandbox);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(sandbox.window.CARDS)), cards);
});

// ---- the page itself ----
test('preview.html uses relative paths, and the files it loads exist', () => {
  const html = read('preview.html');
  assert.doesNotMatch(html, /(?:src|href)="\/(?!\/)/, 'an absolute path would break on GitHub Pages');
  for (const [, file] of html.matchAll(/<script src="([^"?]+)/g)) assert.ok(fs.existsSync(path.join(root, file)), file);
});
test('preview.html asks in all three languages, and names the four times of the day in each', () => {
  const html = read('preview.html');
  for (const lang of ['en', 'hu', 'it']) {
    const part = html.match(new RegExp(`\\b${lang}: \\{ask: '([^']+)'[^\\n]*names: \\[([^\\]]+)\\]`));
    assert.ok(part, lang);
    assert.strictEqual(part[2].split(',').length, 4, `${lang} names the four times of the day`);
  }
});
test('every element id preview.html uses in its script is in its markup', () => {
  const html = read('preview.html');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  for (const id of ['pick', 'wind', 'pickForm', 'ask', 'day', 'go', 'note', 'full', 'fullCard', 'fullText'])
    assert.ok(ids.has(id), `#${id} is missing`);
});
test('preview.html does not use ids that clash with built-in window properties', () => {
  const html = read('preview.html');
  const builtIn = ['status', 'name', 'length', 'top', 'parent', 'self', 'frames', 'event', 'history', 'location', 'screen', 'close', 'open', 'stop', 'focus', 'blur'];
  for (const [, id] of html.matchAll(/\bid="([^"]+)"/g)) assert.ok(!builtIn.includes(id), `id "${id}" shadows window.${id}`);
});
