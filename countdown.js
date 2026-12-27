// Pure countdown and language logic, shared by the page and the tests.
(function (root) {
  const TARGET = new Date(2026, 11, 27, 19, 0, 0); // fallback if config.json cannot be read

  // "2026-12-27T19:00" (no time zone, so it means the visitor's local time); null if invalid
  function parseTarget(text) {
    const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(text);
    if (!m) return null;
    const [, y, mo, d, h, min] = m.map(Number);
    const date = new Date(y, mo - 1, d, h, min);
    return date.getMonth() === mo - 1 && date.getDate() === d && h < 24 && min < 60 ? date : null;
  }

  function remaining(now, target = TARGET) {
    const ms = Math.max(0, target - now);
    // calendar days, so the day before the target always reads 1; UTC keeps clock changes out
    const day = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return {days: Math.max(0, (day(target) - day(now)) / 864e5), hours: Math.floor(ms / 36e5)};
  }

  // days left for picking the card: the night card stays until 05:00, so the small hours belong to the evening before
  function cardDays(now, target = TARGET) {
    const evening = now.getHours() < 5 ? new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1) : now;
    return remaining(evening, target).days;
  }

  function sceneFor(date) {
    const h = date.getHours();
    return h >= 13 && h < 17 ? 'winter' : h >= 5 && h < 13 ? 'forest' : h >= 17 && h < 21 ? 'autumn' : 'night';
  }

  const EN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const EN_TENS = ' ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const HU = 'nulla egy kettő három négy öt hat hét nyolc kilenc'.split(' ');
  const HU_TENS = ' tíz húsz harminc negyven ötven hatvan hetven nyolcvan kilencven'.split(' ');
  const IT = 'zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove'.split(' ');
  const IT_TENS = '  venti trenta quaranta cinquanta sessanta settanta ottanta novanta'.split(' ');

  const words = {
    en: n => n < 20 ? EN[n] : EN_TENS[n / 10 | 0] + (n % 10 ? '-' + EN[n % 10] : ''),
    hu: n => {
      if (n < 10) return HU[n];
      const t = n / 10 | 0, u = n % 10;
      if (!u) return HU_TENS[t];
      return (t === 1 ? 'tizen' : t === 2 ? 'huszon' : HU_TENS[t]) + HU[u];
    },
    it: n => {
      if (n < 20) return IT[n];
      const u = n % 10;
      let tens = IT_TENS[n / 10 | 0];
      if (u === 1 || u === 8) tens = tens.slice(0, -1);
      return tens + (u === 3 ? 'tré' : u ? IT[u] : '');
    }
  };
  const word = (lang, n) => n >= 0 && n < 100 ? words[lang](n) : String(n);

  const LINES = {
    en: {
      forest: ['{n} acorn left to gather.', '{n} acorns left to gather.'],
      autumn: ['{n} leaf left. Unbe-leaf-able.\n(The tree is not handling it well).', '{n} leaves left. Unbe-leaf-able.\n(The tree is not handling it well).'],
      winter: ['{n} more day of cold hands.', '{n} more days of cold hands.'],
      night: ['{n} night to the Mountain.', '{n} nights to the Mountain.']
    },
    hu: {
      forest: 'Még {n} makkot kell összegyűjteni.', autumn: 'Még {n} levél van hátra. Fa-ntasztikus.\n(A fa nehezen viseli).',
      winter: 'Még {n} napig fázik a kezünk.', night: 'Még {n} éjszaka a Hegyig.'
    },
    it: {
      forest: ['Una ghianda da raccogliere.', '{n} ghiande da raccogliere.'],
      autumn: ['Ancora una foglia. Che foglia di arrivare!\n(L’albero non la sta gestendo bene).', 'Ancora {n} foglie. Che foglia di arrivare!\n(L’albero non la sta gestendo bene).'],
      winter: ['Ancora un giorno di mani fredde.', 'Ancora {n} giorni di mani fredde.'],
      night: ['Ancora una notte fino alla Montagna.', 'Ancora {n} notti fino alla Montagna.']
    }
  };

  // schedule.json order: one card per time slot; a listed card stays for the following days until changed, else the default
  const SLOTS = ['forest', 'winter', 'autumn', 'night'];
  function cardFor(schedule, days, scene) {
    const slot = SLOTS.indexOf(scene);
    // days count down, so the latest switch is the lowest listed number not below today
    const from = Object.keys(schedule ?? {}).map(Number)
      .filter(d => d >= days && schedule[d]?.[slot] !== undefined).sort((a, b) => a - b)[0];
    const list = from === undefined ? schedule?.default : schedule[from];
    const card = Array.isArray(list) ? list[slot] : null;
    return Number.isInteger(card) && card > 0 ? card : null;
  }

  // the card for a moment: from 05:00 on the day after the target, the optional "after" entry takes over
  function cardAt(schedule, date, target = TARGET) {
    const over = date >= new Date(target.getFullYear(), target.getMonth(), target.getDate() + 1, 5);
    return cardFor(over && schedule?.after ? {default: schedule.after} : schedule, cardDays(date, target), sceneFor(date));
  }

  const dayKeys = schedule => Object.keys(schedule || {}).filter(k => /^\d+$/.test(k));   // not "default" or "after"
  // schedule editor: the four cards of every day, day 0 first
  const dayGrid = (schedule, lastDay) => Array.from({length: lastDay + 1}, (_, day) => SLOTS.map(slot => cardFor(schedule, day, slot)));
  // preview page: the last day to ask for is 365, or the highest day in the schedule if that is more
  const lastDayOf = schedule => Math.max(365, ...dayKeys(schedule).map(Number));
  // the number typed there: a whole number from 0 to the last day, or null
  const parseDay = (text, lastDay) => {
    const t = typeof text === 'string' ? text.trim() : '';
    return /^\d+$/.test(t) && +t <= lastDay ? +t : null;
  };
  // next or previous time of day, round the four
  const turnSlot = (slot, step) => (slot + step + SLOTS.length) % SLOTS.length;
  // a run goes towards day 0 while the days show the same card as the first one did
  function setCard(grid, day, slot, card, run) {
    const i = SLOTS.indexOf(slot), was = grid[day][i], next = grid.map(row => [...row]);
    for (let d = day; d >= 0 && (d === day || (run && grid[d][i] === was)); d--) next[d][i] = card;
    return next;
  }
  // only the days where a card changes are written; a listed card stays until the next entry
  function gridToSchedule(grid, defaults, after) {
    const schedule = {default: [...defaults]};
    let previous = defaults;
    for (let day = grid.length - 1; day >= 0; day--) {
      if (grid[day].some((n, i) => n !== previous[i])) schedule[day] = [...grid[day]];
      previous = grid[day];
    }
    if (after) schedule.after = [...after];
    return schedule;
  }
  const scheduleText = schedule => {
    const days = [...dayKeys(schedule).sort((a, b) => b - a), ...(schedule.after ? ['after'] : [])].map(k => `  "${k}": [${schedule[k].join(', ')}]`);
    return `{\n  "default": [${schedule.default.join(', ')}]${days.length ? ',\n\n' + days.join(',\n') : ''}\n}\n`;
  };
  const changes = (before, after) => after.flatMap((row, day) => row.flatMap((to, i) => to === before[day][i] ? [] : [{day, slot: SLOTS[i], from: before[day][i], to}]));

  // card phrases: "{n}" is the number word, "[one|many]" follows the count
  function fillLine(lang, text, n) {
    let w = word(lang, n);
    // Hungarian uses "két" rather than "kettő" before a noun
    if (lang === 'hu') w = w.replace(/kettő$/, 'két');
    const out = text.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, one, many) => n === 1 ? one : many).replaceAll('{n}', w);
    return out[0].toUpperCase() + out.slice(1);
  }

  // Each written line is a unit: units share a line when they fit and only split when too wide.
  // CSS: `.phrase{text-wrap:balance}` and `.phrase span{display:inline-block;text-wrap:balance}`.
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // A card with `"breaks": "manual"` in cards.json (poetry, exact timing) keeps every line break as written.
  function units(text, breaks) {
    if (breaks === 'manual') return text.split('\n').map(esc).join('<br>');
    const u = text.split('\n').map(s => '<span>' + esc(s) + '</span>');
    // the rest is one block: beside the count if it all fits, else on the next line, so the count is what stands alone
    return u.length > 1 ? u[0] + ' <span>' + u.slice(1).join(' ') + '</span>' : u[0];
  }

  function line(lang, scene, n) {
    const entry = LINES[lang][scene];
    return fillLine(lang, typeof entry === 'string' ? entry : entry[n === 1 ? 0 : 1], n);
  }

  const UI = {
    en: {title: 'Countdown', days: n => n === 1 ? 'DAY' : 'DAYS', hours: n => n === 1 ? 'HOUR' : 'HOURS', wish: 'BIG WISH'},
    hu: {title: 'Visszaszámlálás', days: () => 'NAP', hours: () => 'ÓRA', wish: 'NAGY KÍVÁNSÁG'},
    it: {title: 'Conto alla rovescia', days: n => n === 1 ? 'GIORNO' : 'GIORNI', hours: n => n === 1 ? 'ORA' : 'ORE', wish: 'IO VOGLIO'}
  };

  const api = {TARGET, parseTarget, remaining, cardDays, sceneFor, cardFor, cardAt, dayGrid, lastDayOf, parseDay, turnSlot, setCard, gridToSchedule, scheduleText, changes, fillLine, units, word, line, UI};
  if (typeof module !== 'undefined') module.exports = api;
  else root.Countdown = api;
})(this);
