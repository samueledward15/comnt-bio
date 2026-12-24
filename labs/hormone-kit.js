/* Comnt Bio Kit · hormones. Widgets (needs bio-kit.js, hormone-engine.js, comnt-icons.js):
   data-bk="starling" data-c="intact,cut,tied"   food → secretin → pancreatic juice; data-ask = predict first
   data-bk="glandtype"                            exocrine / endocrine / mixed, with moving secretions
   data-bk="receptor"                             insulin (receptor on the surface) / estrogen (receptor inside)
   data-bk="body"                                 tap a gland to see its hormones; "Find it" game
   data-bk="sort" data-set="types"                one item at a time, pick its group */
(function () {
  'use strict';
  const { KIND, el, h, C, calm } = window.BioKit, E = window.HormoneEngine, I = window.ComntIcons;
  const K = { ink: '#22375C', gut: '#F6C6BC', pan: '#EFD349', blood: '#D82B35', juice: '#5FB4E5', sec: '#7B3FA0', cell: '#CFE7A6', cell2: '#F6E3A1', cream: '#FFFBF3', food: '#A9713F', nerve: '#2C9B5E' };
  const svgOf = (p, vb, label) => el('svg', { viewBox: vb, role: 'img', 'aria-label': label }, p);
  const O = { stroke: K.ink, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
  const path = (p, d, fill, x) => el('path', Object.assign({ d, fill: fill || 'none' }, O, x), p);
  const tube = (p, d, w, fill) => { el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': w, 'stroke-linecap': 'round' }, p); return el('path', { d, fill: 'none', stroke: fill, 'stroke-width': w - 6, 'stroke-linecap': 'round' }, p); };
  const text = (p, x, y, t, a, st) => el('text', Object.assign({ x, y, 'text-anchor': a || 'middle' }, st ? { style: st } : {}), p, t);
  const dot = (p, q, r, f) => el('circle', { cx: q.x.toFixed(1), cy: q.y.toFixed(1), r, fill: f, stroke: '#fff', 'stroke-width': 1.2 }, p);
  const cl = x => Math.max(0, Math.min(1, x));
  const along = (pa, u) => pa.getPointAtLength(pa.getTotalLength() * cl(u));
  // play draw(t) from 0 to 1 once; loop(draw) repeats while the step is on screen
  function play(draw, T, done) { if (calm) { draw(1); done(); return () => {}; } let t0 = 0, off = false; const f = n => { if (off) return; t0 = t0 || n; const t = cl((n - t0) / T); draw(t); if (t < 1) requestAnimationFrame(f); else done(); }; requestAnimationFrame(f); return () => { off = true; }; }
  function loop(node, draw, T) { draw(calm ? .8 : 0); if (calm) return; let last = 0; const f = n => { if (!node.isConnected) return; if (node.offsetParent !== null && n - last > 30) { last = n; draw(n % T / T); } requestAnimationFrame(f); }; requestAnimationFrame(f); }
  const shell = box => { box.className = 'bk bk--side'; const st = h('<div class="bk-stage"></div>'); box.appendChild(st); return st; };
  const tabs = (box, items, cb) => { const b = box.appendChild(h(`<div class="bk-bar" role="group">${items.map(i => `<button type="button" class="bk-pill" data-k="${i[0]}">${i[1]}</button>`).join('')}</div>`)); const set = k => { b.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === k)); cb(k); }; b.addEventListener('click', e => { const x = e.target.closest('button'); if (x) set(x.dataset.k); }); return set; };

  /* ---------- Starling ---------- */
  const SN = { intact: 'Nerve intact', cut: 'Nerve cut', tied: 'Blood vessel tied', empty: 'No food' };
  const SW = {
    intact: 'الأكل وصل الاثنى عشر، والبنكرياس اشتغل. بس مين اللي بلّغه: العصب ولا حاجة تانية؟ عشان نعرف، <b>نقطع العصب</b>.',
    cut: 'قطعنا العصب والبنكرياس <b>برضه أفرز</b>! يبقى الرسالة ما جتش من العصب. دي مادة كيميائية (<bdi>secretin</bdi>) ماشية في <b>الدم</b>.',
    tied: 'السكرتين اتفرز، بس طريق الدم مقفول فماوصلش للبنكرياس. الهرمون <b>لازم الدم</b> ينقله.'
  };
  function sceneS(svg, r, t) {
    svg.textContent = ''; const s = r.setup;
    const ves = tube(svg, 'M86 190C46 190 38 284 104 284H286C346 284 344 214 298 184', 17, '#F2A09A');
    if (s.blood === 'tied') { path(svg, 'M242 270L262 298M262 270L242 298', 'none', { 'stroke-width': 5 }); text(svg, 262, 260, 'Tied', 'start'); }
    const nerve = 'M376 22C378 86 352 122 316 156'; el('path', { d: nerve, fill: 'none', stroke: K.nerve, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': s.nerve === 'cut' ? '62 34 200' : 'none' }, svg);
    text(svg, 400, 24, 'Nerve', 'end', 'fill:' + K.nerve).setAttribute('x', 366);
    if (s.nerve === 'cut') { const g = el('g', { transform: 'translate(352 72) scale(1.35)', fill: 'none', stroke: K.ink, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, svg); g.innerHTML = '<circle cx="6.5" cy="6.8" r="2.7"/><circle cx="6.5" cy="17.2" r="2.7"/><path d="M8.8 8.400L20 17M8.8 15.600L20 7"/>'; }
    const duo = tube(svg, 'M186 121H140C108 121 100 138 100 160V206C100 230 116 240 142 240H214', 36, K.gut);
    path(svg, 'M250 6V40C250 56 240 62 236 76C230 100 208 104 180 103V139C224 146 270 140 298 110C324 80 316 40 290 33C280 30 276 32 276 26V6', K.gut);
    path(svg, 'M126 178C126 158 146 154 166 161C202 172 250 152 300 157C324 160 326 178 306 184C262 197 214 206 168 204C140 203 126 196 126 178Z', K.pan);
    const duct = path(svg, 'M294 171C244 178 190 186 116 187', 'none', { 'stroke-width': 2, 'stroke-opacity': .5 });
    text(svg, 276, 78, 'Stomach'); text(svg, 10, 116, 'Duodenum', 'start'); text(svg, 256, 214, 'Pancreas'); text(svg, 344, 262, 'Blood', 'start', 'fill:' + K.blood);
    if (s.food) { const u = cl(t / .32); for (let i = 0; i < 6; i++) { const q = u < .5 ? { x: 262 - 4 + i % 3 * 7, y: 30 + 150 * u + (i % 2) * 8 } : along(duo, (u - .5) * 1.1 - i * .03); dot(svg, q, 5.5, K.food); } }
    const stopAt = (() => { let u = 0; while (u < 1 && along(ves, u).x < 236) u += .01; while (along(ves, u).y < 280 && u < 1) u += .01; while (along(ves, u).x < 236 && u < 1) u += .01; return u; })();
    if (r.secretin) for (let i = 0; i < 12; i++) { const u = cl((t - .34 - i * .012) / .4); if (u > 0) dot(svg, along(ves, r.arrives ? u : Math.min(u, stopAt - i * .017)), 4.6, K.sec); }
    if (r.juice) for (let i = 0; i < 9; i++) { const u = cl((t - .74 - i * .012) / .16); if (u > 0) dot(svg, along(duct, u), 5, K.juice); }
  }
  KIND.starling = box => {
    const keys = box.dataset.c.split(','), ask = box.hasAttribute('data-ask'), svg = svgOf(shell(box), '0 0 420 300', 'Starling experiment'), seen = {}; let k, stop = () => {};
    let ctl, read; const set = tabs(box, keys.map(x => [x, SN[x]]), x => { k = x; show(); });
    ctl = box.appendChild(h('<div></div>')); read = box.appendChild(h('<div class="bk-read" aria-live="polite" hidden></div>'));
    const go = '<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-run>';
    function show() {
      if (!ctl) return; stop(); const r = E.starling(E.CASES[k]); sceneS(svg, r, seen[k] ? 1 : 0); read.hidden = !seen[k];
      if (seen[k]) { out(r); return; }
      ctl.innerHTML = ask ? '<p class="bk-ask">Food reaches the duodenum. The pancreas will:</p><div class="bk-opts"><button type="button" class="bk-pill" data-v="1">Secrete its juice</button><button type="button" class="bk-pill" data-v="0">Do nothing</button></div>' : go + I.line('play') + ' Run</button></div>';
    }
    function out(r) { ctl.innerHTML = go + I.line('replay') + ' Run again</button></div>' + (ask && seen[k] !== 'x' ? `<p class="bk-ask">${seen[k] === String(+r.juice) ? 'You called it!' : 'Not what you expected? Read why:'}</p>` : ''); read.hidden = false; read.classList.toggle('is-stop', !r.juice); read.innerHTML = `<b class="v">${r.juice ? 'Pancreatic juice secreted' : 'No pancreatic juice'}</b><span class="ar">${SW[k]}</span>`; }
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const r = E.starling(E.CASES[k]), me = k, pick = b.dataset.v || seen[k] || 'x'; ctl.querySelectorAll('button').forEach(x => { x.disabled = true; }); read.hidden = true; stop(); stop = play(t => sceneS(svg, r, t), 4200, () => { if (me === k) { seen[k] = pick; out(r); } }); });
    set(keys[0]);
  };

  /* ---------- three types of glands ---------- */
  const GT = {
    exocrine: ['Exocrine gland', 'External secretion · has a <b>duct</b>', 'ليها <b>قناة</b> بتوصّل الإفراز لتجويف جوه الجسم (الغدد الهضمية) أو لبرّه الجسم (العرق والدموع واللبن).'],
    endocrine: ['Endocrine gland', 'Internal secretion · <b>ductless</b>', '<b>مالهاش قناة</b>. بتصب الهرمون في <b>الدم على طول</b>، والدم يوديه لأي مكان في الجسم.'],
    mixed: ['Mixed gland', 'Both parts in one gland', 'جزء <b>بقناة</b> وجزء <b>من غير قناة</b> في نفس الغدة. أشهرهم <b>البنكرياس</b>: عصارة في القناة، وهرمونات في الدم.']
  };
  function acinus(svg, x, t, dest) {
    path(svg, `M${x - 13} 128V44M${x + 13} 128V44`, 'none'); el('rect', { x: x - 11.5, y: 40, width: 23, height: 96, fill: '#fff' }, svg);
    for (let i = 0; i < 9; i++) { const q = -Math.PI / 2 + (i + 1) * 2 * Math.PI / 10; el('circle', Object.assign({ cx: x + 40 * Math.cos(q), cy: 170 + 40 * Math.sin(q), r: 16, fill: K.cell }, O), svg); el('circle', { cx: x + 42 * Math.cos(q), cy: 170 + 42 * Math.sin(q), r: 4.5, fill: K.ink }, svg); }
    el('circle', { cx: x, cy: 170, r: 24, fill: '#fff' }, svg);
    for (let i = 0; i < 8; i++) { const u = (t + i / 8) % 1; dot(svg, { x: x + 5 * Math.sin(i * 2.3), y: 182 - 152 * u }, 5, K.juice); }
    text(svg, x + 22, 84, 'Duct', 'start');
  }
  function islet(svg, x, t) {
    [[0, 0], [28, 0], [-28, 0], [14, -24], [-14, -24], [14, 24], [-14, 24]].forEach(p => { el('circle', Object.assign({ cx: x + p[0], cy: 158 + p[1], r: 16, fill: K.cell2 }, O), svg); el('circle', { cx: x + p[0], cy: 158 + p[1], r: 4.5, fill: K.ink }, svg); });
    for (let i = 0; i < 8; i++) { const u = (t + i / 8) % 1, q = u < .35 ? { x: x - 21 + i * 6, y: 196 + 58 * u / .35 } : { x: x - 21 + i * 6 + (u - .35) * 260, y: 254 }; if (q.x < 408) dot(svg, q, 4.8, K.sec); }
  }
  KIND.glandtype = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 300', 'Types of glands'); let k = 'exocrine', read;
    const draw = t => { svg.textContent = ''; const ex = k !== 'endocrine', en = k !== 'exocrine', mx = k === 'mixed';
      if (ex) { path(svg, mx ? 'M20 34H104M130 34H220' : 'M60 34H197M223 34H360'); text(svg, mx ? 24 : 64, 22, mx ? 'Into the duodenum' : 'Body cavity or outside', 'start'); }
      if (en) { tube(svg, 'M20 254H400', 30, '#F2A09A'); text(svg, 24, 290, 'Blood', 'start', 'fill:' + K.blood); }
      if (ex) acinus(svg, mx ? 117 : 210, t); if (en) islet(svg, mx ? 296 : 210, t);
      if (mx) { text(svg, 6, 233, 'Ductal part', 'start'); text(svg, 296, 104, 'Ductless part'); } };
    const set = tabs(box, [['exocrine', 'Exocrine'], ['endocrine', 'Endocrine'], ['mixed', 'Mixed']], x => { k = x; draw(.8); if (read) say(); });
    read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const say = () => { read.innerHTML = `<b class="v">${GT[k][0]}</b> · ${GT[k][1]}<br>${E.TYPES[k].join(' · ')}<span class="ar">${GT[k][2]}</span>`; };
    set('exocrine'); loop(svg.parentNode, draw, 5200);
  };

  /* ---------- target cells ---------- */
  const RC = { insulin: ['Insulin', 'Protein hormone · receptor <b>on the cell surface</b>', 'الإنسولين بروتين، فمستقبلاته <b>على سطح</b> الخلية. الخلايا التانية عدّى جنبها وما ردّتش، لأن معندهاش مستقبل على شكله.'], estrogen: ['Estrogen', 'Steroid hormone · receptor <b>inside the cell</b>', 'الإستروجين استيرويد، فبيدخل الخلية ومستقبله <b>جواها</b>. ونفس القاعدة: مفيش مستقبل ← مفيش استجابة.'] };
  KIND.receptor = box => {
    const svg = svgOf(shell(box), '0 0 420 300', 'Hormone and target cell'); let k = 'insulin', read;
    const shape = (p, x, y, f, kind) => kind === 0 ? el('rect', Object.assign({ x: x - 7, y: y - 7, width: 14, height: 14, fill: f }, O, { 'stroke-width': 2 }), p) : kind === 1 ? el('circle', Object.assign({ cx: x, cy: y, r: 7.5, fill: f }, O, { 'stroke-width': 2 }), p) : el('path', Object.assign({ d: `M${x} ${y - 8}L${x + 8} ${y + 7}H${x - 8}Z`, fill: f }, O, { 'stroke-width': 2 }), p);
    // receptor pockets, one shape per cell; only the middle one fits this hormone
    const pocket = (p, x, y, kind) => { const d = kind === 0 ? `M${x - 13} ${y - 9}V${y + 11}H${x + 13}V${y - 9}` : kind === 1 ? `M${x - 13} ${y - 6}A13 13 0 0 0 ${x + 13} ${y - 6}` : `M${x - 15} ${y + 11}H${x + 15}`; el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 8, 'stroke-linecap': 'round' }, p); el('path', { d, fill: 'none', stroke: K.pan, 'stroke-width': 3.5, 'stroke-linecap': 'round' }, p); };
    const draw = t => { svg.textContent = ''; tube(svg, 'M14 44H406', 44, '#F2A09A'); text(svg, 20, 88, 'Blood', 'start', 'fill:' + K.blood);
      const inside = k === 'estrogen', bound = cl((t - .55) / .1), on = t > .68 || calm;
      [80, 210, 340].forEach((x, i) => { const hit = i === 1; el('circle', Object.assign({ cx: x, cy: 200, r: 56, fill: hit && on ? K.cell : '#fff' }, O), svg); el('circle', Object.assign({ cx: x, cy: inside ? 226 : 212, r: 15, fill: K.cell2 }, O, { 'stroke-width': 2 }), svg); pocket(svg, x, inside ? 184 : 140, hit ? 1 : i ? 2 : 0); text(svg, x, 284, hit ? 'Target cell' : 'Other cell'); });
      if (on) text(svg, 210, 118, 'Responds!', 'middle', 'fill:' + '#347403');
      for (let i = 0; i < 9; i++) { const x = 20 + ((t * 1 + i / 9) % 1) * 380; shape(svg, x, 36 + i % 3 * 8, K.sec, 1); }
      const y1 = inside ? 178 : 134, u = cl((t - .2) / .35); if (t > .2) shape(svg, 210, 48 + (y1 - 48) * u, K.sec, 1); };
    const set = tabs(box, [['insulin', 'Insulin'], ['estrogen', 'Estrogen']], x => { k = x; if (read) say(); });
    read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); const say = () => { read.innerHTML = `<b class="v">${RC[k][0]}</b> · ${RC[k][1]}<span class="ar">${RC[k][2]}</span>`; };
    set('insulin'); loop(svg.parentNode, draw, 5000);
  };

  /* ---------- the body map ---------- */
  KIND.body = box => {
    const svg = svgOf(shell(box), '0 0 300 400', 'Endocrine glands in the body'); svg.classList.add('bk-body'); let sel = null, sex = 'f', game = null;
    const bar = box.appendChild(h(`<div class="bk-bar"><button type="button" class="bk-pill" data-s="f">Female</button><button type="button" class="bk-pill" data-s="m">Male</button><button type="button" class="bk-pill bk-pill--go" data-g>${I.line('target')} Find it</button></div>`)), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const F = { pituitary: '#EF8575', thyroid: '#D82B35', parathyroid: '#EFD349', thymus: '#C9E6FF', adrenal: '#EFD349', pancreas: '#EFD349', ovary: '#EF8575', testis: '#C9E6FF', canal: '#F6C6BC' };
    const G = {
      pituitary: g => { path(g, 'M150 36V44', 'none', { 'stroke-width': 4 }); path(g, 'M143 50a7 6.5 0 1 0 14 0a7 6.5 0 1 0-14 0z', F.pituitary); },
      thyroid: g => path(g, 'M150 116C146 104 140 98 135 100C128 104 129 124 137 130C143 133 146 126 150 126S157 133 163 130C171 124 172 104 165 100C160 98 154 104 150 116Z', F.thyroid),
      parathyroid: g => [[137, 109], [163, 109], [139, 122], [161, 122]].forEach(p => el('circle', { cx: p[0], cy: p[1], r: 4, fill: F.parathyroid, stroke: K.ink, 'stroke-width': 2 }, g)),
      thymus: g => path(g, 'M150 152C142 146 134 152 134 166C134 178 142 182 150 178C158 182 166 178 166 166C166 152 158 146 150 152ZM150 153V177', F.thymus),
      canal: g => { path(g, 'M160 196V206C160 214 152 216 150 222C146 234 158 238 168 234C184 228 188 208 176 202C171 200 169 202 169 196', F.canal); tube(g, 'M138 288H164C174 288 174 302 164 302H138C128 302 128 316 138 316H164', 13, F.canal); },
      adrenal: g => { [[104, 1], [196, -1]].forEach(p => { path(g, `M${p[0]} 250C${p[0] - 14 * p[1]} 250 ${p[0] - 16 * p[1]} 286 ${p[0]} 286C${p[0] + 8 * p[1]} 286 ${p[0] + 4 * p[1]} 274 ${p[0] + 3 * p[1]} 268S${p[0] + 10 * p[1]} 250 ${p[0]} 250Z`, '#D9A08F', { 'stroke-width': 2, 'data-n': 1 }); path(g, `M${p[0] - 11} 250C${p[0] - 9} 234 ${p[0] + 9} 234 ${p[0] + 11} 250C${p[0] + 4} 245 ${p[0] - 4} 245 ${p[0] - 11} 250Z`, F.adrenal); }); },
      pancreas: g => path(g, 'M122 262C122 252 132 250 142 254C156 259 168 248 180 252C187 255 185 263 177 265C160 270 146 275 134 274C126 273 122 270 122 262Z', F.pancreas),
      ovary: g => { path(g, 'M150 346C140 346 138 336 120 338M150 346C160 346 162 336 180 338', 'none'); path(g, 'M142 340H158L154 362H146Z', '#F6C6BC'); [[114, 346], [186, 346]].forEach(p => el('ellipse', Object.assign({ cx: p[0], cy: p[1], rx: 10, ry: 7.5, fill: F.ovary }, O), g)); },
      testis: g => [[139, 372], [161, 372]].forEach(p => el('ellipse', Object.assign({ cx: p[0], cy: p[1], rx: 9.5, ry: 12, fill: F.testis }, O), g))
    };
    const name = k => E.GLANDS.find(x => x[0] === k);
    const keys = () => E.GLANDS.map(x => x[0]).filter(k => k !== (sex === 'f' ? 'testis' : 'ovary'));
    function draw() {
      svg.textContent = '';
      path(svg, 'M150 6C122 6 112 28 114 50C116 70 126 84 134 90V104C130 118 92 120 74 128C58 136 54 160 50 196L40 268C39 282 56 284 59 270L74 200C78 226 82 244 80 270C74 306 66 330 66 398H234C234 330 226 306 220 270C218 244 222 226 226 200L241 270C244 284 261 282 260 268L250 196C246 160 242 136 226 128C208 120 170 118 166 104V90C174 84 184 70 186 50C188 28 178 6 150 6Z', K.cream);
      keys().slice().sort((a, b) => (a === 'canal' ? -1 : b === 'canal' ? 1 : a === 'parathyroid' ? 1 : b === 'parathyroid' ? -1 : 0)).forEach(k => { const g = el('g', { class: 'bk-gl' + (sel === k ? ' is-on' : ''), 'data-k': k, tabindex: 0, role: 'button', 'aria-label': game ? 'gland' : name(k)[1] }, svg); G[k](g); });
      const hit = { pituitary: [150, 46, 22], thyroid: [150, 118, 0], parathyroid: [0, 0, 0] }; const p = svg.querySelector('[data-k=pituitary]'); el('circle', { cx: hit.pituitary[0], cy: hit.pituitary[1], r: 20, fill: 'transparent' }, p);
      bar.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === sex));
    }
    const info = () => { const g = name(sel); read.innerHTML = g ? `<b class="v">${g[1]}</b><br>${g[2].join(' · ')}` : '<span class="ar">دوس على أي غدة في الرسمة وشوف بتفرز إيه.</span>'; };
    const ask = () => { if (!game.q.length) { read.innerHTML = `<b class="v">${game.ok} / ${game.n} from the first try</b>`; game = null; sel = null; draw(); return; } const g = name(game.q[0]); read.innerHTML = `<b>Find: ${g[1]}</b><br>${g[2].slice(0, 3).join(' · ')}`; };
    const tap = k => { if (!k) return; if (!game) { sel = k; draw(); info(); return; } if (k === game.q[0]) { if (!game.miss) game.ok++; game.miss = 0; game.q.shift(); sel = k; draw(); ask(); } else { game.miss = 1; const g = svg.querySelector(`[data-k=${k}]`); g.classList.add('is-bad'); setTimeout(() => g.classList.remove('is-bad'), 500); } };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) tap(g.dataset.k); }); svg.addEventListener('keydown', e => { const g = e.target.closest('[data-k]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g.dataset.k); } });
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.s) { sex = b.dataset.s; game = null; sel = null; draw(); info(); } else { const q = keys().sort(() => Math.random() - .5); game = { q, n: q.length, ok: 0, miss: 0 }; sel = null; draw(); ask(); } });
    draw(); info();
  };

  /* ---------- sort ---------- */
  const SETS = { types: { ask: 'What type of gland is it?', bins: [['exocrine', 'Exocrine'], ['endocrine', 'Endocrine'], ['mixed', 'Mixed']], items: () => Object.entries(E.TYPES).flatMap(([k, v]) => v.map(x => [x, k])),
    why: { exocrine: 'ليها قناة، والإفراز مش رايح للدم.', endocrine: 'من غير قناة، والهرمون للدم على طول.', mixed: 'جزء بقناة وجزء من غير قناة.' } } };
  KIND.sort = box => {
    const S = SETS[box.dataset.set]; box.className = 'bk'; let q, ok, n, cur;
    const next = () => { if (!q.length) { box.innerHTML = `<p class="bk-sortitem">${ok} / ${n}</p><div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} Play again</button></div>`; return; } cur = q.pop(); box.innerHTML = `<p class="bk-ask">${S.ask} <span style="opacity:.7">${n - q.length} / ${n}</span></p><p class="bk-sortitem">${cur[0]}</p><div class="bk-opts bk-opts--${S.bins.length}">${S.bins.map(b => `<button type="button" class="bk-pill" data-b="${b[0]}">${b[1]}</button>`).join('')}</div><div class="bk-read" hidden aria-live="polite"></div>`; };
    const start = () => { q = S.items().sort(() => Math.random() - .5); n = q.length; ok = 0; next(); };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('new' in b.dataset) return start(); if ('next' in b.dataset) return next(); const right = b.dataset.b === cur[1]; if (right) ok++; box.querySelectorAll('[data-b]').forEach(x => { x.disabled = true; if (x.dataset.b === cur[1]) x.classList.add('is-right'); }); if (!right) b.classList.add('is-wrong'); const r = box.querySelector('.bk-read'); r.hidden = false; r.innerHTML = `<span class="ar">${S.why[cur[1]]}</span>`; r.insertAdjacentHTML('afterend', `<div class="bk-bar" style="margin-top:8px"><button type="button" class="bk-pill bk-pill--go" data-next>${q.length ? 'Next' : 'See my score'}</button></div>`); });
    start();
  };
  window.HormoneKit = { K, O, svgOf, path, tube, text, dot, cl, along, play, loop, shell, tabs, SETS };
})();
