/* Comnt Bio Kit: turns <div data-bk="…"> into live experiments. Physics-free: every outcome comes from the engines.
   <div data-bk="seedling" data-c="side">            one experiment with a Run button
   <div data-bk="seedling" data-c="opaque,glass">    tabs, one per experiment
     data-ask     the student predicts the result first, then the experiment runs
     data-static  finished drawing only (add data-parts to name the two sites)
   <div data-bk="seedlab">   free lab with tasks      <div data-bk="eight">   the eight book cases on one page */
(function () {
  'use strict';
  const E = window.AuxinEngine, NS = 'http://www.w3.org/2000/svg';
  const C = { ink: '#22375C', stem: '#A9D15A', tip: '#5E9A1C', aux: '#D82B35', sun: '#EFD349', soil: '#A9713F', glass: '#C9E6FF', gel: '#F6E3A1', mica: '#9AA6BC' };
  const el = (t, a, p, txt) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (txt != null) n.textContent = txt; if (p) p.appendChild(n); return n; };
  const h = html => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NAMES = { side: 'Side light', cut: 'Tip removed', opaque: 'Opaque cap', glass: 'Glass cap', gelatin: 'Gelatine disc', mica: 'Mica sheet', all: 'Light from all sides', onside: 'Tip on one side', ex1: 'The question', ch2: 'The question' };
  const VERDICT = { towards: 'Bends towards the light', away: 'Bends away from the light', straight: 'Grows straight up', stops: 'Stops growing, no bending', left: 'Bends to the left', right: 'Bends to the right' };
  const WHY = {
    side: 'الأوكسين اتجمّع أكتر في الناحية <b>الضلمة</b>، فخلاياها طولت أكتر، والساق مالت ناحية الضوء.',
    cut: 'شلنا <b>مصدر</b> الأوكسين. مفيش أوكسين، يبقى مفيش نمو ولا انحناء.',
    opaque: 'القمة بتفرز أوكسين عادي، فالبادرة <b>بتنمو</b>. بس الغطا الأسود منع الضوء عن القمة، فالأوكسين نزل بالتساوي على الناحيتين.',
    glass: 'الإزاز بيعدّي الضوء، فالقمة حسّت بيه ووزّعت الأوكسين، كأن مفيش غطا.',
    gelatin: 'الجيلاتين <b>بيعدّي</b> الأوكسين. فالإشارة وصلت من القمة لمنطقة الانحناء مع إنها مقطوعة.',
    mica: 'الميكا <b>مش بتعدّي</b> الأوكسين. القمة بتفرزه بس محبوس فوق، فاللي تحت لا بينمو ولا بينحني.',
    all: 'الضوء جاي من كل ناحية، فالأوكسين اتوزّع <b>بالتساوي</b>، والبادرة طلعت لفوق.',
    onside: 'الأوكسين نزل في الناحية اللي <b>تحت القمة بس</b>. الناحية دي طولت، فالساق مالت <b>للناحية التانية</b>.',
    ex1: 'الجيلاتين بيعدّي الأوكسين فالبادرة بتنمو، والغطا الأسود مانع القمة تحس بالضوء فالتوزيع متساوي.',
    ch2: 'القمة على الشمال، فالأوكسين نزل في الشمال بس. الشمال طوّل، والساق مالت يمين.'
  };

  /* ---------- the seedling ---------- */
  const W = 420, H = 326, BX = 210, GY = 262, HW = 17, LEN = 112, TIP = 20;
  function draw(svg, r, t, o = {}) {
    svg.textContent = ''; const s = r.setup;
    const Lb = LEN * (1 + (r.grows ? .36 : 0) * t), th = r.angle * t * Math.PI / 180, a = .3 * Lb, b = .92 * Lb;
    const phi = d => d <= a ? 0 : d >= b ? th : th * (d - a) / (b - a);
    const at = d => { let x = BX, y = GY, n = 50, ds = d / n; for (let i = 0; i < n; i++) { const p = phi((i + .5) * ds); x += Math.sin(p) * ds; y -= Math.cos(p) * ds; } return [x, y, phi(d)]; };
    const off = (d, u) => { const [x, y, p] = at(d); return [x + Math.cos(p) * u, y + Math.sin(p) * u]; };
    const P = q => q.map(v => v.toFixed(1)).join(' ');
    // light
    if (s.light === 'dark') { if (!o.mini) { el('path', { d: 'M52 26a22 22 0 1 0 22 30a18 18 0 0 1 -22 -30z', fill: '#fff', stroke: C.ink, 'stroke-width': 3 }, svg); el('text', { x: 62, y: 98, 'text-anchor': 'middle' }, svg, 'Dark'); } }
    else {
      const arrow = (x1, y1, x2, y2) => { const an = Math.atan2(y2 - y1, x2 - x1), q = (d, w) => [x2 - Math.cos(an) * d - Math.sin(an) * w, y2 - Math.sin(an) * d + Math.cos(an) * w]; const g = el('g', { stroke: C.ink, 'stroke-width': 2, fill: C.sun, 'stroke-linejoin': 'round' }, svg); const p = (x, y, w) => [x - Math.sin(an) * w, y + Math.cos(an) * w]; el('path', { d: `M${P(p(x1, y1, 3.5))}L${P(q(12, 3.5))}L${P(q(12, 9))}L${P([x2, y2])}L${P(q(12, -9))}L${P(q(12, -3.5))}L${P(p(x1, y1, -3.5))}Z` }, g); };
      const sun = (x, y) => { for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; el('line', { x1: x + 25 * Math.cos(q), y1: y + 25 * Math.sin(q), x2: x + 34 * Math.cos(q), y2: y + 34 * Math.sin(q), stroke: C.ink, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg); } el('circle', { cx: x, cy: y, r: 19, fill: C.sun, stroke: C.ink, 'stroke-width': 3 }, svg); };
      const side = L => { const f = L ? 1 : -1, x = L ? 0 : W; [96, 122, 148].forEach(y => arrow(x + f * 80, y, x + f * 132, y)); };
      if (s.light === 'left') { sun(40, 122); side(true); } if (s.light === 'right') { sun(380, 122); side(false); }
      if (s.light === 'all') { side(true); side(false); arrow(150, 14, 178, 44); arrow(270, 14, 242, 44); arrow(BX, 6, BX, 40); }
    }
    // soil
    el('path', { d: `M12 ${GY}H408`, stroke: C.ink, 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    const SO = `M62 ${GY}Q${BX} ${GY - 16} 358 ${GY}L340 ${H - 14}Q338 ${H - 4} 326 ${H - 4}H94Q82 ${H - 4} 80 ${H - 14}Z`;
    el('path', { d: SO, fill: C.soil }, svg); el('path', { d: `M68 ${GY + 22}Q${BX} ${GY + 12} 352 ${GY + 22}L340 ${H - 14}Q338 ${H - 4} 326 ${H - 4}H94Q82 ${H - 4} 80 ${H - 14}Z`, fill: '#8A5530' }, svg);
    [[104, 12, 6], [134, 40, 7], [286, 42, 8], [318, 14, 6], [262, 14, 4], [160, 18, 4], [112, 46, 4], [306, 32, 4]].forEach(p => el('ellipse', { cx: p[0], cy: GY + p[1], rx: p[2] * 1.4, ry: p[2], fill: p[2] > 5 ? '#C99A6B' : '#6B3F22' }, svg));
    [`M${BX} ${GY + 12}C${BX - 4} ${GY + 30} ${BX + 4} ${GY + 42} ${BX} ${GY + 56}`, `M${BX - 3} ${GY + 16}C${BX - 18} ${GY + 24} ${BX - 26} ${GY + 34} ${BX - 40} ${GY + 44}M${BX + 3} ${GY + 16}C${BX + 18} ${GY + 24} ${BX + 28} ${GY + 32} ${BX + 40} ${GY + 46}M${BX - 1} ${GY + 34}l-14 14M${BX + 1} ${GY + 38}l14 12`].forEach((d, i) => { el('path', { d, fill: 'none', stroke: C.ink, 'stroke-width': i ? 5.5 : 8, 'stroke-linecap': 'round' }, svg); el('path', { d, fill: 'none', stroke: '#F6E6CF', 'stroke-width': i ? 2.6 : 4.6, 'stroke-linecap': 'round' }, svg); });
    el('path', { d: SO, fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
    // stem
    const N = 24, left = [], right = []; for (let i = 0; i <= N; i++) { left.push(off(Lb * i / N, -HW)); right.push(off(Lb * i / N, HW)); }
    el('path', { d: 'M' + left.map(P).join('L') + 'L' + right.reverse().map(P).join('L') + 'Z', fill: C.stem, stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
    const strip = (u, w, c) => { const q = []; for (let i = 1; i < N; i++) q.push(off(Lb * i / N, u)); el('path', { d: 'M' + q.map(P).join('L'), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, svg); }; strip(HW - 5.5, 8, '#83B53C'); strip(-HW + 5.5, 4, '#DDF0B4');
    // cells: the same 8 rows before and after, so growth shows as longer cells
    const cell = { stroke: C.ink, 'stroke-width': 1.2, 'stroke-opacity': .45, fill: 'none' }, mid = [];
    for (let i = 0; i <= N; i++) mid.push(off(Lb * i / N, 0)); el('path', Object.assign({ d: 'M' + mid.map(P).join('L') }, cell), svg);
    for (let i = 1; i < 8; i++) el('path', Object.assign({ d: `M${P(off(Lb * i / 8, -HW + 2))}L${P(off(Lb * i / 8, HW - 2))}` }, cell), svg);
    // disc, tip, cap
    const [ex, ey, ep] = at(Lb), deg = ep * 180 / Math.PI, top = el('g', { transform: `translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${deg.toFixed(1)})` }, svg);
    const disc = s.disc !== 'none', lift = disc ? 8 : 0, sh = s.tip === 'left' ? -HW : s.tip === 'right' ? HW : 0;
    const dome = (w, base, up) => `M${-w} ${base}V${-TIP - up}C${-w} ${-TIP - 26 - up} ${w} ${-TIP - 26 - up} ${w} ${-TIP - up}V${base}Z`;
    const tipG = el('g', { transform: `translate(${sh} ${-lift})` }, top);
    if (s.tip !== 'off') el('path', { d: dome(HW, 0, 0), fill: C.tip, stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, tipG); if (s.tip !== 'off') el('path', { d: `M${-HW + 6} -6V-20C${-HW + 6} -28 -6 -33 0 -34`, fill: 'none', stroke: '#8CC63F', 'stroke-width': 4, 'stroke-linecap': 'round' }, tipG);
    if (disc) el('rect', { x: -HW - 8, y: -lift, width: 2 * HW + 16, height: 8, rx: s.disc === 'mica' ? 0 : 4, fill: s.disc === 'mica' ? C.mica : C.gel, stroke: C.ink, 'stroke-width': 2.5 }, top);
    // auxin: 30 dots leave the tip and travel down the side the engine gives them
    if (r.made && !o.noaux) {
      const M = 30, nl = Math.round(M * r.tipL / 100), rnd = i => (Math.sin(i * 91.7 + 3) * 4373.3 % 1 + 1) % 1;
      for (let i = 0; i < M; i++) {
        const L = i < nl, u0 = (i % 2 ? 1 : -1) * (3 + 9 * rnd(i)), u1 = (L ? -1 : 1) * (4 + 9 * rnd(i + 40));
        const go = Math.max(0, Math.min(1, t * 1.7 - .7 * rnd(i + 80))), ss = Math.min(1, t * 3), u = s.tip === 'on' ? u0 + (u1 - u0) * ss : u0;
        const y0 = -6 - 22 * rnd(i + 120); let x, y;
        if (r.passes && go > 0) { const d = Lb * (1 - go * (.08 + .5 * rnd(i + 160))); [x, y] = off(d, s.tip === 'on' ? u : u1); }
        else { const p = deg * Math.PI / 180, lx = u + sh, ly = y0 - lift; x = ex + lx * Math.cos(p) - ly * Math.sin(p); y = ey + lx * Math.sin(p) + ly * Math.cos(p); }
        el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 3.3, fill: C.aux, stroke: '#fff', 'stroke-width': .9 }, svg);
      }
    }
    if (s.cover !== 'none' && s.tip !== 'off') el('path', { d: dome(HW + 6, 0, 5), transform: `translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${deg.toFixed(1)}) translate(${sh} ${-lift - (disc ? 1 : 0)})`, fill: s.cover === 'opaque' ? C.ink : C.glass, 'fill-opacity': s.cover === 'opaque' ? 1 : .55, stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
    // names, on the side away from the light and the bend
    if (o.mini) return;
    const rs = s.light === 'right' || (s.light !== 'left' && r.bend === 'right') ? -1 : 1, lx = rs > 0 ? 292 : 128, an = rs > 0 ? 'start' : 'end';
    const name = (txt, y, tx, ty) => { el('path', { d: `M${lx - rs * 5} ${y - 5}L${tx.toFixed(1)} ${ty.toFixed(1)}`, stroke: C.ink, 'stroke-width': 2, fill: 'none' }, svg); el('text', { x: lx, y, 'text-anchor': an }, svg, txt); };
    const tipAt = up => { const p = ep, x = sh + rs * HW * .7, y = -lift - up; return [ex + x * Math.cos(p) - y * Math.sin(p), ey + x * Math.sin(p) + y * Math.cos(p)]; };
    if (o.parts) { const m = off(Lb * .6, rs * HW); name('Receptor site', 60, ...tipAt(18)); el('text', { x: lx, y: 79, 'text-anchor': an, style: 'font-weight:500;font-size:14px' }, svg, 'coleoptile tip'); name('Responding site', 168, ...m); el('text', { x: lx, y: 187, 'text-anchor': an, style: 'font-weight:500;font-size:14px' }, svg, 'where it bends'); return; }
    if (s.cover !== 'none' && s.tip !== 'off') name(s.cover === 'opaque' ? 'Opaque cap' : 'Glass cap', 52, ...tipAt(26));
    if (disc) { const q = [ex + rs * (HW + 7) * Math.cos(ep), ey + rs * (HW + 7) * Math.sin(ep) - 4]; name(s.disc === 'mica' ? 'Mica sheet' : 'Gelatine disc', 100, ...q); }
    if (s.tip === 'off') name('No tip', 100, ex + rs * 10, ey);
    if (r.grows && t > .98 && r.bend !== 'none') {   // which side got more
      const more = r.left > r.right ? -1 : 1, q = off(Lb * .55, more * (HW + 4)), x = more > 0 ? 292 : 128;
      el('text', { x, y: 200, 'text-anchor': more > 0 ? 'start' : 'end', style: 'fill:' + C.aux }, svg, 'More auxin'); el('path', { d: `M${x - more * 5} 195L${q[0].toFixed(1)} ${q[1].toFixed(1)}`, stroke: C.aux, 'stroke-width': 2.5 }, svg);
    }
  }
  const newSvg = (p, label) => el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': label || 'Plant seedling experiment' }, p);
  function run(svg, r, o, done) {
    if (calm) { draw(svg, r, 1, o); done && done(); return () => {}; }
    let t0 = 0, id = 0, over = false; const T = 2600;
    const step = now => { if (over) return; t0 = t0 || now; const x = Math.min(1, (now - t0) / T); draw(svg, r, x * x * (3 - 2 * x), o); if (x < 1) id = requestAnimationFrame(step); else done && done(); };
    id = requestAnimationFrame(step); return () => { over = true; cancelAnimationFrame(id); };
  }
  const share = r => !r.made ? 'No auxin at all.' : !r.passes ? 'Auxin reaching the stem: none.' : r.left === r.right ? 'Auxin: equal on both sides.' : r.setup.tip !== 'on' ? `Auxin: only on the ${r.left ? 'left' : 'right'} side.` : 'Auxin: less on the lit side, more on the shaded side.';
  const setRead = (n, r, k) => { n.hidden = false; n.classList.toggle('is-stop', !r.grows); n.innerHTML = `<b class="v">${VERDICT[r.verdict]}</b> · ${share(r)}${WHY[k] ? `<span class="ar">${WHY[k]}</span>` : ''}`; };

  /* ---------- experiments ---------- */
  function seedling(box) {
    const keys = box.dataset.c.split(','), ask = box.hasAttribute('data-ask'), o = { parts: box.hasAttribute('data-parts') };
    box.className = 'bk' + (box.hasAttribute('data-static') ? '' : ' bk--side');
    const stage = h('<div class="bk-stage"></div>'); box.appendChild(stage); const svg = newSvg(stage, NAMES[keys[0]]);
    if (box.hasAttribute('data-static')) { draw(svg, E.solve(E.CASES[keys[0]]), 1, o); return; }
    let k = keys[0], stop = () => {}; const seen = {};
    const tabs = keys.length > 1 ? box.appendChild(h(`<div class="bk-bar" role="group">${keys.map(x => `<button type="button" class="bk-pill" data-k="${x}">${NAMES[x]}</button>`).join('')}</div>`)) : null;
    const ctl = box.appendChild(h('<div></div>')), read = box.appendChild(h('<div class="bk-read" aria-live="polite" hidden></div>'));
    const play = pick => {
      const r = E.solve(E.CASES[k]), me = k; stop(); read.hidden = true;
      ctl.querySelectorAll('button').forEach(b => { b.disabled = true; });
      stop = run(svg, r, o, () => {
        seen[me] = pick || true; ctl.querySelectorAll('[data-v]').forEach(b => { if (b.dataset.v === right(r)) b.classList.add('is-right'); else if (b.dataset.v === pick) b.classList.add('is-wrong'); });
        setRead(read, r, me); again();
      });
    };
    const right = r => ['left', 'right', 'away'].includes(r.verdict) ? 'other' : r.verdict;
    const again = () => { ctl.innerHTML = '<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-run>' + ComntIcons.line('replay') + ' Run again</button></div>' + (seen[k] !== true && ask ? `<p class="bk-ask">${seen[k] === right(E.solve(E.CASES[k])) ? 'You called it!' : 'Not what you expected? Read why:'}</p>` : ''); };
    const show = x => {
      stop(); k = x; const r = E.solve(E.CASES[k]); if (tabs) tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
      if (seen[k]) { draw(svg, r, 1, o); setRead(read, r, k); again(); return; }
      draw(svg, r, 0, o); read.hidden = true;
      ctl.innerHTML = ask ? `<p class="bk-ask">What will this seedling do?</p><div class="bk-opts">${[['towards', 'Bend towards the light'], ['straight', 'Grow straight up'], ['stops', 'Stop growing'], ['other', r.setup.light === 'dark' ? 'Bend to one side' : 'Bend away from it']].filter(q => !(q[0] === 'towards' && r.setup.light === 'dark')).map(q => `<button type="button" class="bk-pill" data-v="${q[0]}">${q[1]}</button>`).join('')}</div>`
        : '<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-run> ' + ComntIcons.line('play') + ' Run the experiment</button></div>';
    };
    if (tabs) tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.k); });
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v) play(b.dataset.v); else play(seen[k] === true ? null : seen[k]); });
    show(k);
  }

  /* ---------- free lab ---------- */
  const CTL = [['light', 'Light', [['left', 'Left'], ['right', 'Right'], ['all', 'All'], ['dark', 'Dark']]], ['tip', 'Tip', [['on', 'On'], ['off', 'Off'], ['left', ComntIcons.line('half-left') + ' Left'], ['right', 'Right ' + ComntIcons.line('half-right')]]],
    ['cover', 'Cap', [['none', 'None'], ['opaque', 'Opaque'], ['glass', 'Glass']]], ['disc', 'Disc', [['none', 'None'], ['gelatin', 'Gelatine'], ['mica', 'Mica']]]];
  const side = r => ['left', 'right'].includes(r.setup.light);
  const TASKS = [['Side light, but it grows straight up', r => side(r) && r.verdict === 'straight'],
    ['Tip on, but no growth', r => r.setup.tip === 'on' && !r.grows], ['Bend it in the dark', r => r.setup.light === 'dark' && r.bend !== 'none'],
    ['Bend it away from the light', r => r.verdict === 'away']];
  function seedlab(box) {
    box.className = 'bk bk--side'; const stage = box.appendChild(h('<div class="bk-stage"></div>')), svg = newSvg(stage, 'Seedling lab'), s = { light: 'left', tip: 'on', cover: 'none', disc: 'none' }; let stop = () => {};
    const ctl = box.appendChild(h(`<div class="bk-ctl">${CTL.map(c => `<div><span>${c[1]}</span><span class="bk-seg" role="group" aria-label="${c[1]}">${c[2].map(v => `<button type="button" class="bk-pill" data-f="${c[0]}" data-v="${v[0]}">${v[1]}</button>`).join('')}</span></div>`).join('')}</div>`));
    const bar = box.appendChild(h('<div class="bk-bar" style="margin-top:8px"><button type="button" class="bk-pill bk-pill--go"> ' + ComntIcons.line('play') + ' Run the experiment</button></div>')), read = box.appendChild(h('<div class="bk-read" aria-live="polite" hidden></div>'));
    const ul = box.appendChild(h(`<ul class="bk-tasks">${TASKS.map(t => `<li>${t[0]}</li>`).join('')}</ul>`));
    const sync = () => { stop(); if (s.tip === 'off') s.cover = 'none'; read.hidden = true; ctl.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', s[b.dataset.f] === b.dataset.v); b.disabled = b.dataset.f === 'cover' && s.tip === 'off' && b.dataset.v !== 'none'; }); draw(svg, E.solve(s), 0); };
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; s[b.dataset.f] = b.dataset.v; sync(); });
    bar.addEventListener('click', e => { if (!e.target.closest('button')) return; const r = E.solve(s); stop(); read.hidden = true; stop = run(svg, r, {}, () => { setRead(read, r); TASKS.forEach((t, i) => { if (t[1](r)) ul.children[i].classList.add('is-done'); }); }); });
    sync();
  }

  /* ---------- all eight cases ---------- */
  function eight(box) {
    box.className = 'bk'; const g = box.appendChild(h('<div class="bk-grid"></div>'));
    ['side', 'cut', 'opaque', 'glass', 'gelatin', 'mica', 'all', 'onside'].forEach(k => {
      const r = E.solve(E.CASES[k]), f = g.appendChild(h('<figure></figure>')), v = r.verdict, svg = newSvg(f, NAMES[k] + ': ' + VERDICT[v]);
      svg.setAttribute('viewBox', '70 0 280 268'); draw(svg, r, 1, { mini: true });
      f.insertAdjacentHTML('beforeend', `<span>${NAMES[k]}</span><small class="${!r.grows ? 'x' : r.bend === 'none' ? 's' : 'b'}">${!r.grows ? 'Stops' : v === 'towards' ? 'To the light' : v === 'straight' ? 'Straight' : 'Other side'}</small>`);
    });
  }
  const KIND = { seedling, seedlab, eight };
  const mountIn = root => root.querySelectorAll('[data-bk]').forEach(n => { if (n.dataset.on) return; n.dataset.on = 1; (KIND[n.dataset.bk] || (() => {}))(n); });
  window.BioKit = { mountIn, KIND, el, h, C, calm, seedling: draw };
  document.addEventListener('DOMContentLoaded', () => mountIn(document));   // after every kit has registered its widgets
})();
