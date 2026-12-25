/* Comnt Bio Kit · cartilages, joints, ligaments and tendons. Widgets (needs limbs-kit.js, joints-engine.js, bone-art-joints.js):
   data-bk="sites"      where cartilage is found
   data-bk="suture"     the skull from a newborn to an adult
   data-bk="moves"      push a fibrous, a cartilaginous and a synovial joint
   data-bk="synovial"   take one part away from a synovial joint
   data-bk="range"      elbow, knee, shoulder, hip in two directions
   data-bk="kneelig"    the four ligaments of the knee
   data-bk="calf"       the calf muscle, the Achilles tendon and the heel */
(function () {
  'use strict';
  const { KIND, el, h } = window.BioKit, { K, svgOf, text, path, shell, tabs, SETS } = window.HormoneKit, { lead } = window.SupportKit, B = window.BoneArt, E = window.JointsEngine, I = window.ComntIcons;
  const readBox = () => h('<div class="bk-read" aria-live="polite"></div>');
  const say = (r, t, sub, ar) => { r.innerHTML = `<b class="v">${t}</b>${sub ? ' · ' + sub : ''}<span class="ar">${ar}</span>`; };
  const W6 = 'font-weight:600;opacity:.75';
  const slider = (box, a, b, label, o) => { const c = box.appendChild(h(`<div class="bk-bar" style="flex-wrap:nowrap"><b>${a}</b><input type="range" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.value || 0}" aria-label="${label}" style="flex:1;min-width:0"><b>${b}</b></div>`)); return c.querySelector('input'); };
  const spin = (g, a, p) => g.querySelectorAll(':scope > g').forEach(q => q.setAttribute('transform', `rotate(${a} ${p[0]} ${p[1]})`));
  // a label on the left of the drawing
  const leadL = (svg, x, y, tx, ty, t, col) => { el('path', { d: `M${x} ${y}L${tx + 6} ${ty}`, stroke: K.ink, 'stroke-width': 2.4, fill: 'none' }, svg); el('circle', { cx: x, cy: y, r: 4, fill: K.ink, stroke: '#fff', 'stroke-width': 1.5 }, svg); const a = t.split('|'); a.forEach((w, i) => text(svg, tx, ty + 5 - (a.length - 1) * 8.5 + i * 17, w, 'end', col ? 'fill:' + col : '')); };
  const sx = (o, p) => [o.x + p[0] * o.s, o.y + p[1] * o.s];

  /* ---------- where cartilage is ---------- */
  const SI = { ear: ['External ear', 'صوان الأذن: اتنيه وسيبه، بيرجع لشكله.'], nose: ['Nose', 'مقدمة المناخير طرية وبتتحرك. اللي فوقها ناشف؟ ده عضم.'], trachea: ['Trachea walls', 'جدار القصبة الهوائية: الغضروف بيسيبها <b>مفتوحة</b> والهوا داخل وخارج.'], tips: ['Tips of bones', 'أطراف العضم عند <b>المفاصل</b>: الطبقة الزرقا بتحمي العضم من التآكل بسبب <b>الاحتكاك</b> المستمر.'], disk: ['Between vertebrae', 'بين الفقرات: نفس الشغلانة، <b>حماية من الاحتكاك</b>.'] };
  KIND.sites = box => {
    const svg = svgOf(shell(box), '0 0 420 340', 'Where cartilage is found'), r = readBox();
    const set = tabs(box, Object.keys(SI).map(k => [k, SI[k][0]]), k => { svg.textContent = '';
      if (k === 'tips') { const s = .345; B.draw(svg, 'kf', { x: 60, y: 6, s, col: q => /^cart/.test(q) ? 'cart' : /l$/.test(q) ? 'band' : 'bone' }); lead(svg, 60 + 420 * s, 6 + 360 * s, 296, 104, 'Cartilage'); lead(svg, 60 + 420 * s, 6 + 545 * s, 296, 214, 'Cartilage'); }
      else if (k === 'disk') { const s = 272 / B.h('pair'); B.draw(svg, 'pair', { x: 118, y: 20, s }); const c = B.c('pair', 'd1'); leadL(svg, 118 + c[0] * s, 20 + c[1] * s, 90, 150, 'Cartilage'); }
      else { const o = { x: 40, y: 6, s: .286 }; B.draw(svg, 'hd0', Object.assign({ line: 2.2, col: () => 'skin' }, o)); [['trachea', 'hd4'], ['nose', 'hd2'], ['ear', 'hd1']].forEach(q => B.draw(svg, q[1], Object.assign({ line: 1.8, col: () => 'cart', dim: () => q[0] !== k }, o))); const c = B.c({ ear: 'hd1', nose: 'hd2', trachea: 'hd4' }[k], k), p = sx(o, c); lead(svg, p[0], p[1], 292, { ear: 40, nose: 236, trachea: 286 }[k], SI[k][0].replace(' ', '|')); }
      say(r, SI[k][0], '', SI[k][1]); }); box.appendChild(r);
    svg.addEventListener('click', e => { const g = e.target.closest('[data-b]'); if (g && SI[g.dataset.b]) set(g.dataset.b); }); set('ear');
  };

  /* ---------- skull sutures with age ---------- */
  const AG = [['Newborn', 'نسيج <b>ليفي</b> عريض بين العضم. اللي من قدام هو «اليافوخ» اللي بتحس بيه في راس البيبي. (الرسمة توضيحية.)'], ['Baby', 'العضم بيكبر على حساب النسيج الليفي.'], ['Child', 'الفراغ بقى خط رفيع.'], ['Young adult', 'أطراف <b>مسننة</b> داخلة في بعض زي السوستة.'], ['Older adult', 'النسيج الليفي اتحوّل لنسيج <b>عظمي</b>. المفصل <b>مابيتحركش</b>.']];
  KIND.suture = box => {
    const svg = svgOf(shell(box), '0 0 420 330', 'The skull seen from above, from a newborn to an adult'), rg = slider(box, 'Young', 'Old', 'Age', { min: 0, max: 4 }), r = box.appendChild(readBox());
    const draw = () => { const i = +rg.value, s = .322; svg.textContent = ''; B.draw(svg, 'fo' + i, { x: 2, y: 12, s, line: 1.6, col: k => k === 'fib' ? 'cart' : 'bone' }); text(svg, 330, 34, AG[i][0], 'middle', 'font-size:19px');
      const x0 = 262, y0 = 236, w = 138, H = 122; path(svg, `M${x0} ${y0 - H - 8}V${y0}H${x0 + w + 6}`, 'none', { 'stroke-width': 2.5 }); const f = a => `M${x0 + 4} ${a ? y0 - H : y0 - 8}C${x0 + 50} ${a ? y0 - 34 : y0 - 26} ${x0 + 90} ${a ? y0 - 12 : y0 - 80} ${x0 + w} ${a ? y0 - 8 : y0 - H}`;
      const A = path(svg, f(1), 'none', { stroke: '#4F87A8', 'stroke-width': 4 }), Z = path(svg, f(0), 'none', { stroke: '#D88A2B', 'stroke-width': 4 }); [[A, '#4F87A8'], [Z, '#D88A2B']].forEach(q => { const p = q[0].getPointAtLength(q[0].getTotalLength() * i / 4); el('circle', { cx: p.x, cy: p.y, r: 7, fill: q[1], stroke: K.ink, 'stroke-width': 2.5 }, svg); });
      text(svg, x0 + w / 2, y0 + 20, 'Age', 'middle', W6); [['#4F87A8', 'Fibrous tissue'], ['#D88A2B', 'Bony tissue']].forEach((q, j) => { el('rect', { x: x0 + 2, y: 272 + j * 24, width: 15, height: 15, rx: 4, fill: q[0], stroke: K.ink, 'stroke-width': 2 }, svg); text(svg, x0 + 25, 285 + j * 24, q[1], 'start', 'font-weight:600'); });
      say(r, AG[i][0], '', AG[i][1]); };
    rg.addEventListener('input', draw); draw();
  };

  /* ---------- push three joints ---------- */
  const MV = { fibrous: ['Fibrous', 'No movement', 'مفاصل عضم الجمجمة: ملتحمة ومسننة. زقّيت و<b>مفيش حاجة اتحركت</b>.'], cartilaginous: ['Cartilaginous', 'Very limited movement', 'بين أجسام الفقرات: حركة <b>محدودة جدًا</b>. بس كل فقرة بتدّي حتة، فضهرك كله بيتني.'], synovial: ['Synovial', 'Easy movement', 'الركبة: حركة <b>سهلة</b>. وأغلب مفاصل الجسم من النوع ده.'] };
  KIND.moves = box => {
    const svg = svgOf(shell(box), '0 0 420 326', 'Pushing a joint'), r = readBox(); let k = 'fibrous', rg, touched = {};
    const draw = () => { const v = +rg.value / 100; svg.textContent = '';
      if (k === 'fibrous') { B.draw(svg, 'fo4', { x: 22, y: 14, s: .312, line: 1.7 }); }
      else if (k === 'cartilaginous') { const s = 204 / B.h('pair'), o = { x: 100, y: 116, s }, g = B.draw(svg, 'pair', o), c = B.c('pair', 'd1'); g.querySelectorAll('[data-b^="y_"]').forEach(q => q.setAttribute('transform', `rotate(${(v * 5).toFixed(2)} 260 414)`)); g.querySelector('[data-b="d1"]').setAttribute('transform', `rotate(${(v * 2.5).toFixed(2)} 200 414)`); leadL(svg, o.x + c[0] * s, o.y + c[1] * s, 82, 208, 'Cartilage'); }
      else { const P = B.PIVOT.gs[1], s = .2, o = { x: 178, y: 158 - P[1] * s, s, line: 1.6 }, g = B.draw(svg, 'gs1', o); spin(g, v * 115, P); B.draw(svg, 'gs0', o); }
      const n = E.TYPE[k].move; text(svg, 330, 40, 'Movement', 'middle', W6); [0, 1, 2].forEach(i => el('rect', { x: 276 + i * 38, y: 54, width: 32, height: 18, rx: 6, fill: touched[k] && i < [0, 1, 3][n] ? '#8FBF3F' : '#fff', stroke: K.ink, 'stroke-width': 2.5 }, svg)); if (touched[k]) text(svg, 330, 98, ['None', 'Very limited', 'Easy'][n], 'middle'); };
    const talk = () => touched[k] ? say(r, MV[k][0] + ' joint', MV[k][1], MV[k][2]) : say(r, 'Push it', '', 'حرّك المؤشر وحاول تتني المفصل. هيروح لحد فين؟');
    const set = tabs(box, Object.keys(MV).map(q => [q, MV[q][0]]), q => { k = q; if (rg) { rg.value = 0; draw(); talk(); } }); rg = slider(box, 'Rest', 'Push', 'Push the joint', { min: 0, max: 100 }); box.appendChild(r);
    rg.addEventListener('input', () => { if (+rg.value > 50) touched[k] = 1; draw(); talk(); }); set('fibrous');
  };

  /* ---------- inside a synovial joint ---------- */
  const SY = { all: ['Nothing', 'Moves easily', 'كله موجود: الغضروف <b>ناعم</b>، والسايل بيزحلق، والأربطة ماسكة.'], cartilage: ['Cartilage', 'Bone rubs on bone', 'العضم بيحك في العضم و<b>بيتآكل</b>. الغضروف طبقة شفافة ناعمة بتحمي أطراف العضم.'], fluid: ['Synovial fluid', 'Dry: hard to slide', 'الغضاريف ناشفة على بعض. السايل المفصلي (<bdi>synovial fluid</bdi>) شغلته <b>يسهّل انزلاقها</b>.'], ligament: ['Ligaments', 'Movement is not controlled', 'المفصل <b>لسه بيتحرك</b>، بس من غير تحكم، والعضم بيزوغ من مكانه. الرباط بيربط العضم و<b>بيحدد اتجاه الحركة</b>.'] };
  KIND.synovial = box => {
    const svg = svgOf(shell(box), '0 0 420 336', 'Inside a synovial joint'), r = readBox(); let k = 'all', rg;
    const draw = () => { const a = (+rg.value) * .22, off = k === 'ligament' ? +rg.value * .4 : 0, cx = 172, cy = 118, BN = B.PAL.bone, CT = B.PAL.cart, car = k !== 'cartilage', flu = k !== 'fluid', lig = k !== 'ligament'; svg.textContent = '';
      const drop = car ? 0 : 9; // the lower bone meets the upper one when the caps are gone
      if (flu) path(svg, !lig ? 'M112 160C130 176 214 176 232 160L236 196C210 184 134 184 108 196Z' : 'M92 146C70 164 74 196 96 204C120 194 224 194 248 204C270 196 274 164 252 146Z', '#F6D65B', { 'stroke-width': 0, stroke: 'none' });
      // lower bone
      const lo = el('g', { transform: `translate(0 ${-drop * 2.5})` }, svg); path(lo, 'M132 344C134 300 128 270 104 246C90 232 88 212 100 204C126 188 218 188 244 204C256 212 254 232 240 246C216 270 210 300 212 344Z', BN[0]); path(lo, 'M205 344C203 300 210 268 234 243C247 230 250 215 243 206C236 226 206 246 192 262C182 276 184 310 186 344Z', BN[1], { stroke: 'none', 'stroke-width': 0 }); path(lo, 'M112 214C130 204 160 201 186 201C160 212 134 222 118 232C110 228 106 220 112 214Z', BN[2], { stroke: 'none', 'stroke-width': 0 });
      if (car) { path(lo, 'M98 206C122 184 222 184 246 206C248 198 246 192 240 188C216 172 128 172 104 188C98 192 96 198 98 206Z', CT[0]); path(lo, 'M112 188C140 178 176 176 200 178', 'none', { stroke: CT[2], 'stroke-width': 4 }); }
      // upper bone
      const up = el('g', { transform: `translate(${off} ${-off * .12}) rotate(${a.toFixed(2)} ${cx} ${cy})` }, svg); path(up, 'M138 -30C138 30 134 62 112 84C92 102 92 134 112 150C140 172 204 172 232 150C252 134 252 102 232 84C210 62 206 30 206 -30Z', BN[0]); path(up, 'M200 -30C200 34 204 66 226 88C244 106 244 132 226 146C214 156 196 160 180 161C206 146 214 124 204 104C190 78 184 40 184 -30Z', BN[1], { stroke: 'none', 'stroke-width': 0 }); path(up, 'M108 112C112 96 126 88 138 82C134 98 124 112 120 128C112 128 106 122 108 112Z', BN[2], { stroke: 'none', 'stroke-width': 0 });
      if (car) { path(up, 'M97 122C94 136 100 146 110 154C140 178 204 178 234 154C244 146 250 136 247 122C242 134 238 140 230 145C202 164 142 164 114 145C106 140 102 134 97 122Z', CT[0]); path(up, 'M118 155C138 166 164 170 186 169', 'none', { stroke: CT[2], 'stroke-width': 3.5 }); }
      else [[140, 176], [172, 180], [204, 176]].forEach(p => path(svg, `M${p[0]} ${p[1] - 6}l5 5l-9 4l6 6`, 'none', { stroke: '#D82B35', 'stroke-width': 3 }));
      if (lig) { const t = p => { const R = a * Math.PI / 180, x = p[0] - cx, y = p[1] - cy; return [cx + x * Math.cos(R) - y * Math.sin(R), cy + x * Math.sin(R) + y * Math.cos(R)]; }; [[96, 106, 92, 232, -1], [248, 106, 252, 232, 1]].forEach(q => { const p = t([q[0], q[1]]), y1 = q[3] - drop * 2.5, m = [(p[0] + q[2]) / 2 + q[4] * 26, (p[1] + y1) / 2], d = `M${p[0]} ${p[1]}Q${m[0]} ${m[1]} ${q[2]} ${y1}`; el('path', { d, fill: 'none', stroke: K.ink, 'stroke-width': 23, 'stroke-linecap': 'round' }, svg); el('path', { d, fill: 'none', stroke: B.PAL.band[0], 'stroke-width': 17, 'stroke-linecap': 'round' }, svg); el('path', { d, fill: 'none', stroke: B.PAL.band[1], 'stroke-width': 9, 'stroke-linecap': 'round' }, svg); el('path', { d, fill: 'none', stroke: B.PAL.band[0], 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); }); }
      { const R = a * Math.PI / 180; lead(svg, 188 + off + 62 * Math.sin(R), 56 + off * .1, 322, 40, 'Bone'); }; if (lig) lead(svg, 262, 176, 302, 128, 'Ligament'); if (car) lead(svg, 224, 180 - 0, 302, 206, 'Cartilage'); if (flu) lead(svg, 172, 171.5, 302, 254, 'Synovial|fluid'); };
    const talk = () => say(r, k === 'all' ? 'A healthy joint' : 'Without ' + SY[k][0].toLowerCase(), SY[k][1], SY[k][2]);
    box.appendChild(h('<p class="bk-ask" style="margin:0 0 4px">Take away:</p>')); const set = tabs(box, Object.keys(SY).map(q => [q, SY[q][0]]), q => { k = q; if (rg) { draw(); talk(); } }); rg = slider(box, 'Left', 'Right', 'Move the upper bone', { min: -100, max: 100, value: 0 }); box.appendChild(r); rg.addEventListener('input', draw); set('all');
  };

  /* ---------- range of movement ---------- */
  const RG = { elbow: ['Elbow', 'as', 'af', 1, 'الكوع زي <b>مفصلة الباب</b>: اتجاه واحد بس.'], knee: ['Knee', 'gs', 'gf', 1, 'الركبة بتتني <b>لورا بس</b>.'], shoulder: ['Shoulder', 'as', 'af', 0, 'راس مدورة في تجويف: <b>كل الاتجاهات</b>. ده أوسع مفصل في جسمك.'], hip: ['Hip', 'gs', 'gf', 0, 'نفس فكرة الكتف: راس الفخذ في <bdi>acetabulum</bdi>.'] };
  const PL = { elbow: { bend: [110, 156, .222, -1], side: [280, 156, .222, 1] }, knee: { bend: [226, 182, .2, 1], side: [250, 182, .2, 1] }, shoulder: { bend: [70, 92, .195, -1], side: [340, 92, .195, 1] }, hip: { bend: [92, 64, .2, -1], side: [300, 64, .2, 1] } };
  KIND.range = box => {
    const svg = svgOf(shell(box), '0 0 420 340', 'How a joint moves'), r = readBox(); let k = 'elbow', d = 'bend', rg, seen = {};
    const draw = () => { const [n, S, F, j] = RG[k], v = +rg.value / 100, J = E.JOINT[k][d], sc = d === 'bend' ? S : F, P = B.PIVOT[sc][j], [px, py, s, dir] = PL[k][d], blocked = J[0] === J[1], a = blocked ? Math.sin(v * 14) * 2.2 * (v > 0 ? 1 : 0) : J[0] < 0 ? J[0] + (J[1] - J[0]) * v : J[1] * v, o = { x: px - P[0] * s, y: py - P[1] * s, s, line: 1.5 }; svg.textContent = '';
      const move = q => q.forEach(i => spin(B.draw(svg, sc + i, Object.assign({ col: () => blocked && v > .05 ? 'coral' : 'green' }, o)), a * dir, P)), stay = q => q.forEach(i => B.draw(svg, sc + i, o));
      if (j) { if (sc[0] === 'a') { stay([2]); move([1]); stay([0]); } else { stay([2]); move([1]); stay([0]); } } else { if (sc === 'gs') { stay([2]); move([1, 0]); } else if (sc === 'gf') { move([1, 0]); stay([2]); } else { stay([2]); move([1, 0]); } }
      const lx = d === 'bend' ? 404 : 14, an = d === 'bend' ? 'end' : 'start'; text(svg, lx, 302, d === 'bend' ? 'Side view' : 'Front view', an, W6); if (blocked && v > .05) { text(svg, lx, 328, 'Locked', an, 'font-size:21px;fill:#C2402F'); } else text(svg, lx, 328, Math.round(Math.abs(a)) + '°', an, 'font-size:21px'); };
    const talk = () => { const m = seen[k] || {}, both = m.bend && m.side; say(r, both ? RG[k][0] + ': ' + E.range(k) + ' movement' : 'Try both directions', both ? E.directions(k) + (E.directions(k) > 1 ? ' directions here' : ' direction only') : '', both ? RG[k][4] : 'حرّك المؤشر في الاتجاه ده، وبعدين جرّب الاتجاه التاني.'); };
    const reset = () => { if (!rg) return; const J = E.JOINT[k][d]; rg.value = J[0] < 0 ? Math.round(-J[0] / (J[1] - J[0]) * 100) : 0; draw(); talk(); };
    const s1 = tabs(box, Object.keys(RG).map(q => [q, RG[q][0]]), q => { k = q; reset(); }), s2 = tabs(box, [['bend', 'Forward and back'], ['side', 'To the side']], q => { d = q; reset(); }); rg = slider(box, '', '', 'Move the joint', { min: 0, max: 100 }); box.appendChild(r);
    rg.addEventListener('input', () => { (seen[k] = seen[k] || {})[d] = 1; draw(); talk(); }); s1('elbow'); s2('bend');
  };

  /* ---------- knee ligaments ---------- */
  const KL = { acl: ['Anterior cruciate', 'الأمامي. من الفخذ للقصبة، من <b>جوه</b> المفصل. ده «الرباط الصليبي» بتاع لعيبة الكورة.'], pcl: ['Posterior cruciate', 'الخلفي. من الفخذ للقصبة، وبيتقاطع مع الأمامي زي <b>X</b>.'], mcl: ['Medial collateral', 'من <b>جنب</b> المفصل، ناحية <b>جوه</b> (الركبة التانية). من الفخذ للقصبة.'], lcl: ['Lateral collateral', 'من جنب المفصل، ناحية <b>برا</b>. الوحيد اللي من الفخذ <b>للشظية</b>.'] };
  KIND.kneelig = box => {
    const svg = svgOf(shell(box), '0 0 420 344', 'Ligaments of the right knee'), r = readBox(); let k = 'acl', v = 'kf';
    const draw = () => { const s = .35, x = 70, y = 6, low = E.LIG[k][1], at = (b, dx, dy) => { const c = B.c(v, b); return [x + (c[0] + dx) * s, y + (c[1] + dy) * s]; }; svg.textContent = ''; B.draw(svg, v, { x, y, s, line: 1.7, col: q => q === k ? 'purple' : /cl$/.test(q) ? 'band' : /^cart/.test(q) ? 'cart' : q === low ? 'yellow' : q === 'femur' ? 'orange' : 'bone' });
      const f = v === 'kf', c = at(k, 0, 0); if (k === 'mcl' ? f : k === 'lcl' ? !f : true) lead(svg, c[0], c[1], 300, k === 'lcl' ? c[1] : c[1] - (k === 'acl' ? 20 : 0), KL[k][0].replace(' ', '|') + '|ligament'); else { el('path', { d: `M${c[0]} ${c[1]}V${f ? 70 : 60}`, stroke: K.ink, 'stroke-width': 2.4, fill: 'none' }, svg); el('circle', { cx: c[0], cy: c[1], r: 4, fill: K.ink, stroke: '#fff', 'stroke-width': 1.5 }, svg); KL[k][0].split(' ').concat('ligament').forEach((w, i) => text(svg, 8, 22 + i * 18, w, 'start')); }
      text(svg, 414, 24, f ? 'Front, knee bent' : 'From the back', 'end', W6); text(svg, x + (f ? 290 : 325) * s, y + 72 * s, 'Femur', 'middle', 'font-size:14px'); const t = at('tibia', 0, 0); text(svg, t[0], y + 860 * s, 'Tibia', 'middle', 'font-size:14px'); const b = at('fibula', 0, 0); text(svg, f ? 64 : 288, y + 850 * s, 'Fibula', f ? 'end' : 'start', 'font-size:14px'); };
    const talk = () => say(r, KL[k][0] + ' ligament', 'femur to ' + E.LIG[k][1], KL[k][1]);
    const set = tabs(box, Object.keys(KL).map(q => [q, KL[q][0]]), q => { k = q; draw(); talk(); }), sv = tabs(box, [['kf', 'Front'], ['kb', 'Back']], q => { v = q; draw(); }); box.appendChild(r);
    svg.addEventListener('click', e => { const g = e.target.closest('[data-b]'); if (g && KL[g.dataset.b]) set(g.dataset.b); }); set('acl'); sv('kf');
  };

  /* ---------- calf and Achilles tendon ---------- */
  KIND.calf = box => {
    const svg = svgOf(shell(box), '0 0 420 352', 'The calf muscle and the Achilles tendon'), r = readBox(); let k = 'ok', rg;
    const draw = () => { const c = +rg.value / 100, lift = E.heel(c, k), s = .222, o = { x: 128, y: 4, s, line: 1.5 }, [an, he] = B.PIVOT.cf, T = 200, torn = k === 'torn', rot = 30 * lift, sh = c * (torn ? .15 : .085) + (torn ? .05 : 0), fat = 1 + c * .16; svg.textContent = '';
      B.draw(svg, 'cf0', o); const ft = B.draw(svg, 'cf1', o); spin(ft, rot, an); const mus = (n, top, col) => { const g = B.draw(svg, n, Object.assign({ col: () => col }, o)); g.querySelector(':scope > g').setAttribute('transform', `translate(${T} ${top}) scale(${fat.toFixed(3)} ${(1 - sh).toFixed(3)}) translate(${-T} ${-top})`); }; mus('cf3', 340, 'meat');
      const R = rot * Math.PI / 180, hx = he[0] - 6 - an[0], hy = he[1] - 30 - an[1], H = [an[0] + hx * Math.cos(R) - hy * Math.sin(R), an[1] + hx * Math.sin(R) + hy * Math.cos(R)], y0 = 90 + (640 - 90) * (1 - sh), g = el('g', { transform: `translate(${o.x} ${o.y}) scale(${s})` }, svg), P = B.PAL.band, X = 96, lerp = (a, b, t) => a + (b - a) * t;
      const band = (t0, t1, fray) => { const pt = t => [lerp(X, H[0], t * t * .35 + t * .65), lerp(y0, H[1], t)], w = t => t < .45 ? lerp(56, 24, t / .45) : lerp(24, 32, (t - .45) / .55), N = 10, L = [], Q = []; for (let i = 0; i <= N; i++) { const t = lerp(t0, t1, i / N), p = pt(t); L.push([p[0] - w(t), p[1]]); Q.unshift([p[0] + w(t), p[1]]); } const m = a => a.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'); let end = '', st = ''; if (fray === 1) { const p = pt(t1), z = w(t1); end = `L${p[0] - z * .5} ${p[1] + 34}L${p[0] - z * .1} ${p[1] + 6}L${p[0] + z * .4} ${p[1] + 38}`; } if (fray === 2) { const p = pt(t0), z = w(t0); st = `L${p[0] + z * .5} ${p[1] - 34}L${p[0]} ${p[1] - 4}L${p[0] - z * .5} ${p[1] - 30}`; }
        el('path', { d: 'M' + m(L) + end + 'L' + m(Q) + st + 'Z', fill: P[0], stroke: K.ink, 'stroke-width': 1.7 / s, 'stroke-linejoin': 'round' }, g); [.35, -.3].forEach(e => { const q = []; for (let i = 1; i < N; i++) { const t = lerp(t0, t1, i / N), p = pt(t); q.push([p[0] + w(t) * e, p[1]]); } el('path', { d: 'M' + m(q), fill: 'none', stroke: P[1], 'stroke-width': 5 }, g); }); return pt((t0 + t1) / 2); };
      let mid; if (torn) { band(0, .4, 1); mid = band(.72, 1, 2); mid = [lerp(X, H[0], .5), lerp(y0, H[1], .56)]; } else mid = band(0, 1); mus('cf2', 90, 'meat');
      const q = sx(o, [120, 90 + 380 * (1 - sh)]), m = sx(o, mid), e = sx(o, H); const lab = (p, y, t, col) => leadL(svg, p[0], p[1], 104, y, t, col); lab(q, 86, 'Gastroc-|nemius'); lab(m, 196, torn ? 'Torn|tendon' : 'Achilles|tendon', torn ? '#C2402F' : ''); lab([e[0] + 6, e[1] + 6], 300, 'Heel|bone');
      text(svg, 330, 40, 'Muscle', 'middle', W6); text(svg, 330, 66, c < .15 ? 'Relaxed' : 'Contracted', 'middle', 'font-size:19px'); text(svg, 330, 116, 'Heel', 'middle', W6); text(svg, 330, 142, lift > .15 ? 'Lifts up' : 'Does not move', 'middle', 'font-size:19px' + (torn && c > .15 ? ';fill:#C2402F' : '')); };
    const talk = () => { const c = +rg.value > 15; say(r, k === 'ok' ? 'The tendon pulls the heel' : 'The tendon is torn', '', k === 'ok' ? (c ? 'العضلة قصرت، والوتر <b>نقل الشدة</b> للكعب فارتفع. الوتر نفسه ماقصرش.' : 'حرّك المؤشر: العضلة هتنقبض. بص على <b>الكعب</b>.') : (c ? 'العضلة بتنقبض عادي، بس الشدة <b>مابتوصلش</b> للكعب. عشان كده المصاب <b>مايعرفش يمشي</b>.' : 'اقطعناه. جرّب تقبض العضلة دلوقتي.')); };
    const set = tabs(box, [['ok', 'Healthy tendon'], ['torn', 'Torn tendon']], q => { k = q; if (rg) { draw(); talk(); } }); rg = slider(box, 'Relax', 'Contract', 'Contract the calf muscle', { min: 0, max: 100 }); box.appendChild(r); rg.addEventListener('input', () => { draw(); talk(); }); set('ok');
  };

  SETS.jtypes = { ask: 'What type of joint is it?', bins: [['f', 'Fibrous'], ['c', 'Cartilaginous'], ['l', 'Synovial, limited'], ['w', 'Synovial, wide']], why: { f: 'عضم الجمجمة: <b>ليفي</b> ومابيتحركش.', c: '<b>غضروفي</b>: حركة محدودة جدًا.', l: 'زلالي، والحركة في <b>اتجاه واحد</b>.', w: 'زلالي، والحركة في <b>اتجاهات مختلفة</b>.' }, items: () => [['Parietal bone and frontal bone', 'f'], ['Two bones of the skull', 'f'], ['Centra of two vertebrae', 'c'], ['Rib and sternum', 'c'], ['Humerus and ulna', 'l'], ['Femur and tibia', 'l'], ['Scapula and humerus', 'w'], ['Femur and acetabulum', 'w']] };
  SETS.ctissue = { ask: 'Cartilage, ligament or tendon?', bins: [['c', 'Cartilage'], ['l', 'Ligament'], ['t', 'Tendon']], why: { c: '<b>غضروف</b>: من غير أوعية دموية، وبيحمي من الاحتكاك.', l: '<b>رباط</b>: عضم بعضم، وفيه شوية مرونة.', t: '<b>وتر</b>: عضلة بعضم.' }, items: () => [['Connects bone to bone', 'l'], ['Connects muscle to bone', 't'], ['Gets its food by diffusion', 'c'], ['Forms the external ear', 'c'], ['Tears when the knee twists', 'l'], ['Tears after a sudden contraction of the calf', 't'], ['Femur to fibula', 'l'], ['Gastrocnemius to heel bone', 't'], ['Covers the tips of bones', 'c'], ['Stretches a little so it is not cut', 'l']] };
})();
