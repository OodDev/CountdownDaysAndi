(() => {
  const C = window.Countdown;
  const $ = id => document.getElementById(id);

  // ?now=2026-12-20T22:00 previews any moment; time keeps running from there
  const preview = Date.parse(new URLSearchParams(location.search).get('now'));
  const offset = Number.isNaN(preview) ? 0 : preview - Date.now();
  const now = () => new Date(Date.now() + offset);

  let lang = 'en', scene = null, shown = '', target = C.TARGET;
  try { const saved = localStorage.getItem('lang'); if (C.UI[saved]) lang = saved; } catch {}

  function paint(name) {
    const art = $('art'), old = [...art.children];
    art.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">${window.SCENES[name]()}</svg>`);
    const next = art.lastElementChild;
    if (old.length) {
      next.style.opacity = 0;
      next.getBoundingClientRect(); // commit the start state so the fade runs
      next.style.opacity = 1;
      setTimeout(() => old.forEach(el => el.remove()), 1300);
    }
    document.body.dataset.scene = name;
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
    if (name !== scene) paint(scene = name);
    const key = [lang, name, days, hours].join();
    if (key === shown) return;
    shown = key;
    const ui = C.UI[lang];
    document.documentElement.lang = lang;
    document.title = `${days} · ${ui.title}`;
    $('big').textContent = C.word(lang, days) + '.';
    $('line').textContent = C.line(lang, name, days);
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
  fetch('config.json', {cache: 'no-store'})
    .then(res => res.json())
    .then(config => { target = C.parseTarget(config.target) || target; })
    .catch(() => {})
    .finally(() => { ready = true; render(); });
})();
