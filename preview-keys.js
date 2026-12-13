// Optional keyframe buttons for preview.html. Press K on a full-screen day to show or hide them.
// Needs `chapters` on the card in cards.json: [["Name", seconds], ...], seconds counted from the start of the card.
// Remove: delete this file and its <script> line in preview.html.
(() => {
const full = document.getElementById('full'), card = document.getElementById('fullCard');
let on = false, bar, token = 0;
const style = document.createElement('style');
style.textContent = `#keys{position:fixed;left:8px;top:50%;translate:0 -50%;z-index:5;display:grid;grid-template-columns:repeat(2,auto);gap:6px;cursor:default}
#keys button{min-height:44px;padding:0 10px;border:0;border-radius:12px;background:rgba(20,20,26,.78);color:#fff;font:600 13px system-ui;text-align:left;cursor:pointer;line-height:1.2}
#keys button small{display:block;font:500 12px system-ui;opacity:.7}
#keys button.on{background:#c9572e}`;
document.head.append(style);
const cards = () => window.CARDS || [];
let shown = null;
const current = () => { if (!card.querySelector('img') && shown) return shown; const m = /cards\/(\d+)\.svg/.exec((card.querySelector('img') || {}).src || ''); return m && cards().find(c => c.n === +m[1]); };
const anims = () => { const s = card.querySelector('svg'); return s ? s.getAnimations({subtree: true}) : []; };
const seek = t => anims().forEach(a => { a.currentTime = t * 1000; });
const build = c => {
  bar?.remove();
  bar = Object.assign(document.createElement('div'), {id: 'keys'});
  const add = (label, fn) => { const b = document.createElement('button'); b.innerHTML = label; b.onclick = e => { e.stopPropagation(); fn(b); }; bar.append(b); return b; };
  (c.chapters || []).forEach(([name, t]) => add(`${name}<small>${t} s</small>`, b => { seek(Math.max(0, t - .3)); bar.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); }));
  let paused = false;
  add('Pause', b => { paused = !paused; anims().forEach(a => paused ? a.pause() : a.play()); b.textContent = paused ? 'Play' : 'Pause'; });
  add('−3 s', () => anims().forEach(a => { a.currentTime = Math.max(0, a.currentTime - 3000); }));
  add('+3 s', () => anims().forEach(a => { a.currentTime += 3000; }));
  full.append(bar);
};
// the card is a plain <img>; to reach its animations, swap in the same SVG inline
const inline = async () => {
  const img = card.querySelector('img'), c = current(), mine = ++token;
  if (!img || !c) return;
  const text = await fetch(img.src, {cache: 'no-store'}).then(r => r.text()).catch(() => null);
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
const off = () => { on = false; token++; bar?.remove(); bar = null; };
new MutationObserver(() => { if (on && full.open && card.querySelector('img')) inline(); }).observe(card, {childList: true});
full.addEventListener('close', off);
document.addEventListener('keydown', e => {
  if (e.key.toLowerCase() !== 'k' || !full.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (on) { const c = current(), svg = card.querySelector('svg'); off(); if (svg && c) svg.replaceWith(Object.assign(new Image(), {src: `cards/${String(c.n).padStart(3, '0')}.svg`, alt: ''})); return; }
  on = true; inline();
});
})();
