/* Comnt Bio Kit · thyroid and parathyroid glands. Widgets (needs hormone-kit.js, pituitary-kit.js, thyroid-engine.js, comnt-icons.js):
   data-bk="thyroid"                 parts, front and back view
   data-bk="feedback" data-m="push"  add or remove thyroxine and watch TSH answer
   data-bk="feedback" data-m="fault" little iodine / anterior lobe fails / overactive thyroid
   data-bk="metab"                   thyroxine in an adult: heart, weight, metabolic rate
   data-bk="calcium" data-m="push|fault"  calcitonin and parathormone keep blood calcium normal */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, O, svgOf, path, tube, text, dot, cl, along, play, loop, shell, tabs, SETS } = window.HormoneKit, { gland } = window.PituitaryKit, E = window.ThyroidEngine, I = window.ComntIcons;
  const RED = '#EF8575', THX = '#C2410C', CA = '#22375C', AIR = '#C9E6FF';
  const LOBES = 'M210 176C200 150 186 122 168 126C146 132 142 196 162 222C176 238 194 224 200 206C206 200 214 200 220 206C226 224 244 238 258 222C278 196 274 132 252 126C234 122 220 150 210 176Z';
  const ar = d => d ? `<span style="color:${d > 0 ? '#2C6E12' : '#B3202A'}">${I.line(d > 0 ? 'up' : 'down')}</span>` : '=';
  /* ---------- parts ---------- */
  const PT = {
    lobes: ['Two lobes', 'Follicular gland, slightly red', 'فصّين حوالين القصبة الهوائية، ومتغلفين بغشا من نسيج ضام.'], isthmus: ['Isthmus', 'Connects the two lobes', 'الكوبري اللي بيوصّل الفصين. عشان كده شكلها زي الفراشة.'],
    trachea: ['Trachea', 'In close contact with the gland', 'القصبة الهوائية. الغدة لازقة فيها من قدام.'], larynx: ['Larynx', 'Above the gland', 'الحنجرة. حط إيدك على تفاحة آدم، والغدة تحتها على طول.'],
    para: ['Parathyroid glands', 'Four small separated lobes, two on each side', 'مستخبية في <b>ضهر</b> الدرقية. جيران في المكان بس، وهرمونهم مختلف خالص.']
  };
  KIND.thyroid = box => {
    const svg = svgOf(shell(box), '20 0 400 290', 'The thyroid gland'); let k = 'lobes', back = false, read, bar;
    const g = (n, f) => { const x = el('g', { 'data-k': n, class: 'bk-gl' + (k === n ? ' is-on' : '') }, svg); f(x); };
    const draw = () => { svg.textContent = '';
      g('trachea', x => { path(x, 'M184 130H236V280H184Z', AIR); for (let y = 150; y < 280; y += 20) path(x, back ? `M184 ${y}H198M222 ${y}H236` : `M184 ${y}C198 ${y + 6} 222 ${y + 6} 236 ${y}`); });
      if (!back) g('larynx', x => path(x, 'M172 34C172 26 180 24 184 32L190 44C198 50 206 48 210 58C214 48 222 50 230 44L236 32C240 24 248 26 248 34L246 104C236 126 184 126 174 104Z', '#F6E3A1')); else g('larynx', x => path(x, 'M176 30H244L248 120H172Z', '#F6E3A1'));
      g('lobes', x => path(x, back ? 'M184 138C174 122 150 122 146 158C142 196 152 230 172 230C184 230 186 214 186 200ZM236 138C246 122 270 122 274 158C278 196 268 230 248 230C236 230 234 214 234 200Z' : LOBES, RED));
      if (!back) g('isthmus', x => path(x, 'M203 178C207 182 213 182 217 178L220 206C214 200 206 200 200 206Z', '#D9604F'));
      if (back) g('para', x => [[164, 160], [256, 160], [166, 206], [254, 206]].forEach(p => el('ellipse', Object.assign({ cx: p[0], cy: p[1], rx: 9, ry: 7.5, fill: K.pan }, O), x)));
      const t = (y, n, x, s, a) => { el('path', { d: `M${x[0]} ${y}H${x[1]}`, stroke: K.ink, 'stroke-width': 2 }, svg); text(svg, a === 'end' ? x[1] - 6 : x[1] + 6, y + 5, n, a); };
      t(84, 'Larynx', [248, 290], 0, 'start'); t(262, 'Trachea', [236, 290], 0, 'start'); t(150, back ? 'Thyroid' : 'Lobe', [146, 118], 0, 'end'); if (back) t(206, 'Parathyroid', [258, 296], 0, 'start'); else t(192, 'Isthmus', [216, 296], 0, 'start'); };
    bar = box.appendChild(h('<div class="bk-bar"><button type="button" class="bk-pill" data-v="0">Front view</button><button type="button" class="bk-pill" data-v="1">Back view</button></div>')); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const show = () => { draw(); bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.v === '1') === back)); read.innerHTML = `<b class="v">${PT[k][0]}</b> · ${PT[k][1]}<span class="ar">${PT[k][2]} <span style="opacity:.7">(دوس على أي جزء)</span></span>`; };
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { back = b.dataset.v === '1'; k = back ? 'para' : 'lobes'; show(); } }); svg.addEventListener('click', e => { const x = e.target.closest('[data-k]'); if (x) { k = x.dataset.k; show(); } }); show();
  };
  /* ---------- negative feedback ---------- */
  const FW = {
    n: ['Normal level', 'الكفتين متوازنين. زوّد الثيروكسين أو قلّله، وراقب <bdi>TSH</bdi> هيرد إزاي.'], hi: ['Thyroxine is high, so TSH decreases', 'الفص الأمامي حس بالزيادة فهدّى <bdi>TSH</bdi>. الدرقية مش لاقية اللي ينشّطها، فإفرازها بيقل.'], lo: ['Thyroxine is low, so TSH increases', 'الفص الأمامي زوّد <bdi>TSH</bdi> عشان ينشّط الدرقية، فالثيروكسين بيرجع يعلى.'], ok: ['Back to normal', 'رجع لوحده! دي <bdi>negative feedback</bdi>: النتيجة نفسها هي اللي بتصحّح الوضع.'],
    healthy: ['Healthy', 'اختار مشكلة وشوف المستويين هيستقروا فين.'], iodine: ['The problem is in the thyroid gland', 'من غير يود مفيش ثيروكسين كفاية، فـ<bdi>TSH</bdi> بيعلى ويفضل يزن على الغدة. والغدة <b>بتكبر</b> من كتر التنبيه.'], lobe: ['The problem is in the anterior lobe', 'المدير نفسه نايم: مفيش <bdi>TSH</bdi>، فالدرقية السليمة مالقتش اللي يشغّلها.'], over: ['The problem is in the thyroid gland', 'الدرقية بتفرز من دماغها. الفص الأمامي قفل <bdi>TSH</bdi>، وهي مش سامعة.']
  };
  KIND.feedback = box => {
    const fm = box.dataset.m === 'fault', st = shell(box), svg = svgOf(st, '0 0 420 316', 'Negative feedback between TSH and thyroxine'); let s = E.start(), f = E.FAULT.healthy, key = '', name = 'healthy', moved = false, hist = [], tick = 0, read, setl = 0;
    const stage = el('g', {}, svg); let bar;
    const say = k => { if (k === key) return; key = k; const w = FW[k], pat = fm && k !== 'healthy' ? `<div class="bk-adh"><span>TSH ${ar(E.lvl(s.S))}</span><span>Thyroxine ${ar(E.lvl(s.T))}</span></div>` : ''; read.classList.toggle('is-stop', fm && k !== 'healthy' && k !== 'wait'); read.innerHTML = `<b class="v">${w[0]}</b>${pat}<span class="ar">${w[1]}</span>`; };
    FW.wait = ['Watch the two lines…', 'استنى لما الخطين يستقروا.'];
    const draw = () => { stage.textContent = ''; gland(stage, '4 14', .5, 'anterior'); I.put(stage, 'gland', 344, 84, 92 * s.G);
      const a = path(stage, 'M126 50C176 18 236 18 288 58', 'none', { 'stroke-width': 2, 'stroke-opacity': .35 }), b = path(stage, 'M288 128C236 166 170 164 122 132', 'none', { 'stroke-width': 2, 'stroke-opacity': .35 });
      text(stage, 208, 18, 'TSH', 'middle', 'fill:' + K.sec); text(stage, 208, 184, 'Thyroxine', 'middle', 'fill:' + THX); text(stage, 60, 168, 'Anterior lobe'); text(stage, 352, 168, 'Thyroid');
      const n = Math.round(s.S * 6), m = Math.round(s.T * 6), u = tick / 130; for (let i = 0; i < n; i++) dot(stage, along(a, (u + i / n) % 1), 5, K.sec); for (let i = 0; i < m; i++) dot(stage, along(b, (u + i / m) % 1), 5, THX);
      const Y = v => 302 - Math.min(v, 2.3) * 44; el('rect', { x: 12, y: 194, width: 396, height: 114, rx: 10, fill: '#fff', stroke: K.ink, 'stroke-width': 2.5 }, stage); el('path', { d: `M12 ${Y(1)}H408`, stroke: K.nerve, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, stage); text(stage, 20, Y(1) - 6, 'Normal', 'start', 'fill:#1F7443;font-size:14px');
      [['S', K.sec], ['T', THX]].forEach(q => { if (hist.length > 1) { el('path', { d: 'M' + hist.map((p, i) => `${(16 + i * 388 / 200).toFixed(1)} ${Y(p[q[0]]).toFixed(1)}`).join('L'), fill: 'none', stroke: q[1], 'stroke-width': q[0] === 'S' ? 7 : 3, 'stroke-linejoin': 'round' }, stage); const p = hist[hist.length - 1]; el('circle', { cx: 16 + (hist.length - 1) * 388 / 200, cy: Y(p[q[0]]), r: q[0] === 'S' ? 7 : 4.5, fill: q[1] }, stage); } }); };
    const status = () => { const t = E.lvl(s.T); if (fm) { if (name === 'healthy') say(E.lvl(s.S) || t ? 'wait' : 'healthy'); else say(setl > 210 ? name : 'wait'); } else say(t > 0 ? 'hi' : t < 0 ? 'lo' : moved ? (Math.abs(s.S - 1) < .1 && Math.abs(s.T - 1) < .06 ? 'ok' : key || 'n') : 'n'); };
    const adv = () => { tick++; setl++; s = E.step(s, f, .05); hist.push(s); if (hist.length > 201) hist.shift(); };
    const rest = () => { if (calm) for (let i = 0; i < 240; i++) adv(); draw(); status(); };
    if (fm) { let first = true; const set = tabs(box, [['healthy', 'Healthy'], ['iodine', 'Little iodine'], ['lobe', 'Anterior lobe fails'], ['over', 'Overactive thyroid']], k => { name = k; f = E.FAULT[k]; setl = 0; if (!first) rest(); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); set('healthy'); first = false; }
    else { bar = box.appendChild(h(`<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-d=".9">${I.line('up')} Add thyroxine</button><button type="button" class="bk-pill bk-pill--go" data-d="-.6">${I.line('down')} Remove thyroxine</button></div>`)); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')); bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; s = Object.assign({}, s, { T: Math.max(.25, Math.min(2.2, s.T + +b.dataset.d)) }); moved = true; status(); rest(); }); }
    for (let i = 0; i < 60; i++) hist.push(s); draw(); status(); loop(st, () => { adv(); draw(); status(); }, 1000);
  };
  /* ---------- thyroxine in an adult ---------- */
  const MW = { '-1': ['Severe hyposecretion', 'كل حاجة بطيئة: القلب والحرق. الجلد ناشف، والشعر بيقع، والوزن بيزيد، و<b>مش بيستحمل البرد</b>، وبيتعب بسرعة.'], 0: ['Normal secretion', 'سرعة الموتور مظبوطة.'], 1: ['Hypersecretion', 'الموتور على أقصى سرعة: الأكل بيتحرق أسرع فالوزن <b>بينزل</b>، والقلب سريع، والشخص عصبي. الرقبة وارمة والعينين <b>جاحظين</b>.'] };
  KIND.metab = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 290', 'Thyroxine and the body of an adult'); let lv = 0, read;
    const draw = (t, now) => { svg.textContent = ''; const w = lv < 0 ? 1.18 : lv > 0 ? .86 : 1, X = d => 140 + d * w, skin = '#E9B896';
      path(svg, `M${X(-96)} 286C${X(-94)} 246 ${X(-60)} 236 ${X(-30)} 228H${X(30)}C${X(60)} 236 ${X(94)} 246 ${X(96)} 286Z`, lv < 0 ? '#C9E6FF' : lv > 0 ? '#EF8575' : K.pan);
      path(svg, `M${X(-24)} 176V232C${X(-10)} 246 ${X(10)} 246 ${X(24)} 232V176Z`, skin); if (lv > 0) { path(svg, 'M106 214C106 200 122 196 140 198C158 196 174 200 174 214C174 232 158 236 140 234C122 236 106 232 106 214Z', skin); path(svg, 'M140 206V226', 'none', { 'stroke-opacity': .35 }); };
      path(svg, `M${X(-52)} 104C${X(-54)} 40 ${X(54)} 40 ${X(52)} 104C${X(52)} 160 ${X(24)} 196 140 196C${X(-24)} 196 ${X(-52)} 160 ${X(-52)} 104Z`, skin);
      if (lv < 0) { [-1, 1].forEach(q => path(svg, `M${X(q * 53)} 112C${X(q * 60)} 90 ${X(q * 54)} 72 ${X(q * 42)} 64C${X(q * 44)} 80 ${X(q * 48)} 94 ${X(q * 53)} 112Z`, K.food)); path(svg, 'M112 54C118 44 126 42 132 44M146 44C154 42 162 46 168 54M206 150C212 156 208 164 214 170M216 196C222 202 218 210 224 216', 'none', { stroke: K.food }); } else path(svg, `M${X(-56)} 108C${X(-66)} 30 ${X(-20)} 18 140 20C${X(20)} 18 ${X(66)} 30 ${X(56)} 108C${X(50)} 88 ${X(40)} 76 ${X(24)} 72C${X(0)} 82 ${X(-36)} 80 ${X(-44)} 80C${X(-50)} 88 ${X(-52)} 96 ${X(-56)} 108Z`, K.food);
      const er = lv > 0 ? 14 : 9; [-1, 1].forEach(q => { el('ellipse', Object.assign({ cx: X(q * 22), cy: 118, rx: er, ry: lv < 0 ? 6 : er, fill: '#fff' }, O), svg); el('circle', { cx: X(q * 22), cy: 118, r: 4.5, fill: K.ink }, svg); }); path(svg, lv < 0 ? 'M126 168H154' : lv > 0 ? 'M124 172C132 164 148 164 156 172' : 'M124 164C132 174 148 174 156 164', 'none');
      const per = { '-1': 1500, 0: 900, 1: 420 }[lv], ph = calm ? 0 : (now % per) / per, z = 78 * (1 + .16 * Math.exp(-ph * 7)); I.put(svg, 'heart', 324, 74, z); text(svg, 324, 134, 'Heartbeats');
      const lev = [.25, .55, .95][lv + 1]; el('rect', Object.assign({ x: 262, y: 176, width: 124, height: 26, rx: 13, fill: '#fff' }, O), svg); el('rect', { x: 266, y: 180, width: 116 * lev, height: 18, rx: 9, fill: [K.juice, K.nerve, K.blood][lv + 1] }, svg); text(svg, 324, 224, 'Metabolic rate'); };
    const set = tabs(box, [['-1', 'Severely low'], ['0', 'Normal'], ['1', 'High']], x => { lv = +x; if (read) say(); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const say = () => { const r = E.body(lv); draw(0, 0); read.classList.toggle('is-stop', !!lv); read.innerHTML = `<b class="v">${r.name || 'Healthy adult'}</b> · ${MW[lv][0]}<div class="bk-adh"><span>Metabolic rate ${ar(r.rate)}</span><span>Heartbeats ${ar(r.beats)}</span><span>Body weight ${ar(r.weight)}</span></div><span class="ar">${MW[lv][1]}</span>`; };
    set('0'); say(); loop(st, t => draw(t, performance.now()), 1000);
  };
  /* ---------- calcium ---------- */
  const CW = { start: ['Normal calcium level', 'غيّر الكالسيوم في الدم، وشوف مين فيهم هيتحرك.'], up: ['Calcitonin, from the thyroid gland', 'الكالسيوم زاد ← <bdi>calcitonin</bdi> بيرسّب الزيادة في <b>العظم</b> ← المستوى رجع طبيعي.'], down: ['Parathormone, from the parathyroid glands', 'الكالسيوم قل ← <bdi>parathormone</bdi> بيسحب كالسيوم من <b>العظم</b> للدم ← المستوى رجع طبيعي.'],
    startf: ['Healthy parathyroid glands', 'المرة دي المشكلة في الغدد نفسها. اختار.'], hyper: ['Hyperparathyroidism', 'السحب من العظم ما بيقفش: الكالسيوم في الدم <b>عالي</b>، والعظم بقى <b>هش</b> وبيتني ويتكسر بسهولة (<bdi>bone resorption</bdi>).'], hypo: ['Hypoparathyroidism', 'مفيش اللي يرجّع الكالسيوم للدم، فمستواه <b>قل</b>: الأعصاب بتتهيّج، والشخص بيتنرفز من أقل حاجة، و<b>تشنجات</b> مؤلمة في العضلات.'], wait: ['Watch the calcium…', 'بص على النقط بين الدم والعظم.'] };
  KIND.calcium = box => {
    const fm = box.dataset.m === 'fault', svg = svgOf(shell(box), '0 0 420 290', 'Regulation of calcium in blood'); let stop = () => {};
    const bar = box.appendChild(h('<div class="bk-bar">' + (fm ? [['hyper', 'Too much parathormone'], ['hypo', 'Too little parathormone']] : [['up', I.line('up') + ' Calcium rises'], ['down', I.line('down') + ' Calcium falls']]).map(q => `<button type="button" class="bk-pill bk-pill--go" data-e="${q[0]}">${q[1]}</button>`).join('') + '</div>')), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const slot = i => ({ x: 152 + i % 8 * 30 + (i / 8 | 0) * 14, y: 112 + (i / 8 | 0) * 18 }), bone = i => ({ x: 228 + i % 5 * 24, y: 232 + (i / 5 | 0) * 14 }), n = l => 10 + 6 * l;
    function scene(ev, t) { svg.textContent = ''; const r = ev && E.calcium(ev), a0 = r ? n(r.from) : 10, a1 = r ? n(r.to) : 10, act = r && r.hormone && t > .15;
      tube(svg, 'M150 122H384', 58, '#F2A09A'); text(svg, 400, 80, 'Blood', 'end', 'fill:' + K.blood);
      path(svg, 'M204 216C188 200 168 214 176 230C160 240 172 264 192 258H346C366 264 378 240 362 230C370 214 350 200 334 216Z', K.cream); text(svg, 270, 286, 'Bone'); if (r && r.bone && t > .75) path(svg, 'M262 216L270 230L260 240L268 258', 'none', { 'stroke-width': 4 });
      el('g', { transform: 'translate(-64 24)scale(.62)' }, svg); const g = svg.lastChild; path(g, LOBES, act && r.gland === 'thyroid' ? K.pan : RED); [[166, 160], [254, 160], [168, 204], [252, 204]].forEach(p => el('ellipse', Object.assign({ cx: p[0], cy: p[1], rx: 11, ry: 9, fill: r && r.fault === 'Hypoparathyroidism' ? '#fff' : act && r.gland === 'parathyroid' ? '#7BB526' : '#CFE7A6' }, O), g));
      text(svg, 66, 190, 'Thyroid and'); text(svg, 66, 208, 'parathyroid');
      if (act) { const u = cl((t - .15) / .3); for (let i = 0; i < 6; i++) { const v = cl(u * 1.5 - i * .1); if (v > 0) dot(svg, { x: 104 + v * (100 + i * 32), y: 122 + 74 * Math.max(0, v - .5) * 2 * .55 }, 5, r.gland === 'thyroid' ? K.sec : K.nerve); } text(svg, 14, 60, r.hormone, 'start', 'fill:' + (r.gland === 'thyroid' ? K.sec : '#1F7443')); }
      const hi = Math.max(a0, a1), lo = Math.min(a0, a1); for (let i = 0; i < hi; i++) { let p = slot(i); if (i >= lo && r) { const v = cl((t - .45 - (i - lo) * .05) / .22), q = r.move ? bone(i - lo + 2) : { x: 430, y: p.y }, w = a1 > a0 ? 1 - v : v; if (!r.move && v >= 1) continue; p = { x: p.x + (q.x - p.x) * w, y: p.y + (q.y - p.y) * w }; } dot(svg, p, 6, CA); }
      for (let i = 0; i < 10; i++) if (!(r && r.move && i >= 2 && i < 2 + hi - lo)) dot(svg, bone(i), 6, CA);
      const now = a0 + (a1 - a0) * cl((t - .5) / .4), yy = 40 - (now - 10) * 4.2; el('rect', Object.assign({ x: 14, y: 226, width: 118, height: 20, rx: 10, fill: '#fff' }, O), svg); el('path', { d: 'M73 220V252', stroke: K.nerve, 'stroke-width': 3 }, svg); el('circle', { cx: 73 + (now - 10) * 7, cy: 236, r: 8, fill: Math.abs(now - 10) < .6 ? K.nerve : K.blood, stroke: K.ink, 'stroke-width': 2.5 }, svg); text(svg, 73, 272, 'Blood calcium'); }
    const say = (k, bad) => { read.classList.toggle('is-stop', !!bad); read.innerHTML = `<b class="v">${CW[k][0]}</b><span class="ar">${CW[k][1]}</span>`; };
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const ev = b.dataset.e; stop(); bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); say('wait'); stop = play(t => scene(ev, t), 4600, () => say(ev, fm)); }); scene(null, 0); say(fm ? 'startf' : 'start');
  };
  const W2 = { hypo: 'ثيروكسين <b>قليل</b>: كل حاجة بتبطّأ.', hyper: 'ثيروكسين <b>كتير</b>: كل حاجة بتسرّع.' };
  SETS.symptoms = { ask: 'Hypothyroidism or hyperthyroidism?', bins: [['hypo', 'Hypo'], ['hyper', 'Hyper']], why: W2, items: () => [['Weight gain', 'hypo'], ['Cold intolerance', 'hypo'], ['Skin dryness and hair falling', 'hypo'], ['Slow heartbeats', 'hypo'], ['Weight loss', 'hyper'], ['Protrusion of the eye balls', 'hyper'], ['Nervous irritability', 'hyper'], ['Fast heartbeats', 'hyper']] };
  SETS.calcium = { ask: 'Calcitonin or parathormone?', bins: [['ct', 'Calcitonin'], ['pt', 'Parathormone']], why: { ct: 'من <b>الدرقية</b>، بيشتغل لما الكالسيوم في الدم يزيد، وبيمنع سحبه من العظم.', pt: 'من <b>جارات الدرقية</b>، بيشتغل لما الكالسيوم في الدم يقل، وبيسحبه من العظم.' }, items: () => [['Decreases blood calcium', 'ct'], ['Secreted from the thyroid', 'ct'], ['Calcium is deposited in bones', 'ct'], ['Increases blood calcium', 'pt'], ['Withdraws calcium from bones', 'pt'], ['Its excess makes bones fragile', 'pt']] };
})();
