/* Comnt Bio Kit · adrenal glands. Widgets (needs hormone-kit.js, pituitary-kit.js, adrenal-engine.js, comnt-icons.js):
   data-bk="adrenal"    section of the gland: cortex, medulla, kidney
   data-bk="order"      ACTH through the blood / nerve impulse: which region answers?
   data-bk="emergency"  the dog appears: brain → nerve → medulla → heart and liver → muscles
   data-bk="aldo"       kidney tubule: sodium goes back, potassium leaves */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, O, svgOf, path, tube, text, dot, cl, along, play, loop, shell, tabs, SETS } = window.HormoneKit, { gland } = window.PituitaryKit, E = window.AdrenalEngine, I = window.ComntIcons;
  const NA = '#7B3FA0', KP = '#D97706', GLU = '#EFD349', ON = '#7BB526';
  const ar = d => d ? `<span style="color:${d > 0 ? '#2C6E12' : '#B3202A'}">${I.line(d > 0 ? 'up' : 'down')}</span>` : '=';
  const OUT = 'M210 60C246 64 328 176 340 238C300 226 250 204 210 204C170 204 120 226 80 238C92 176 174 64 210 60Z', INN = 'M210 106C232 114 276 172 286 200C256 190 232 178 210 178C188 178 164 190 134 200C144 172 188 114 210 106Z';
  function section(svg, on, tx) { const g = el('g', tx ? { transform: tx } : {}, svg); [['cortex', OUT, K.pan], ['medulla', INN, '#EF8575']].forEach(q => path(g, q[1], on === q[0] ? ON : q[2], { 'data-k': q[0], class: 'bk-gl' })); return g; }
  /* ---------- the section ---------- */
  const PT = { cortex: ['Cortex', 'The outer part · secretes <b>steroids</b>', 'القشرة. 3 مجموعات هرمونات، وكلها <b>استيرويدات</b>.'], medulla: ['Medulla', 'The inner part · secretes the <b>emergency hormones</b>', 'النخاع. <bdi>Adrenaline</bdi> و<bdi>noradrenaline</bdi>، بتوع ساعة الخطر.'], kidney: ['Kidney', 'Each adrenal gland is located above one kidney', 'الكلية تحتها على طول. جيران في المكان بس، والغدة مش جزء منها.'] };
  KIND.adrenal = box => {
    const svg = svgOf(shell(box), '40 40 360 270', 'Section of the adrenal gland'); let k = 'cortex', read;
    const draw = () => { svg.textContent = ''; path(svg, 'M96 320C92 268 140 226 210 226S328 268 324 320Z', '#D9604F', { 'data-k': 'kidney', class: 'bk-gl' + (k === 'kidney' ? ' is-on' : '') }); const g = section(svg); g.querySelector(`[data-k=${k}]`) && el('path', { d: k === 'cortex' ? OUT : INN, fill: 'none', stroke: '#7B3FA0', 'stroke-width': 5, 'pointer-events': 'none' }, svg);
      text(svg, 210, 90, 'Cortex').setAttribute('pointer-events', 'none'); text(svg, 210, 158, 'Medulla').setAttribute('pointer-events', 'none'); text(svg, 210, 282, 'Kidney').setAttribute('pointer-events', 'none'); };
    const set = tabs(box, [['cortex', 'Cortex'], ['medulla', 'Medulla'], ['kidney', 'Kidney']], x => { k = x; draw(); if (read) say(); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const say = () => { read.innerHTML = `<b class="v">${PT[k][0]}</b> · ${PT[k][1]}<span class="ar">${PT[k][2]}</span>`; };
    svg.addEventListener('click', e => { const g = e.target.closest('[data-k]'); if (g) set(g.dataset.k); }); set('cortex'); say();
  };
  /* ---------- who gives the order ---------- */
  const OW = { start: ['Two bosses', 'نفس الغدة، بس كل جزء بياخد أوامره من حد مختلف. ابعت كل أمر وشوف مين هيرد.'], acth: ['The cortex answers ACTH', 'أمر <b>هرموني</b> ماشي في الدم من الفص الأمامي للنخامية. القشرة ردّت بالاستيرويدات، والنخاع ولا كأنه سمع.'], nerve: ['The medulla answers the nerve impulse', 'أمر <b>عصبي</b> سريع من <bdi>sympathetic nervous system</bdi>. النخاع رد فورًا بـ<bdi>adrenaline</bdi> و<bdi>noradrenaline</bdi>.'], wait: ['Order on its way…', 'بص مين فيهم هيرد.'] };
  KIND.order = box => {
    const svg = svgOf(shell(box), '0 0 420 300', 'Who stimulates the adrenal gland'); let stop = () => {};
    const bar = box.appendChild(h('<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-o="acth">Send ACTH</button><button type="button" class="bk-pill bk-pill--go" data-o="nerve">Send a nerve impulse</button></div>')), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const scene = (o, t) => { svg.textContent = ''; const hit = t > .55 && E.order(o);
      const ves = tube(svg, 'M64 128C64 210 110 236 132 226', 16, '#F2A09A'), nv = el('path', { d: 'M352 96C356 140 296 170 216 184', fill: 'none', stroke: K.nerve, 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      gland(svg, '10 6', .46, o === 'acth' ? 'anterior' : ''); I.put(svg, 'brain', 352, 58, 84); text(svg, 118, 84, 'Anterior', 'start'); text(svg, 118, 102, 'lobe', 'start'); text(svg, 304, 62, 'Brain', 'end');
      section(svg, hit, 'translate(42 70) scale(.8)'); if (o === 'nerve') el('path', { d: 'M352 96C356 140 296 170 216 184', fill: 'none', stroke: K.nerve, 'stroke-width': 5, 'stroke-linecap': 'round' }, svg); text(svg, 210, 147, 'Cortex'); text(svg, 210, 204, 'Medulla');
      if (o === 'acth') { for (let i = 0; i < 7; i++) { const u = cl(t / .5 - i * .05); if (u > 0) dot(svg, along(ves, u), 5, K.sec); } text(svg, 30, 206, 'ACTH', 'middle', 'fill:' + K.sec); }
      if (o === 'nerve') { const u = cl(t / .4), p = along(nv, u); if (t < .5) el('circle', Object.assign({ cx: p.x, cy: p.y, r: 9, fill: GLU }, O), svg); text(svg, 348, 176, 'Impulse', 'start', 'fill:#1F7443'); }
      if (hit) { const n = hit === 'cortex' ? 'Steroids' : 'Adrenaline and noradrenaline'; for (let i = 0; i < 10; i++) { const u = cl((t - .55) / .4); dot(svg, { x: 210 + (i - 4.5) * (10 + 18 * u), y: 236 + u * 26 + Math.abs(i - 4.5) * 2 }, 5, hit === 'cortex' ? KP : K.blood); } text(svg, 210, 294, n); } };
    const say = k => { read.innerHTML = `<b class="v">${OW[k][0]}</b><span class="ar">${OW[k][1]}</span>`; };
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const o = b.dataset.o; bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); stop(); say('wait'); stop = play(t => scene(o, t), o === 'acth' ? 3400 : 1900, () => say(o)); }); scene(null, 0); say('start');
  };
  /* ---------- emergency ---------- */
  const EW = { rest: ['Resting', 'يوم عادي في الشارع. النبض هادي، والجليكوجين مخزّن في الكبد.'], brain: ['1. The brain realizes the danger', 'شفت الكلب، والمخ فهم إن فيه خطر.'], nerve: ['2. The sympathetic nervous system', 'إشارة عصبية سريعة نازلة على <b>نخاع</b> الغدة الكظرية.'], hormone: ['3. Adrenaline and noradrenaline', 'النخاع أفرز في الدم. القلب بيسرّع، والكبد بيكسّر <b>الجليكوجين</b> لجلوكوز.'], muscle: ['4. Energy for the muscles', 'الجلوكوز والأكسجين وصلوا العضلات. اجري!'], done: ['Ready to fight or escape', 'كل ده حصل في ثواني، ومن غير ما تاكل لقمة. الطاقة طلعت من <b>المخزن</b>.'] };
  KIND.emergency = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 300', 'Emergency response'); let t0 = 0, on = false, key = '';
    const bar = box.appendChild(h('<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-g></button></div>')), read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>')), btn = bar.firstChild, T = 11000;
    const say = k => { if (k === key) return; key = k; const f = E.effects(on && (k === 'done' || k === 'muscle')); btn.textContent = on ? 'The danger is over' : 'A dog appears!'; read.classList.toggle('is-stop', on); read.innerHTML = `<b class="v">${EW[k][0]}</b><div class="bk-adh"><span>Heart speed ${ar(k === 'hormone' ? 1 : f.heart)}</span><span>Blood pressure ${ar(k === 'hormone' ? 1 : f.pressure)}</span><span>Blood glucose ${ar(f.glucose)}</span><span>Oxygen use ${ar(f.oxygen)}</span></div><span class="ar">${EW[k][1]}</span>`; };
    const draw = now => { svg.textContent = ''; const t = on ? (calm ? 1 : cl((now - t0) / T)) : 0, s = on ? E.stage(t) : 'rest', i = ['rest', 'brain', 'nerve', 'hormone', 'muscle', 'done'].indexOf(s), w = now / 1000;
      const nv = el('path', { d: 'M64 104V178', fill: 'none', stroke: K.nerve, 'stroke-width': 6, 'stroke-linecap': 'round' }, svg), v1 = tube(svg, 'M104 214C150 206 150 130 172 104', 15, '#F2A09A'), v2 = tube(svg, 'M104 224H162', 15, '#F2A09A'), v3 = tube(svg, 'M262 214C300 208 310 196 322 176', 15, '#F2A09A'), v4 = tube(svg, 'M254 76C290 80 306 94 318 108', 15, '#F2A09A');
      I.put(svg, 'brain', 64, 58, 88); I.put(svg, 'adrenal', 64, 222, 88); if (on) { const b = i === 1 ? 1 + .1 * Math.sin(w * 14) : 1; I.put(svg, 'dog', 144, 44, 58 * b); }
      const per = i >= 3 ? .42 : 1, ph = calm ? .3 : (w % per) / per; I.put(svg, 'heart', 214, 84, 74 * (1 + (i >= 3 ? .2 : .1) * Math.exp(-ph * 7))); I.put(svg, 'liver', 212, 214, 92); const shake = i >= 4 && !calm ? 2.5 * Math.sin(w * 22) : 0; I.put(svg, 'muscle', 356 + shake, 142, 96);
      text(svg, 64, 290, 'Adrenal medulla'); text(svg, 212, 134, 'Heart'); text(svg, 212, 290, 'Liver'); text(svg, 356, 206, 'Muscles'); text(svg, 76, 146, 'Nerve', 'start', 'fill:#1F7443');
      if (i === 2) { for (let j = 0; j < 3; j++) { const p = along(nv, (w * 1.6 + j / 3) % 1); el('circle', Object.assign({ cx: p.x, cy: p.y, r: 7, fill: GLU }, O, { 'stroke-width': 2 }), svg); } }
      if (i >= 3) for (let j = 0; j < 5; j++) { const u = (w * .45 + j / 5) % 1; dot(svg, along(v1, u), 4.8, K.sec); dot(svg, along(v2, u), 4.8, K.sec); }
      const gl = i >= 4 ? 3 : i === 3 ? 7 : 12; for (let j = 0; j < gl; j++) el('circle', { cx: 184 + j % 6 * 9, cy: 202 + (j / 6 | 0) * 9, r: 4.4, fill: GLU, stroke: K.ink, 'stroke-width': 1.5 }, svg);
      if (i >= 3) for (let j = 0; j < 6; j++) { const u = (w * .5 + j / 6) % 1, p = along(v3, u); el('circle', { cx: p.x, cy: p.y, r: 4.8, fill: GLU, stroke: K.ink, 'stroke-width': 1.5 }, svg); }
      if (i >= 3) for (let j = 0; j < 4; j++) dot(svg, along(v4, (w * .9 + j / 4) % 1), 4.8, K.blood); else for (let j = 0; j < 2; j++) dot(svg, along(v4, (w * .3 + j / 2) % 1), 4.8, K.blood);
      if (i >= 3) text(svg, 300, 236, 'Glucose', 'start'); say(s); };
    btn.addEventListener('click', () => { on = !on; t0 = performance.now(); key = ''; draw(performance.now()); }); draw(performance.now()); loop(st, () => draw(performance.now()), 1000);
  };
  /* ---------- aldosterone ---------- */
  const AW = { '-1': 'الصوديوم ما رجعش للدم، فنزل في البول. والبوتاسيوم فضل محبوس في الدم.', 0: 'المعادن متوازنة.', 1: 'الصوديوم <b>رجع للدم</b>، والبوتاسيوم الزيادة <b>خرج في البول</b>.' };
  KIND.aldo = box => {
    const st = shell(box), svg = svgOf(st, '0 0 420 290', 'Kidney tubule and aldosterone'); let lv = 0, asked = {}, read; const TB = 'M20 146H318C340 146 344 156 344 184';
    const ion = (x, y, k) => { el('circle', { cx: x, cy: y, r: 9.5, fill: k ? KP : NA, stroke: '#fff', 'stroke-width': 1.5 }, svg); el('text', { x, y: y + 3.6, 'text-anchor': 'middle', style: 'fill:#fff;font-size:10.5px;font-weight:800' }, svg, k ? 'K' : 'Na'); };
    const draw = t => { svg.textContent = ''; const r = E.aldo(lv); tube(svg, 'M20 44H400', 44, '#F2A09A'); text(svg, 24, 84, 'Blood', 'start', 'fill:' + K.blood); el('path', { d: TB, fill: 'none', stroke: K.ink, 'stroke-width': 56 }, svg); el('path', { d: TB, fill: 'none', stroke: '#FFF7D6', 'stroke-width': 50 }, svg); text(svg, 24, 194, 'Kidney tubule', 'start');
      el('rect', { x: 294, y: 212, width: 102, height: 68, fill: '#EFD349' }, svg); path(svg, 'M292 200V282H398V200', 'none', { 'stroke-width': 4 }); text(svg, 284, 262, 'Urine', 'end');
      const nu = Math.min(8, r.naUrine), ku = r.kUrine; for (let i = 0; i < nu + ku; i++) ion(306 + i % 5 * 19.5, 262 - (i / 5 | 0) * 24, i >= nu);
      for (let i = 0; i < 8; i++) { const u = (t + i / 8) % 1, x = 30 + u * 290, back = [0, 3, 6, 1, 4, 7, 2, 5].indexOf(i) < r.naBack, up = back ? cl((u - .3) / .22) : 0; ion(x, 138 - 94 * up, 0); }
      for (let i = 0; i < 8; i++) { const u = (t + .06 + i / 8) % 1, x = 30 + u * 290, out = [0, 3, 6, 1, 4, 7, 2, 5].indexOf(i) < r.kUrine, dn = out ? cl((u - .4) / .22) : 0; ion(x, 44 + 114 * dn, 1); }
      [['Na', NA, 24], ['K', KP, 118]].forEach((q, i) => { ion(q[2] + 8, 232, i); text(svg, q[2] + 22, 238, i ? 'Potassium' : 'Sodium', 'start'); }); };
    const set = tabs(box, [['-1', 'Low'], ['0', 'Normal'], ['1', 'High aldosterone']], x => { lv = +x; draw(.6); if (read) say(); }); read = box.appendChild(h('<div class="bk-read" aria-live="polite"></div>'));
    const say = () => { if (lv && !asked[lv]) { read.classList.remove('is-stop'); read.innerHTML = `<b>Aldosterone ${lv > 0 ? 'increases' : 'decreases'}. Sodium in the <u>urine</u> will:</b><div class="bk-opts" style="margin-top:6px"><button type="button" class="bk-pill" data-g="1">Increase</button><button type="button" class="bk-pill" data-g="-1">Decrease</button></div>`; return; }
      const r = E.aldo(lv), hit = asked[lv] ? (+asked[lv] === r.urine.na ? 'You called it!' : 'Look again:') : 'Balanced'; read.innerHTML = `<b class="v">${hit}</b><table class="bk-na"><tr><th></th><th>Na</th><th>K</th></tr><tr><th>In blood</th><td>${ar(r.blood.na)}</td><td>${ar(r.blood.k)}</td></tr><tr><th>In urine</th><td>${ar(r.urine.na)}</td><td>${ar(r.urine.k)}</td></tr></table><span class="ar">${AW[lv]}</span>`; };
    read.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { asked[lv] = b.dataset.g; say(); } }); set('0'); say(); loop(st, draw, 8000);
  };
  SETS.region = { ask: 'Cortex or medulla?', bins: [['cortex', 'Cortex'], ['medulla', 'Medulla']], why: { cortex: 'من <b>القشرة</b>. استيرويد، وبأمر من <bdi>ACTH</bdi>.', medulla: 'من <b>النخاع</b>. هرمون طوارئ، وبأمر عصبي.' }, items: () => E.HORMONES.map(x => [x[0], x[1]]) };
  SETS.group = { ask: 'Which group does this job?', bins: [['g', 'Glucocorticoids'], ['m', 'Mineralocorticoids'], ['s', 'Sex hormones'], ['e', 'Emergency hormones']], why: { g: '<bdi>Gluco</bdi> يعني سكر: أيض الكربوهيدرات.', m: '<bdi>Mineral</bdi> يعني معادن: صوديوم وبوتاسيوم.', s: 'القشرة بتفرز كميات من هرمونات الجنسين.', e: 'أدرينالين ونورأدرينالين: خوف وقتال وهروب.' }, items: () => [['Regulate carbohydrate metabolism', 'g'], ['Reabsorb sodium in the kidney', 'm'], ['Excrete the excess potassium', 'm'], ['Their imbalance causes masculinization', 's'], ['Break down liver glycogen', 'e'], ['Speed up the heart in danger', 'e']] };
})();
