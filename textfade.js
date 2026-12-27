// Dims the card's writing while a card's long animation plays behind it.
// A card opts in with "textFade": [from, to] (seconds from the start of the card) in cards.json. Other cards are untouched.
// The art is an <img>, whose clock the page cannot read, so this keeps its own clock, started when the card is shown.
window.TextFade = (() => {
  const LOW = 0, EDGE = 1.5;   // opacity while the animation plays; seconds to dim or return
  let el, range, started = 0, offset = null, raf = 0;
  const settled = new Map();   // card number -> address of its picture with the one-time animations already over
  const finish = svg => svg.replace(/animation:(?![^;}"]*infinite)[^;}"]*/g, '$&;animation-delay:-999s');
  const level = t => {
    const [from, to] = range;
    const down = Math.min(1, Math.max(0, (t - from) / EDGE)), up = Math.min(1, Math.max(0, (to - t) / EDGE));
    return 1 - (1 - LOW) * Math.min(down, up);
  };
  const tick = () => {
    const t = offset ?? (performance.now() - started) / 1000;
    el.style.opacity = level(t);
    raf = requestAnimationFrame(tick);
  };
  return {
    start(target, fade) {
      cancelAnimationFrame(raf);
      if (el && el !== target) el.style.opacity = '';
      el = target; range = fade; offset = null;
      if (!el) return;
      el.style.opacity = '';
      if (!fade || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      started = performance.now();
      tick();
    },
    setTime(t) { offset = t; },   // lets the preview's keyframe buttons drive the clock
    // The address to show a card from: the first time its file, after that the finished picture (a blob: address).
    // Browsers differ on whether an already loaded picture plays again, so this decides it.
    // The caller passes no fade to start() for a finished picture, and the writing shows at once.
    picture(key, path, fade) {
      if (!fade) return path;
      if (settled.has(key)) return settled.get(key) || path;
      settled.set(key, null);
      fetch(path).then(r => r.ok ? r.text() : Promise.reject())
        .then(svg => settled.set(key, URL.createObjectURL(new Blob([finish(svg)], {type: 'image/svg+xml'}))))
        .catch(() => settled.delete(key));
      return path;
    }
  };
})();
