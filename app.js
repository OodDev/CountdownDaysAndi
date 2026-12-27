(() => {
  const C = window.Countdown;
  const $ = id => document.getElementById(id);

  // ?now=2026-12-20T22:00 previews any moment; time keeps running from there
  const preview = Date.parse(new URLSearchParams(location.search).get('now'));
  const offset = Number.isNaN(preview) ? 0 : preview - Date.now();
  const now = () => new Date(Date.now() + offset);

  let lang = 'en', scene = null, shown = '', target = C.TARGET;
  let schedule = {}, cards = {};
  const failed = new Set(); // card files that would not load
  try { const saved = localStorage.getItem('lang'); if (C.UI[saved]) lang = saved; } catch {}

  const file = n => `cards/${String(n).padStart(3, '0')}.svg`;

  function paint(name, card) {
    const src = card && (window.TextFade?.picture(card.n, file(card.n), card.textFade) ?? file(card.n));
    const art = $('art'), old = [...art.children];
    art.insertAdjacentHTML('beforeend', card
      ? `<img src="${src}" alt="">`
      : `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">${window.SCENES[name]()}</svg>`);
    const next = art.lastElementChild;
    if (old.length) {
      next.style.opacity = 0;
      next.getBoundingClientRect(); // commit the start state so the fade runs
      next.style.opacity = 1;
      setTimeout(() => old.forEach(el => el.remove()), 1300);
    }
  }

  // shrink long words ("ventiquattro.") until they fit the card
  function fit() {
    const big = $('big');
    big.style.fontSize = '';
    const room = $('card').clientWidth * .9;
    if (big.offsetWidth > room) big.style.fontSize = parseFloat(getComputedStyle(big).fontSize) * room / big.offsetWidth + 'px';
  }

  function render() {
    const date = now(), {days, hours} = C.remaining(date, target), name = C.sceneFor(date);
    const number = C.cardAt(schedule, date, target);
    const card = failed.has(number) ? null : cards[number];
    const picture = card ? `card ${card.n}` : name;
    if (picture !== scene) {
      scene = picture;
      paint(name, card);
      const finished = $('art').lastElementChild.src?.startsWith('blob:');
      if (card) $('art').lastElementChild.onerror = e => { failed.add(card.n); e.target.remove(); scene = null; shown = ''; render(); };
      document.body.dataset.scene = name;
      window.TextFade?.start(document.querySelector('.count'), finished ? null : card?.textFade);
    }
    const key = [lang, picture, days, hours].join();
    if (key === shown) return;
    shown = key;
    const ui = C.UI[lang];
    document.documentElement.lang = lang;
    document.title = `${days} · ${ui.title}`;
    $('big').textContent = C.word(lang, days) + '.';
    // words without tails (g j p q y) sit closer to the phrase; words with tails move down half the tail depth
    $('big').classList.toggle('tail', /[gjpqy]/i.test($('big').textContent));
    $('line').innerHTML = C.units(card?.phrases?.[lang] ? C.fillLine(lang, card.phrases[lang], days) : C.line(lang, name, days), card?.breaks);
    $('days').textContent = days;
    $('hours').textContent = hours;
    $('days-label').textContent = ui.days(days);
    $('hours-label').textContent = ui.hours(hours);
    $('wish-label').textContent = ui.wish;
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    fit();
  }

  document.querySelector('nav').addEventListener('click', e => {
    const chosen = e.target.dataset.lang;
    if (!chosen) return;
    lang = chosen;
    try { localStorage.setItem('lang', lang); } catch {}
    render();
  });
  addEventListener('resize', fit);
  document.addEventListener('visibilitychange', () => ready && render());
  document.fonts?.ready.then(fit);
  let ready = false;
  setInterval(() => ready && render(), 1000);

  // the end time lives in config.json (edited through admin.html); wait for it to avoid a flash of the wrong number
  const load = url => fetch(url, {cache: 'no-store'}).then(res => res.ok ? res.json() : Promise.reject());
  Promise.allSettled([
    load('config.json').then(config => { target = C.parseTarget(config.target) || target; }),
    load('schedule.json').then(data => { schedule = data; }),
    load('cards/cards.json').then(list => { cards = Object.fromEntries(list.map(c => [c.n, c])); })
  ]).then(() => { ready = true; render(); });
})();
