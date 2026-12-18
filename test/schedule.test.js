const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const C = require('../countdown.js');

const sched = {default: [1, 2, 3, 4], 5: [10, 2, 3, 4], 2: [10, 20, 3, 4]};

test('dayGrid lists the four cards of every day, from day 0 to the last day', () => {
  const grid = C.dayGrid(sched, 7);
  assert.strictEqual(grid.length, 8);
  assert.deepStrictEqual(grid[7], [1, 2, 3, 4]);
  assert.deepStrictEqual(grid[5], [10, 2, 3, 4]);
  assert.deepStrictEqual(grid[3], [10, 2, 3, 4]);
  assert.deepStrictEqual(grid[2], [10, 20, 3, 4]);
  assert.deepStrictEqual(grid[0], [10, 20, 3, 4]);
});

test('setCard on one day only touches that day', () => {
  const grid = C.dayGrid(sched, 7);
  const next = C.setCard(grid, 4, 'forest', 99, false);
  assert.strictEqual(next[4][0], 99);
  assert.strictEqual(next[5][0], 10);
  assert.strictEqual(next[3][0], 10);
  assert.strictEqual(grid[4][0], 10, 'the original is not changed');
});

test('setCard on a run changes the following days with the same card, up to the first that differs', () => {
  const grid = C.dayGrid(sched, 7);
  // winter is 2 on days 7..3 and 20 on days 2..0
  const next = C.setCard(grid, 6, 'winter', 77, true);
  assert.deepStrictEqual([7, 6, 5, 4, 3, 2, 1, 0].map(d => next[d][1]), [2, 77, 77, 77, 77, 20, 20, 20]);
});

test('setCard on a run does not go on to days that already have their own card', () => {
  const grid = C.dayGrid({default: [1, 2, 3, 4], 3: [9, 2, 3, 4]}, 5);
  const next = C.setCard(grid, 5, 'forest', 7, true);
  assert.deepStrictEqual([5, 4, 3, 2].map(d => next[d][0]), [7, 7, 9, 9]);
});

test('gridToSchedule writes only the days where a card changes', () => {
  const grid = C.dayGrid(sched, 7);
  assert.deepStrictEqual(C.gridToSchedule(grid, sched.default), sched);
  const next = C.setCard(grid, 4, 'forest', 99, false);
  assert.deepStrictEqual(C.gridToSchedule(next, sched.default), {default: [1, 2, 3, 4], 5: [10, 2, 3, 4], 4: [99, 2, 3, 4], 3: [10, 2, 3, 4], 2: [10, 20, 3, 4]});
});

test('a grid with no change from the default gives only the default', () => {
  assert.deepStrictEqual(C.gridToSchedule(C.dayGrid({default: [1, 2, 3, 4]}, 9), [1, 2, 3, 4]), {default: [1, 2, 3, 4]});
});

test('scheduleText: default first, then days from the largest, one per line', () => {
  assert.strictEqual(C.scheduleText(sched), '{\n  "default": [1, 2, 3, 4],\n\n  "5": [10, 2, 3, 4],\n  "2": [10, 20, 3, 4]\n}\n');
  assert.strictEqual(C.scheduleText({default: [1, 2, 3, 4]}), '{\n  "default": [1, 2, 3, 4]\n}\n');
});

test('changes lists every card that differs, by day then slot', () => {
  const a = C.dayGrid(sched, 7), b = C.setCard(C.setCard(a, 4, 'forest', 99, false), 1, 'night', 5, false);
  assert.deepStrictEqual(C.changes(a, b), [
    {day: 1, slot: 'night', from: 4, to: 5},
    {day: 4, slot: 'forest', from: 10, to: 99}
  ]);
  assert.deepStrictEqual(C.changes(a, a), []);
});

test('the real schedule.json survives a round trip through the grid', () => {
  const real = JSON.parse(fs.readFileSync(__dirname + '/../schedule.json', 'utf8'));
  const grid = C.dayGrid(real, 99);
  const back = C.gridToSchedule(grid, real.default);
  assert.deepStrictEqual(C.dayGrid(back, 99), grid);
});

test('every card the published schedule names exists: entry, picture and cards.js copy', () => {
  const sched = JSON.parse(fs.readFileSync(__dirname + '/../schedule.json', 'utf8'));
  const list = JSON.parse(fs.readFileSync(__dirname + '/../cards/cards.json', 'utf8'));
  const known = new Set(list.map(c => c.n));
  const copy = fs.readFileSync(__dirname + '/../cards/cards.js', 'utf8');
  assert.deepStrictEqual(JSON.parse(copy.replace(/^window\.CARDS = /, '').replace(/;\s*$/, '')), list, 'cards.js is out of date: regenerate it');
  for (const [day, nums] of Object.entries(sched)) for (const n of nums) {
    assert.ok(known.has(n), `day ${day}: card ${n} is not in cards.json`);
    assert.ok(fs.existsSync(`${__dirname}/../cards/${String(n).padStart(3, '0')}.svg`), `day ${day}: cards/${n}.svg is missing`);
  }
});

test('every card in cards.json is placed in a catalogue section', () => {
  const list = JSON.parse(fs.readFileSync(__dirname + '/../cards/cards.json', 'utf8'));
  const html = fs.readFileSync(__dirname + '/../catalogue.html', 'utf8');
  const block = html.slice(html.indexOf('const SECTIONS = ['), html.indexOf('];', html.indexOf('const SECTIONS = [')));
  const placed = new Set((block.match(/\[[\d,\s]+\]/g) || []).flatMap(a => JSON.parse(a)));
  const loose = list.map(c => c.n).filter(n => !placed.has(n));
  assert.deepStrictEqual(loose, [], 'cards missing from SECTIONS in catalogue.html');
});
