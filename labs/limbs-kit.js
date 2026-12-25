/* Comnt Bio Kit · the appendicular skeleton. Widgets (needs axial-kit.js, bone-art.js, bone-art-limbs.js):
   data-bk="shoulder"  clavicle, scapula, glenoid cavity, humerus
   data-bk="limb" data-m="arm|leg"  the 30 bones of one limb
   data-bk="twist"     turn the palm: the radius crosses the ulna
   data-bk="pelvis"    ilium, ischium, pubis, symphysis, acetabulum
   data-bk="sexes"     male and female pelvic cavity
   data-bk="shank"     tibia and fibula from the front and the back
   data-bk="handfoot"  8 / 5 / 14 against 7 / 5 / 14
   data-bk="hunt"      tap the bone on the skeleton */
(function () {
  'use strict';
  const { KIND, el, h } = window.BioKit, { K, svgOf, text, shell, tabs, SETS } = window.HormoneKit, { lead } = window.SupportKit, B = window.BoneArt, I = window.ComntIcons;
  const readBox = () => h('<div class="bk-read" aria-live="polite"></div>');
  const say = (r, t, sub, ar) => { r.innerHTML = `<b class="v">${t}</b>${sub ? ' · ' + sub : ''}<span class="ar">${ar}</span>`; };
  const at = (n, k, x, y, s) => { const c = B.c(n, k); return [x + c[0] * s, y + c[1] * s]; };

  /* ---------- shoulder ---------- */
  const SH = { clavicle: ['Clavicle', 'yellow', 'الترقوة: رفيعة و<b>بطنية</b>. من قدام متصلة بالقص، ومن الجنب بلوح الكتف.'], scapula: ['Scapula', 'blue', 'لوح الكتف: مثلث و<b>ظهري</b>. طرفه الداخلي عريض، والخارجي مدبب وفيه نتوء بتتصل بيه الترقوة.'], glenoid: ['Glenoid cavity', '', 'تجويف في الطرف <b>الخارجي</b> للوح الكتف. راس العضد بتركب فيه، وده <b>مفصل الكتف</b>.'], humerus: ['Humerus', 'coral', 'العضد: بيبدأ بـ<b>راس</b> مدورة داخلة في <bdi>glenoid cavity</bdi>.'] };
  KIND.shoulder = box => {
    const svg = svgOf(shell(box), '0 0 420 336', 'The right shoulder'), r = readBox(); let side = 'shf', k = 'clavicle';
    const draw = () => { svg.textContent = ''; if (k === 'glenoid') { const s = .355, x = 90, y = 8; B.draw(svg, 'shl', { x, y, s }); el('ellipse', { cx: x + 238 * s, cy: y + 232 * s, rx: 27, ry: 41, fill: '#7B3FA0', 'fill-opacity': .32, stroke: '#7B3FA0', 'stroke-width': 4 }, svg); lead(svg, x + 270 * s, y + 250 * s, 292, 150, 'Glenoid|cavity'); text(svg, 408, 322, 'Scapula, seen from the side', 'end', 'font-weight:600;opacity:.75'); return; }
      const s = .355, x = side === 'shf' ? 8 : 90, y = 10; B.draw(svg, side, { x, y, s, col: q => q === k ? SH[q][1] : 'bone' }); const f = side === 'shf'; text(svg, f ? 404 : 14, 322, f ? 'From the front' : 'From the back', f ? 'end' : 'start', 'font-weight:600;opacity:.75'); if (f) lead(svg, x + 855 * s, y + 100 * s, 336, 96, 'To the|sternum'); };
    const set = tabs(box, Object.keys(SH).map(q => [q, SH[q][0]]), q => { k = q; if (q === 'scapula') side = 'shb'; else if (q !== 'glenoid') side = 'shf'; draw(); say(r, SH[q][0], '', SH[q][2]); }); box.appendChild(r);
    svg.addEventListener('click', e => { const g = e.target.closest('[data-b]'); if (g && k !== 'glenoid') set(g.dataset.b); }); set('clavicle');
  };

  /* ---------- one limb = 30 bones ---------- */
  const LM = {
    arm: { sc: 'arm', x: 8, rows: [['humerus', 'Humerus', 1, 'coral', 'العضد. راسه في الكتف، وطرفه التحتاني في الكوع.'], ['ulna', 'Ulna', 1, 'yellow', 'الزند. ناحية <b>الصباع الصغير</b>، وفوق فيه تجويف بيركب فيه نتوء العضد. وده الثابت.'], ['radius', 'Radius', 1, 'purple', 'الكعبرة. <b>أصغر</b> من الزند وناحية <b>الإبهام</b>، وهي اللي بتلف.'], ['carpals', 'Wrist (carpals)', 8, 'blue', '8 عظمات في <b>صفين</b>. متصلين بالكعبرة بس، مش بالزند.'], ['metacarpals', 'Palm (metacarpals)', 5, 'green', '5 عظمات رفيعة طويلة، واحدة لكل صباع.'], ['phalanges', 'Phalanges', 14, 'orange', 'كل صباع 3، إلا <b>الإبهام 2</b>: 4 × 3 + 2 = 14.']] },
    leg: { sc: 'leg', x: 60, rows: [['femur', 'Femur', 1, 'coral', 'الفخذ. راسه في <bdi>acetabulum</bdi>، وتحت فيه <b>نتوءين كبار</b> عند الركبة.'], ['patella', 'Patella', 1, 'purple', 'الرضفة: عظمة صغيرة مدورة <b>قدام</b> الركبة.'], ['tibia', 'Tibia', 1, 'yellow', 'القصبة: العظمة <b>الداخلية</b> في الساق، وهي اللي في مفصل الركبة.'], ['fibula', 'Fibula', 1, 'blue', 'الشظية: <b>الخارجية</b> الرفيعة. أقل عظمة بتأثر في حركة الساق.'], ['tarsals', 'Ankle (tarsals)', 7, 'green', '7 عظمات غير منتظمة. أكبرهم من ورا وبيعمل <b>الكعب</b>.'], ['metatarsals', 'Instep (metatarsals)', 5, 'orange', '5 عظمات رفيعة طويلة.'], ['toes', 'Phalanges', 14, 'coral', 'كل صباع 3، إلا <b>الصباع الكبير 2</b>.']] }
  };
  KIND.limb = box => {
    const L = LM[box.dataset.m], svg = svgOf(shell(box), '0 0 420 372', L.sc === 'arm' ? 'The right upper limb' : 'The right lower limb'), s = 360 / B.h(L.sc), r = readBox(), step = L.rows.length > 6 ? 36 : 40; let set;
    const draw = k => { svg.textContent = ''; B.draw(svg, L.sc, { x: L.x, y: 6, s, line: 1.3, col: q => q === k ? L.rows.find(w => w[0] === k)[3] : 'bone', dim: q => q !== k && !L.rows.some(w => w[0] === q) });
      L.rows.forEach((w, i) => { const y = 34 + i * step, on = w[0] === k, g = el('g', { 'data-r': w[0], style: 'cursor:pointer' }, svg); el('rect', { x: 184, y: y - 20, width: 228, height: 30, rx: 9, fill: on ? B.PAL[w[3]][0] : '#fff', stroke: K.ink, 'stroke-width': on ? 3 : 2 }, g); text(g, 196, y + 1, w[1], 'start', 'font-weight:' + (on ? 800 : 600)); text(g, 402, y + 1, w[2], 'end'); });
      const y = 34 + L.rows.length * step; el('rect', { x: 184, y: y - 20, width: 228, height: 30, rx: 9, fill: '#EFD349', stroke: K.ink, 'stroke-width': 2 }, svg); text(svg, 196, y + 1, 'One limb', 'start'); text(svg, 402, y + 1, L.rows.reduce((a, w) => a + w[2], 0), 'end'); };
    set = tabs(box, L.rows.map(w => [w[0], w[1].split(' (')[0]]), k => { draw(k); const w = L.rows.find(q => q[0] === k); say(r, w[1], w[2] + (w[2] > 1 ? ' bones' : ' bone'), w[4]); }); box.appendChild(r);
    svg.addEventListener('click', e => { const g = e.target.closest('[data-r],[data-b]'), k = g && (g.dataset.r || g.dataset.b); if (k && L.rows.some(w => w[0] === k)) set(k); }); set(L.rows[0][0]);
  };

  /* ---------- turn the palm ---------- */
  const TW = [0, 30, 60, 90, 120, 150, 175];
  KIND.twist = box => {
    const svg = svgOf(shell(box), '0 0 420 360', 'The forearm turning'), ctl = box.appendChild(h('<div class="bk-bar" style="flex-wrap:nowrap"><b>0°</b><input type="range" min="0" max="180" step="30" value="0" aria-label="Turn the palm" style="flex:1"><b>180°</b></div>')), rg = ctl.querySelector('input'), r = box.appendChild(readBox()); let got = '';
    const draw = () => { const a = +rg.value, n = 'tw' + TW[a / 30], s = .392, x = 70, y = 6; svg.textContent = ''; B.draw(svg, n, { x, y, s, line: 1.7, col: q => q === 'radius' ? 'purple' : q === 'ulna' ? 'yellow' : 'bone' });
      const R = at('tw0', 'radius', x, y, s); text(svg, x - 6 + 336 * s * .1, y + 250 * s, 'Radius', 'end', 'fill:#7B3FA0'); text(svg, x + 300 * s, y + 250 * s, 'Ulna', 'start', 'fill:#8A6A00'); void R; text(svg, 322, 60, a + '°', 'middle', 'font-size:34px'); text(svg, 322, 92, a < 60 ? 'Palm to the front' : a > 120 ? 'Palm to the back' : 'Turning', 'middle'); if (a === 180) { text(svg, 322, 200, 'Crossed like', 'middle', 'font-weight:600'); text(svg, 322, 240, 'X', 'middle', 'font-size:38px'); } if (!a) { text(svg, 322, 190, 'Side by side:', 'middle', 'font-weight:600'); text(svg, 322, 211, 'the anatomical', 'middle', 'font-weight:600'); text(svg, 322, 232, 'position', 'middle', 'font-weight:600'); } };
    const talk = () => { const a = +rg.value; if (!got) { r.innerHTML = '<b>You will turn the palm to the back. Which bone moves?</b><div class="bk-opts" style="margin-top:6px"><button type="button" class="bk-pill" data-g="u">Ulna</button><button type="button" class="bk-pill" data-g="r">Radius</button></div>'; return; } const ok = got === 'r' ? 'You called it!' : 'Look again:'; say(r, a ? ok : 'Now move the slider', '', a === 180 ? 'الكعبرة لفت <b>نص دايرة</b> ناحية الداخل، وعدّت من قدام الزند. الزند <b>مكانه</b>.' : a ? 'بص على <b>الزند</b> الأصفر: ثابت. <b>الكعبرة</b> البنفسجي هي اللي بتمشي ومعاها الإيد.' : 'حرّك وراقب مين اللي ثابت ومين اللي بيتحرك.'); };
    rg.addEventListener('input', () => { if (!got) got = 'r'; draw(); talk(); }); r.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { got = b.dataset.g; talk(); } }); draw(); talk();
  };

  /* ---------- pelvis ---------- */
  const PV = { ilium: ['Ilium', 'blue', 'الحرقفة: <b>ظهرية</b> وعريضة، ومتصلة بالفقرات العجزية. دي اللي بتحط إيدك عليها وإنت واقف.'], ischium: ['Ischium', 'orange', 'الورك: من <b>ورا وتحت</b>. العضمة اللي بتقعد عليها.'], pubis: ['Pubis', 'green', 'العانة: من <b>قدام وتحت</b>.'], sym: ['Pubic symphysis', '', 'نسيج مكان اتصال النصين من <b>الناحية البطنية</b>.'], acet: ['Acetabulum', '', 'تجويف عميق في مكان <b>التقاء التلاتة</b>. راس الفخذ بتركب فيه، وده <b>مفصل الفخذ</b>.'] };
  KIND.pelvis = box => {
    const svg = svgOf(shell(box), '0 0 420 336', 'The pelvic girdle'), r = readBox(); let k;
    const draw = () => { svg.textContent = ''; const col = q => PV[q] ? PV[q][1] : 'bone'; if (k === 'acet') { const s = .345, x = 40, y = 10; B.draw(svg, 'hiplat', { x, y, s, col }); el('ellipse', { cx: x + 352 * s, cy: y + 590 * s, rx: 31, ry: 32, fill: '#7B3FA0', 'fill-opacity': .4, stroke: '#7B3FA0', 'stroke-width': 4 }, svg); lead(svg, x + 400 * s, y + 575 * s, 292, 176, 'Acetabulum'); lead(svg, x + 280 * s, y + 200 * s, 292, 50, 'Ilium'); lead(svg, x + 530 * s, y + 700 * s, 292, 246, 'Pubis'); lead(svg, x + 230 * s, y + 800 * s, 292, 306, 'Ischium'); return; }
      const s = .405, x = 9, y = 6; B.draw(svg, 'pelv', { x, y, s, col: q => k === 'sym' ? 'bone' : col(q), dim: q => PV[q] && k !== 'sym' && q !== k }); el('ellipse', { cx: x + 505 * s, cy: y + 632 * s, rx: 8.500, ry: 25, fill: B.PAL.cart[0], stroke: K.ink, 'stroke-width': 2.5 }, svg); if (k === 'sym') { el('ellipse', { cx: x + 505 * s, cy: y + 632 * s, rx: 17, ry: 34, fill: 'none', stroke: '#7B3FA0', 'stroke-width': 4 }, svg); } text(svg, x + 496 * s, y + 250 * s, 'Sacral', 'middle', 'font-size:14px'); };
    const set = tabs(box, Object.keys(PV).map(q => [q, PV[q][0]]), q => { k = q; draw(); say(r, PV[q][0], '', PV[q][2]); }); box.appendChild(r); svg.addEventListener('click', e => { const g = e.target.closest('[data-b]'); if (g && PV[g.dataset.b]) set(g.dataset.b); }); set('ilium');
  };
  KIND.sexes = box => {
    const svg = svgOf(shell(box), '0 0 420 330', 'Male and female pelvis'), s = .212; [['pelv', 4, 'Male', 168], ['pelvf', 176, 'Female', 208]].forEach(q => { const x = 16, y = q[1]; B.draw(svg, q[0], { x, y, s, line: 1.5, col: () => q[0] === 'pelv' ? 'blue' : 'coral' }); const cy = y + (q[0] === 'pelv' ? 520 : 455) * s; el('path', { d: `M${x + (496 - q[3]) * s} ${cy}H${x + (496 + q[3]) * s}`, stroke: '#7B3FA0', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg); lead(svg, x + (496 + q[3]) * s, cy, 262, cy - 34, q[2] === 'Male' ? 'Narrower|cavity' : 'Wider|cavity'); text(svg, 262, y + 30, q[2], 'start', 'font-size:20px'); });
    const r = box.appendChild(readBox()); say(r, 'The pelvic cavity', '', 'تجويف الحوض في الأنثى <b>أوسع</b>، عشان يناسب <b>الحمل والولادة</b>. (الرسمة توضيحية، والفرق فيها مكبّر عشان يبان.)');
  };

  /* ---------- shank ---------- */
  KIND.shank = box => {
    const svg = svgOf(shell(box), '0 0 420 366', 'The shank from the front and the back'), s = .318, r = readBox();
    const W = { skf: ['From the front', 'القصبة باينة <b>كاملة</b>، ومغطية حتة من الطرف العلوي للشظية.'], skb: ['From the back', 'العكس: الشظية هي اللي باينة <b>كاملة</b>، ومغطية حتة من الطرف العلوي للقصبة.'] };
    const set = tabs(box, [['skf', 'From the front'], ['skb', 'From the back']], k => { svg.textContent = ''; B.draw(svg, k, { x: 150, y: 10, s, line: 1.6, col: q => ({ tibia: 'yellow', fibula: 'blue', patella: 'purple' }[q]) }); const f = k === 'skf', p = (q, dx, dy) => [150 + (B.c(k, q)[0] + dx) * s, 10 + (B.c(k, q)[1] + dy) * s]; const a = p('tibia', 0, 260), b = p('fibula', 0, 240), c = p('patella', 0, 0);
      if (f) { lead(svg, a[0], a[1], 290, a[1], 'Tibia|(inner)'); lead(svg, c[0], c[1], 290, c[1] - 6, 'Patella'); el('path', { d: `M${b[0]} ${b[1]}H112`, stroke: K.ink, 'stroke-width': 2.4 }, svg); el('circle', { cx: b[0], cy: b[1], r: 4, fill: K.ink, stroke: '#fff', 'stroke-width': 1.5 }, svg); text(svg, 106, b[1] - 3, 'Fibula', 'end'); text(svg, 106, b[1] + 14, '(outer)', 'end'); }
      else { lead(svg, b[0], b[1], 290, b[1], 'Fibula|(outer)'); el('path', { d: `M${a[0]} ${a[1]}H112`, stroke: K.ink, 'stroke-width': 2.4 }, svg); el('circle', { cx: a[0], cy: a[1], r: 4, fill: K.ink, stroke: '#fff', 'stroke-width': 1.5 }, svg); text(svg, 106, a[1] - 3, 'Tibia', 'end'); text(svg, 106, a[1] + 14, '(inner)', 'end'); }
      say(r, W[k][0], 'right leg', W[k][1]); }); box.appendChild(r); set('skf');
  };

  /* ---------- hand and foot ---------- */
  const HF = { c: ['Wrist and ankle', 'blue', 8, 7, 'الفرق الوحيد: الرسغ <b>8</b>، والكاحل <b>7</b>.'], m: ['Palm and instep', 'green', 5, 5, 'زي بعض: عظمة طويلة لكل صباع.'], p: ['Phalanges', 'orange', 14, 14, 'زي بعض: 3 لكل صباع، و<b>2</b> للإبهام وللصباع الكبير.'] };
  KIND.handfoot = box => {
    const svg = svgOf(shell(box), '0 0 420 350', 'Bones of the hand and the foot'), r = readBox();
    const set = tabs(box, Object.keys(HF).map(k => [k, HF[k][0]]), k => { svg.textContent = ''; const c = HF[k][1], s = .272; B.draw(svg, 'hand', { x: 14, y: 52, s, line: 1.5, col: q => q[0] === k ? c : 'bone' }); B.draw(svg, 'foot', { x: 262, y: 52, s, line: 1.5, col: q => q[0] === k ? c : 'bone' });
      [[112, 'Hand', 2], [324, 'Foot', 3]].forEach(q => { text(svg, q[0] - 24, 30, q[1], 'middle', 'font-size:19px'); el('rect', { x: q[0] + 6, y: 8, width: 44, height: 32, rx: 9, fill: '#EFD349', stroke: K.ink, 'stroke-width': 2.5 }, svg); text(svg, q[0] + 28, 31, HF[k][q[2]], 'middle', 'font-size:19px'); }); say(r, HF[k][0], HF[k][2] + ' and ' + HF[k][3], HF[k][4]); }); box.appendChild(r); set('c');
  };

  /* ---------- find the bone ---------- */
  const NM = { clavicle: ['Clavicle', 'الترقوة'], scapula: ['Scapula', 'لوح الكتف'], humerus: ['Humerus', 'العضد'], radius: ['Radius', 'الكعبرة: ناحية الإبهام'], ulna: ['Ulna', 'الزند: ناحية الصباع الصغير'], carpals: ['Carpals', 'الرسغ'], metacarpals: ['Metacarpals', 'راحة اليد'], hip: ['Hip bone', 'عظمة الحوض'], femur: ['Femur', 'الفخذ'], patella: ['Patella', 'الرضفة'], tibia: ['Tibia', 'القصبة: الداخلية'], fibula: ['Fibula', 'الشظية: الخارجية'], tarsals: ['Tarsals', 'الكاحل'], metatarsals: ['Metatarsals', 'مشط القدم'] }, ALIAS = { cerebral: 'The skull', facial: 'The skull', rib: 'A rib', floating: 'A floating rib', cart: 'Cartilage', sternum: 'The sternum', cervical: 'A vertebra', thoracic: 'A vertebra', lumbar: 'A vertebra', sacrum: 'The sacrum', coccyx: 'The coccyx', phalh: 'Phalanges of the hand', phalf: 'Phalanges of the foot', hyoid: 'The hyoid bone' };
  const LOW = ['hip', 'femur', 'patella', 'tibia', 'fibula', 'tarsals', 'metatarsals'];
  KIND.hunt = box => {
    const svg = svgOf(shell(box), '0 0 420 380', 'Find the bone'), p = box.appendChild(h('<div></div>')); let q, n, ok, cur, done;
    const view = (hit, right) => { svg.textContent = ''; const low = LOW.includes(cur), s = low ? .345 : .455, y0 = low ? 740 : 285; B.draw(svg, 'skel', { x: 210 - 371 * s, y: 6 - y0 * s, s, line: 1.2, col: k => right && k === cur ? 'green' : hit && k === hit ? 'coral' : k === 'cart' ? 'cart' : 'bone' }); svg.style.cursor = done ? '' : 'crosshair'; };
    const ask = () => { done = false; if (n === 8) { svg.textContent = ''; B.draw(svg, 'skel', { x: 136, y: 6, s: .2, line: 1.1, col: () => 'green' }); p.innerHTML = `<p class="bk-sortitem">${ok} / 8</p><div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} Play again</button></div>`; done = true; return; } cur = q[n++]; view(); p.innerHTML = `<p class="bk-ask">Tap this bone <span style="opacity:.7">${n} / 8</span></p><p class="bk-sortitem">${NM[cur][0]}</p>`; };
    const start = () => { q = Object.keys(NM).sort(() => Math.random() - .5); n = ok = 0; ask(); };
    svg.addEventListener('click', e => { if (done) return; let k = ''; for (const R of [0, 6, 12]) { for (let a = 0; a < (R ? 8 : 1) && !k; a++) { const t = document.elementFromPoint(e.clientX + R * Math.cos(a * Math.PI / 4), e.clientY + R * Math.sin(a * Math.PI / 4)), g = t && svg.contains(t) && t.closest('[data-b]'); if (g) k = g.dataset.b; } if (k) break; } if (!k) return; done = true; const right = k === cur; if (right) ok++; view(right ? '' : k, true);
      p.innerHTML = `<div class="bk-read"><b class="v">${right ? 'Right!' : 'That is ' + (NM[k] ? NM[k][0] : ALIAS[k] || k)}</b> ${right ? '' : '· ' + NM[cur][0] + ' is in green'}<span class="ar">${NM[cur][1]}</span></div><div class="bk-bar" style="margin-top:8px"><button type="button" class="bk-pill bk-pill--go" data-next>${n < 8 ? 'Next' : 'See my score'}</button></div>`; });
    p.addEventListener('click', e => { const b = e.target.closest('button'); if (b) 'new' in b.dataset ? start() : ask(); }); start();
  };

  SETS.jbones = { ask: 'How many bones form this joint?', bins: [['2', '2 bones'], ['3', '3 bones']], why: { 2: '<b>راس وتجويف</b>: عظمتين بس.', 3: 'الكوع: عضد وزند وكعبرة. والركبة: فخذ ورضفة وقصبة، <b>من غير الشظية</b>.' }, items: () => [['Shoulder joint', '2'], ['Elbow joint', '3'], ['Hip joint', '2'], ['Knee joint', '3']] };
  SETS.limbs = { ask: 'Where does this bone belong?', bins: [['pec', 'Pectoral girdle'], ['up', 'Upper limb'], ['pel', 'Pelvic girdle'], ['low', 'Lower limb']], why: { pec: 'الحزام الصدري: لوح كتف وترقوة.', up: 'الطرف العلوي.', pel: 'الحزام الحوضي: حرقفة وورك وعانة <b>ملتحمين</b>.', low: 'الطرف السفلي.' }, items: () => [['Scapula', 'pec'], ['Clavicle', 'pec'], ['Radius', 'up'], ['Carpals', 'up'], ['Humerus', 'up'], ['Ischium', 'pel'], ['Ilium', 'pel'], ['Fibula', 'low'], ['Tarsals', 'low'], ['Patella', 'low']] };
})();
