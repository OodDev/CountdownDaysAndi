// Squirrel scene art (viewBox 360x640). Text is HTML, drawn over it by app.js.
(() => {
const r = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
const rnd = i => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const dot = (x, y, rad, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" ${extra}/>`;
const p = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const motes = (n, w, h, c, seed = 0) => r(n, i => dot(rnd(i + seed) * w, rnd(i + seed + 50) * h, .6 + rnd(i + 9) * 1.6, c, `class="twinkle" style="animation-delay:${-rnd(i) * 3}s"`));
const grad = (id, stops, extra = 'x1="0" y1="0" x2="0" y2="1"', type = 'linearGradient') =>
  `<${type} id="${id}" ${extra}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</${type}>`;
const leaf = (x, y, len, ang, c) => p(`M0 0Q${len * .5} ${-len * .28} ${len} 0Q${len * .5} ${len * .28} 0 0Z`, c, `transform="translate(${x} ${y}) rotate(${ang})"`);


// 4b. vertical forest with a squirrel on a mossy branch
const squirrel = () => rect(0, 0, 360, 640, 'url(#wood)') + dot(190, 120, 230, 'url(#sunbeam)')
  + r(5, i => p(`M${150 + i * 20} -10L${168 + i * 26} -10L${40 + i * 82} 640L${6 + i * 74} 640Z`, '#e4ffe9', `opacity=".08" class="twinkle" style="animation-delay:${-i}s"`))
  + r(7, i => rect(30 + i * 48 + rnd(i) * 22, 0, 4 + rnd(i + 2) * 9, 560, '#16382c', 'opacity=".45"'))
  + p('M0 0H112Q70 40 56 110Q66 230 36 330Q52 480 20 640H0ZM360 0H292Q318 150 300 300Q322 470 298 640H360Z', '#05120d')
  + p('M0 0H360V30Q310 75 270 48Q230 80 190 36Q130 62 90 34Q50 90 0 70Z', '#071a13')
  + p('M360 398Q270 420 190 414Q110 408 44 432L46 446Q120 432 194 440Q280 446 360 440Z', '#2b1d12')
  + p('M360 398Q270 420 190 414Q110 408 44 432Q120 418 190 424Q280 430 360 410Z', '#4f7a35')
  // squirrel: tail, body, haunch, head, paws, acorn
  + `<g transform="translate(0 4)"><g class="sway">${p('M205 405C262 412 306 372 296 316C288 270 240 262 228 292C220 316 244 330 256 316C250 340 262 372 232 386Q220 392 204 388Z', '#a9541f')}
     ${p('M216 398C262 396 288 362 282 320C276 292 250 282 238 296', 'none', 'stroke="#e08a45" stroke-width="7" stroke-linecap="round" opacity=".8"')}
     ${r(16, i => { const a = -2.5 + i * .23; return p(`M${264 + Math.cos(a) * 26} ${326 + Math.sin(a) * 42}l${Math.cos(a) * 12} ${Math.sin(a) * 12}`, 'none', 'stroke="#c46a2c" stroke-width="3" stroke-linecap="round"'); })}</g>
   ${p('M168 408C150 380 150 344 170 330C194 324 220 350 222 382Q222 404 204 410Z', '#b8602a')}
   ${p('M166 396C156 374 158 352 170 342C182 356 184 380 180 402Z', '#f3dcb8')}
   <ellipse cx="200" cy="390" rx="24" ry="21" fill="#a9541f"/>
   ${p('M196 408Q176 406 160 414', 'none', 'stroke="#8e431a" stroke-width="9" stroke-linecap="round"')}
   ${p('M152 296L149 270Q166 274 168 296ZM172 294L184 272Q192 288 184 304Z', '#a9541f')}
   ${p('M186 316C188 296 170 288 156 294C142 300 132 316 128 324Q130 334 146 338C166 346 186 336 186 316Z', '#bf672e')}
   ${p('M131 327Q146 320 160 330Q148 342 134 334Z', '#f3dcb8')}${dot(154, 311, 4.6, '#140a05')}${dot(155.6, 309.4, 1.5, '#fff')}${dot(129, 324, 3, '#3a1d0e')}
   <ellipse cx="139" cy="361" rx="11" ry="13" fill="#c8923f"/>${p('M126 355Q139 338 152 355Z', '#6b4423')}${p('M139 345v-7', 'none', 'stroke="#6b4423" stroke-width="3"')}
   ${p('M172 356Q160 372 144 366M174 366Q164 382 148 374', 'none', 'stroke="#8e431a" stroke-width="7" stroke-linecap="round"')}</g>`
  + r(34, i => leaf(rnd(i) * 360, 655 - rnd(i + 3) * 30, 40 + rnd(i + 6) * 55, -35 - rnd(i + 2) * 110, ['#0f3020', '#1b4a2c', '#0a2217'][i % 3]))
  + motes(55, 360, 540, '#eaffd9', 71)
  + '';

// morning forest: darker greens, a pale sunrise, light that swells and fades, two birds on the branch
const dawn = '<g class="rise"><circle class="breathe" cx="110" cy="265" r="130" fill="url(#blushhalo)"/>' + dot(110, 265, 28, '#fbeee9', 'opacity=".85"') + '</g>'
  + rect(0, 0, 360, 640, '#021208', 'class="shade" opacity="0"');
const bird = (x, y, flip, body, wing, move, delay) => `<g transform="translate(${x} ${y}) scale(${flip * .9} .9)"><g class="${move}" style="animation-delay:${delay}s">`
  + p('M-3 7v8M4 7v8', 'none', 'stroke="#4a3020" stroke-width="1.6"') + p('M8-2L24-7 21 4Z', wing) + `<ellipse rx="12" ry="9" fill="${body}"/>` + dot(-9, -7, 7, body)
  + p('M-15-8l-7 3 7 2Z', '#c99a5a') + dot(-11, -9, 1.5, '#10160f') + p('M-3-2Q8-7 14 2Q4 6-3-2Z', wing) + '</g></g>';
const forest = () => {
  const map = {'#16382c': '#0e3d22', '#4f7a35': '#3f7a22', '#1b4a2c': '#14502a', '#0f3020': '#0a2c18', '#0a2217': '#06180d'};
  let beam = 0;
  return squirrel().replace(/#[0-9a-f]{6}/g, c => map[c] || c)
    .replace('url(#wood)', 'url(#deep)')
    .replace(/opacity="\.08" class="twinkle" style="animation-delay:[^"]*"/g, () => `opacity=".2" class="ray" style="animation-delay:${-beam++ * 1.9}s"`)
    .replace(/<circle cx="190" cy="120" r="230"[^>]*\/>/, glow => glow + dawn) // behind trunks and squirrel
    + bird(76, 412, -1, '#d9a7a0', '#9c6f72', 'peck', 0) + bird(318, 398, 1, '#a9bfd0', '#6d869c', 'hop', -2);
};

// seasonal variations: recolour the squirrel card, then add weather and props
const season = (map, extra) => {
  let out = squirrel().replace(/#[0-9a-f]{6}/g, c => map[c] || c).replace('url(#wood)', `url(#${map.sky})`)
    .replace('url(#sunbeam)', `url(#${map.glow})`);
  return out + extra;
};
const falling = (n, shape) => r(n, i => `<g transform="translate(${rnd(i + 5) * 360} 0)"><g class="fall" style="animation-delay:${-rnd(i) * 9}s;animation-duration:${6 + rnd(i + 2) * 5}s">${shape(i)}</g></g>`);
const scarf = p('M146 337Q166 350 187 332L190 343Q168 362 145 348Z', '#c8323c') + p('M178 345Q192 365 188 388L176 385Q180 366 170 352Z', '#a92631');
// windy sunset: a low sun sinking behind the trunks, leaves blown sideways, a faster tail
const sunset = '<g class="set"><circle class="breathe" cx="112" cy="290" r="90" fill="url(#halo)"/>' + dot(112, 290, 23, '#ffd9a0') + '</g>';
const gusts = r(26, i => `<g transform="translate(${(i * 53) % 200 - 60} ${(i * 97) % 600})"><path class="gust" style="animation-duration:${3 + i % 5 * .7}s;animation-delay:${-i * .41}s" d="M-8 0Q0 -6 8 0Q0 6 -8 0Z" fill="${['#e8862a', '#c9431f', '#f0b73c'][i % 3]}"/></g>`);
const autumn = () => '<g class="windy">' + season({sky: 'autumn', glow: 'ember', '#16382c': '#7a3a18', '#05120d': '#2a1208', '#071a13': '#3a190a', '#4f7a35': '#a8762a',
    '#0f3020': '#8a3a14', '#1b4a2c': '#c4691d', '#0a2217': '#5e2410', '#e4ffe9': '#ffe9c2', '#eaffd9': '#ffe3a0'},
  falling(22, i => leaf(0, 0, 11 + rnd(i) * 9, rnd(i + 1) * 360, ['#e8862a', '#c9431f', '#f0b73c'][i % 3])))
  .replace('url(#autumn)', 'url(#sunset)')
  .replace(/<circle cx="190" cy="120" r="230"[^>]*\/>/, glow => glow + sunset) // behind trunks and squirrel
  + gusts + '</g>';
const winter = () => season({sky: 'frost', glow: 'sunbeam', '#16382c': '#6489b0', '#05120d': '#1a314c', '#071a13': '#33557a', '#4f7a35': '#f4f8fc',
    '#0f3020': '#25456a', '#1b4a2c': '#37648c', '#0a2217': '#183454', '#a9541f': '#9b5d41', '#b8602a': '#ac6947', '#bf672e': '#b7734d'},
  scarf.replace('#c8323c', '#d6323c') + rect(0, 440, 360, 200, 'url(#shade)') + falling(60, i => dot(0, 0, 1 + rnd(i) * 2.6, '#fff')));
const moonlit = () => season({sky: 'dusk', glow: 'moonglow', '#16382c': '#232a63', '#05120d': '#070a1f', '#071a13': '#0b0f2b', '#4f7a35': '#3c5a78',
    '#0f3020': '#141a45', '#1b4a2c': '#202a60', '#0a2217': '#0c1030', '#e4ffe9': '#cdd8ff', '#eaffd9': '#ffe27a'},
  p('M256 92a34 34 0 1 0 30 52a28 28 0 1 1-30-52Z', '#ffeab0') + motes(26, 360, 470, '#ffd75e', 140));

// squirrel with an open view to a snow-capped mountain
const mountain = () => {
  const peaks = p('M0 372L62 292 96 318 190 168 262 282 298 248 360 330V640H0Z', '#6f9a93')
    + p('M190 168L262 282 298 248 360 330V420H232Z', '#527d7a')
    + p('M190 168L150 232 168 224 178 244 193 222 208 246 218 228 234 238Z', '#f4faf5')
    + p('M298 248L276 270 290 267 298 280 308 266 322 275Z', '#e4f0ea')
    + p('M0 392Q70 340 140 376T270 372T360 366V640H0Z', '#3f6d5c')
    + p('M0 440Q100 396 190 438T360 424V640H0Z', '#234a3a')
    + r(46, i => { const x = i * 8 + rnd(i) * 6, y = 440 + rnd(i + 3) * 26, h = 20 + rnd(i + 7) * 26;
        return p(`M${x} ${y - h}L${x + 7} ${y}H${x - 7}Z`, '#17362a'); })
    + r(3, i => `<ellipse cx="${80 + i * 110}" cy="${374 + i % 2 * 26}" rx="90" ry="9" fill="#e9fbef" opacity=".22" style="filter:blur(6px)"/>`);
  return squirrel()
    .replace(/<rect [^>]*fill="#16382c" opacity="\.45"\/>/g, '')            // clear the trunks
    .replace(/(<circle cx="190" cy="120" r="230"[^>]*\/>)/, '$1' + peaks)  // behind the frame and branch;
};

// mountain under a night sky: moonlit palette, stars, moon, fireflies
const nightPeak = () => {
  const map = {'#6f9a93': '#39438a', '#527d7a': '#252d66', '#f4faf5': '#dfe5ff', '#e4f0ea': '#c5ceff', '#3f6d5c': '#1d2658', '#234a3a': '#131a42',
    '#17362a': '#0b102e', '#e9fbef': '#9fadf5', '#05120d': '#070a1f', '#071a13': '#0b0f2b', '#4f7a35': '#3c5a78', '#0f3020': '#141a45',
    '#1b4a2c': '#202a60', '#0a2217': '#0c1030', '#e4ffe9': '#cdd8ff', '#eaffd9': '#fff3c4'};
  return mountain().replace(/#[0-9a-f]{6}/g, c => map[c] || c).replace('url(#wood)', 'url(#dusk)').replace('url(#sunbeam)', 'url(#moonglow)')
    // stars and moon go behind the peaks
    .replace('<path d="M0 372', motes(70, 360, 230, '#ffffff', 210) + dot(268, 118, 52, 'url(#moonglow)')
      + p('M256 88a32 32 0 1 0 30 50a27 27 0 1 1-30-50Z', '#ffeab0') + '<path d="M0 372')
    + motes(22, 360, 460, '#ffd75e', 140);
};

document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${grad('sunset', [[0, '#5b3a6e'], [.28, '#b4536a'], [.5, '#f08a4b'], [.72, '#a4401c'], [1, '#2e1108']])}
  ${grad('halo', [[0, '#ffd08a', .95], [1, '#ff8a4a', 0]], '', 'radialGradient')}
  ${grad('ember', [[0, '#fff0c4', .95], [1, '#fff0c4', 0]], '', 'radialGradient')}
  ${grad('frost', [[0, '#9cc8ea'], [.45, '#daeef8'], [1, '#40668f']])}
  ${grad('shade', [[0, '#0c1c33', 0], [.4, '#0c1c33', .42], [1, '#0c1c33', .5]])}
  ${grad('dusk', [[0, '#3b4393'], [.6, '#1a1f52'], [1, '#080a22']])}
  ${grad('moonglow', [[0, '#b9c4ff', .55], [1, '#b9c4ff', 0]], '', 'radialGradient')}
  ${grad('deep', [[0, '#1f5c3c'], [.28, '#6fae74'], [.46, '#8fbf8a'], [.65, '#145433'], [1, '#031208']])}
  ${grad('blushhalo', [[0, '#f6e1dc', .8], [1, '#e8c4c4', 0]], '', 'radialGradient')}
  ${grad('wood', [[0, '#3f7a63'], [.6, '#1b4536'], [1, '#071a12']])}
  ${grad('sunbeam', [[0, '#f2fff0', .95], [1, '#f2fff0', 0]], '', 'radialGradient')}
</defs></svg>`);
window.SCENES = {forest, winter, autumn, night: nightPeak};
})();
