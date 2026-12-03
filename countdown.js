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
    return {days: Math.floor(ms / 864e5), hours: Math.floor(ms / 36e5)};
  }

  function sceneFor(date) {
    const h = date.getHours(), winter = h === 16 && date.getMinutes() >= 50;
    return winter ? 'winter' : h >= 5 && h < 17 ? 'forest' : h >= 17 && h < 21 ? 'autumn' : 'night';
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
      autumn: ['{n} leaf left to fall.', '{n} leaves left to fall.'],
      winter: ['{n} snowy morning to go.', '{n} snowy mornings to go.'],
      night: ['{n} night to the summit.', '{n} nights to the summit.']
    },
    hu: {
      forest: 'Még {n} makkot kell összegyűjteni.', autumn: 'Még {n} levél hullik le.',
      winter: 'Még {n} havas reggel van hátra.', night: 'Még {n} éjszaka a csúcsig.'
    },
    it: {
      forest: ['Ancora una ghianda da raccogliere.', 'Ancora {n} ghiande da raccogliere.'],
      autumn: ['Ancora una foglia da veder cadere.', 'Ancora {n} foglie da veder cadere.'],
      winter: ['Ancora una mattina di neve.', 'Ancora {n} mattine di neve.'],
      night: ['Ancora una notte fino alla vetta.', 'Ancora {n} notti fino alla vetta.']
    }
  };

  function line(lang, scene, n) {
    const entry = LINES[lang][scene];
    let w = word(lang, n);
    // Hungarian uses "két" rather than "kettő" before a noun
    if (lang === 'hu') w = w.replace(/kettő$/, 'két');
    const text = (typeof entry === 'string' ? entry : entry[n === 1 ? 0 : 1]).replace('{n}', w);
    return text[0].toUpperCase() + text.slice(1);
  }

  const UI = {
    en: {title: 'Countdown', days: n => n === 1 ? 'DAY' : 'DAYS', hours: n => n === 1 ? 'HOUR' : 'HOURS', wish: 'BIG WISH'},
    hu: {title: 'Visszaszámlálás', days: () => 'NAP', hours: () => 'ÓRA', wish: 'NAGY KÍVÁNSÁG'},
    it: {title: 'Conto alla rovescia', days: n => n === 1 ? 'GIORNO' : 'GIORNI', hours: n => n === 1 ? 'ORA' : 'ORE', wish: 'GRANDE DESIDERIO'}
  };

  const api = {TARGET, parseTarget, remaining, sceneFor, word, line, UI};
  if (typeof module !== 'undefined') module.exports = api;
  else root.Countdown = api;
})(this);
