// Optional keyframe buttons for preview.html. Press K on a full-screen day to show or hide them.
// Needs `chapters` on the card in cards.json: [["Name", seconds], ...], seconds counted from the start of the card.
// Remove: delete this file and its <script> line in preview.html.
(() => {
const full = document.getElementById('full'), card = document.getElementById('fullCard');
let on = false, bar, token = 0;
const style = document.createElement('style');
style.textContent = `@property --a0{syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes keys-spin{to{--a0:360deg}}
#keys{position:fixed;left:12px;top:50%;translate:0 -50%;z-index:5;display:grid;grid-template-columns:repeat(2,auto);gap:8px 6px;padding:14px;border-radius:34px;cursor:default;color:#fff;
 background:linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 60%,rgba(255,255,255,.08));
 backdrop-filter:blur(26px) saturate(1.8) brightness(1.05);-webkit-backdrop-filter:blur(26px) saturate(1.8) brightness(1.05);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 0 22px rgba(255,255,255,.05),0 18px 40px -12px rgba(0,0,0,.35)}
#keys::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;
 background:conic-gradient(from var(--a0),rgba(255,255,255,.14) 0 45%,#d9701f 72%,#ffc27a 92%,rgba(255,255,255,.14));
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);
 animation:keys-spin 6s linear infinite}
#keys button{min-height:44px;padding:0 14px;border:1px solid rgba(255,255,255,.22);border-radius:22px;background:rgba(255,255,255,.06);color:#fff;font:500 12px system-ui;letter-spacing:.01em;text-align:left;cursor:pointer;text-shadow:0 1px 4px rgba(0,0,0,.3);transition:background .2s}
#keys button:hover{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.4)}
#keys button small{font:400 12px system-ui;opacity:.65;margin-left:5px}
#keys button.on{background:rgba(255,255,255,.24);border-color:rgba(255,194,122,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}
@media (prefers-reduced-motion:reduce){#keys::before{animation:none;--a0:200deg}}`;
document.head.append(style);
const cards = () => window.CARDS || [];
let shown = null;
const current = () => { if (!card.querySelector('img') && shown) return shown; const n = +card.querySelector('img')?.dataset.num; return cards().find(c => c.n === n); };
const anims = () => { const s = card.querySelector('svg'); return s ? s.getAnimations({subtree: true}) : []; };
const seek = t => anims().forEach(a => { a.currentTime = t * 1000; });
const build = c => {
  bar?.remove();
  bar = Object.assign(document.createElement('div'), {id: 'keys'});
  const add = (label, fn) => { const b = document.createElement('button'); b.innerHTML = label; b.onclick = e => { e.stopPropagation(); fn(b); }; bar.append(b); return b; };
  (c.chapters || []).forEach(([name, t]) => add(`${name}<small>${t} s</small>`, b => { seek(Math.max(0, t - .3)); }));
  let paused = false;
  add('Pause', b => { paused = !paused; anims().forEach(a => paused ? a.pause() : a.play()); b.textContent = paused ? 'Play' : 'Pause'; });
  add('−3 s', () => anims().forEach(a => { a.currentTime = Math.max(0, a.currentTime - 3000); }));
  add('+3 s', () => anims().forEach(a => { a.currentTime += 3000; }));
  // a tap, scroll or swipe on the panel itself (between the buttons) must not close or turn the page
  ['click', 'wheel', 'touchstart', 'touchmove'].forEach(t => bar.addEventListener(t, e => e.stopPropagation(), {passive: true}));
  // the highlighted button follows the moment the card is showing
  const chapters = c.chapters || [], buttons = [...bar.children];
  let lit = -1;
  const follow = () => {
    if (!bar || !bar.isConnected) return;
    const a = anims()[0];
    if (a) window.TextFade?.setTime(a.currentTime / 1000);
    if (a && chapters.length) {
      const t = a.currentTime / 1000 + .4;   // a chapter button seeks .3 s early, so it counts as reached
      let i = -1;
      chapters.forEach(([, at], k) => { if (at <= t) i = k; });
      if (i !== lit) { buttons[lit]?.classList.remove('on'); buttons[i]?.classList.add('on'); lit = i; }
    }
    requestAnimationFrame(follow);
  };
  requestAnimationFrame(follow);
  full.append(bar);
};
// the card is a plain <img>; to reach its animations, swap in the same SVG inline
const inline = async () => {
  const img = card.querySelector('img'), c = current(), mine = ++token;
  if (!img || !c) return;
  const text = await fetch(`cards/${String(c.n).padStart(3, '0')}.svg`, {cache: 'no-store'}).then(r => r.text()).catch(() => null);
  if (!text || mine !== token || !on || card.querySelector('img') !== img) return;
  const box = document.createElement('div');
  box.innerHTML = text.replace(/<\?xml[^>]*>/, '');
  const svg = box.querySelector('svg');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  shown = c;
  img.replaceWith(svg);
  build(c);
};
const off = () => { on = false; token++; window.TextFade?.setTime(null); bar?.remove(); bar = null; };
new MutationObserver(() => { if (on && full.open && card.querySelector('img')) inline(); }).observe(card, {childList: true});
full.addEventListener('close', off);
document.addEventListener('keydown', e => {
  if (e.key.toLowerCase() !== 'k' || !full.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (on) { const c = current(), svg = card.querySelector('svg'); off(); if (svg && c) { const img = Object.assign(new Image(), {src: `cards/${String(c.n).padStart(3, '0')}.svg`, alt: ''}); img.dataset.num = c.n; svg.replaceWith(img); } return; }
  on = true; inline();
});
})();
