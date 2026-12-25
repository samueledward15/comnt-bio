/* Comnt Bio Kit · the axial skeleton. Widgets (needs hormone-kit.js, support-kit.js, bone-art.js, skeleton-engine.js):
   data-bk="skeleton"  the 206 bones: axial (skull, column, cage) and appendicular
   data-bk="column"    slide along the 33 vertebrae
   data-bk="curves"    the four curvatures: anterior or posterior?
   data-bk="vertebra"  parts of the typical (lumbar) vertebra
   data-bk="pair"      how two vertebrae articulate
   data-bk="whichv"    name the vertebra from its shape (true to scale)
   data-bk="skull"     cerebral and facial parts, three views
   data-bk="cage"      ribs, sternum, vertebrae, and what they protect */
(function () {
  'use strict';
  const { KIND, el, h } = window.BioKit, { K, svgOf, text, lab, shell, tabs, SETS } = window.HormoneKit, { lead } = window.SupportKit, B = window.BoneArt, E = window.SkeletonEngine, I = window.ComntIcons;
  const RC = { cervical: 'green', thoracic: 'orange', lumbar: 'blue', sacral: 'coral', coccygeal: 'yellow' };
  const readBox = () => h('<div class="bk-read" aria-live="polite"></div>');
  const say = (r, t, sub, ar) => { r.innerHTML = `<b class="v">${t}</b>${sub ? ' · ' + sub : ''}<span class="ar">${ar}</span>`; };
  const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
  // the point of a part, in the coordinates of the drawing
  const pt = (sc, k, x, y, s) => { const c = B.c(sc, k); return [x + c[0] * s, y + c[1] * s]; };

  /* ---------- the whole skeleton ---------- */
  const G = { skull: ['cerebral', 'facial', 'hyoid'], column: ['cervical', 'thoracic', 'lumbar', 'sacrum', 'coccyx'], cage: ['rib', 'floating', 'cart', 'sternum'] };
  const grp = k => Object.keys(G).find(g => G[g].includes(k)) || 'app', GC = { skull: 'blue', column: 'green', cage: 'coral', app: 'orange' };
  const SK = {
    all: ['206 bones', [['Axial', 80, 'blue'], ['Appendicular', 126, 'orange']], 'المحوري في <b>النص</b>: بيسند ويحمي. والطرفي على <b>الجناب</b>: بيتحرك.'],
    skull: ['Skull and its bones: 29', [['Cerebral part', 8], ['Facial part', 14], ['Ear ossicles', '3 × 2'], ['Hyoid bone', 1]], 'الجمجمة نفسها 22. زوّد عليها <b>6</b> عظيمات في الودنين، والعظم اللامي فوق الحنجرة.'],
    column: ['Vertebral column: 26', [['Cervical', 7], ['Thoracic', 12], ['Lumbar', 5], ['Sacral', 1], ['Coccygeal', 1]], '<b>33</b> فقرة، بس <b>26</b> عظمة، عشان آخر تسعة ملتحمين في عظمتين.'],
    cage: ['Thoracic cage: 25', [['Ribs', '12 × 2'], ['Sternum', 1]], '24 ضلع وعظمة القص. الأزرق غضاريف، ومش بيتعدّ مع العضم.'],
    app: ['Appendicular: 126', [['Pectoral girdle', 4], ['Upper limbs', 60], ['Pelvic girdle', 2], ['Lower limbs', 60]], 'ده درسنا الجاي.']
  };
  KIND.skeleton = box => {
    const svg = svgOf(shell(box), '0 0 420 372', 'The human skeleton'), s = 360 / B.h('skel'), x0 = 24; let set;
    const draw = k => { svg.textContent = ''; const on = q => k === 'all' || grp(q) === k;
      B.draw(svg, 'skel', { x: x0, y: 6, s, line: 1.1, col: q => k === 'all' ? (grp(q) === 'app' ? 'orange' : q === 'cart' ? 'cart' : 'blue') : on(q) && q !== 'cart' ? GC[grp(q)] : '', dim: q => !on(q) });
      text(svg, 206, 74, SK[k][0].split(':')[0], 'start', 'font-size:18px'); SK[k][1].forEach((r, i) => { const y = 108 + i * 34; el('rect', { x: 206, y: y - 19, width: 206, height: 28, rx: 9, fill: '#fff', stroke: K.ink, 'stroke-width': 2 }, svg); text(svg, 218, y, r[0], 'start', 'font-weight:600'); text(svg, 402, y, r[1], 'end'); });
      const tot = SK[k][0].match(/\d+/)[0], y = 108 + SK[k][1].length * 34; el('rect', { x: 206, y: y - 19, width: 206, height: 30, rx: 9, fill: '#EFD349', stroke: K.ink, 'stroke-width': 2 }, svg); text(svg, 218, y + 1, 'Total', 'start'); text(svg, 402, y + 1, tot, 'end'); };
    const r = readBox(); set = tabs(box, [['all', 'All'], ['skull', 'Skull'], ['column', 'Column'], ['cage', 'Cage'], ['app', 'Appendicular']], k => { draw(k); say(r, SK[k][0], '', SK[k][2]); }); box.appendChild(r);
    svg.addEventListener('click', e => { const g = e.target.closest('[data-b]'); if (g) set(grp(g.dataset.b)); }); set('all');
  };

  /* ---------- slide along the column ---------- */
  const TOPV = { atlas: 'atlas', axis: 'axis', c: 'c5', t: 't6', l: 'lt', s: 'sacf' };
  const CWD = { cervical: 'في <b>الرقبة</b>. حجمها متوسط.', thoracic: 'في <b>الصدر</b>، وكل واحدة شايلة زوج ضلوع. أكبر من العنقية.', lumbar: 'قدام تجويف <b>البطن</b>. الأكبر في الحجم، عشان شايلة كل اللي فوقها.', sacral: 'بين <b>عظمتي الحرقفة</b> في الحوض. عريضة ومفلطحة، والخمسة ملتحمين.', coccygeal: '<b>آخر</b> العمود. صغيرة، والأربعة ملتحمين.' };
  const partOf = n => n < 25 ? 'v' + n : n < 30 ? 'sac' : 'coc', regOf = k => k === 'sac' ? 'sacral' : k === 'coc' ? 'coccygeal' : k[0] === 'v' ? E.region(+k.slice(1)).key : '';
  KIND.column = box => {
    const svg = svgOf(shell(box), '0 0 420 372', 'The vertebral column from the side'), s = 360 / B.h('side'), x0 = 74; let n = 1;
    const ctl = box.appendChild(h('<div class="bk-bar" style="flex-wrap:nowrap"><button type="button" class="bk-pill" data-d="-1" aria-label="Previous vertebra">−</button><input type="range" min="1" max="33" value="1" aria-label="Number of the vertebra" style="flex:1"><button type="button" class="bk-pill" data-d="1" aria-label="Next vertebra">+</button></div>')), rg = ctl.querySelector('input'), r = box.appendChild(readBox());
    const draw = () => { const q = E.region(n), p = partOf(n); svg.textContent = ''; B.draw(svg, 'side', { x: x0, y: 6, s, line: 1.1, col: k => RC[regOf(k)], dim: k => k[0] === 'd' || regOf(k) !== q.key }); const g = svg.querySelector(`[data-b="${p}"]`); g.querySelector('path').setAttribute('stroke-width', 2.2 / s);
      const c = pt('side', p, x0, 6, s); c[1] = Math.max(28, c[1]); el('path', { d: `M${x0 - 8} ${c[1]}H${c[0] - 22}`, stroke: K.ink, 'stroke-width': 3 }, svg); el('circle', { cx: 40, cy: c[1], r: 22, fill: '#EFD349', stroke: K.ink, 'stroke-width': 3 }, svg); text(svg, 40, c[1] + 7, n, 'middle', 'font-size:20px');
      const t = n === 1 ? 'atlas' : n === 2 ? 'axis' : TOPV[q.key[0] === 'c' && q.key !== 'cervical' ? 's' : q.key[0]], z = t === 'sacf' ? .165 : .235, w = B.w(t) * z, hh = B.h(t) * z;
      B.draw(svg, t, { x: 294 - w / 2, y: 178 - hh / 2, s: z, col: k => t === 'sacf' ? RC[k === 'sac' ? 'sacral' : 'coccygeal'] : RC[q.key], dim: k => t === 'sacf' && k !== p });
      text(svg, 294, 34, q.fused ? `${ord(q.nth)} ${q.name.toLowerCase()} vertebra` : `${ord(q.nth)} ${q.name.toLowerCase()} vertebra`, 'middle', 'font-size:19px'); text(svg, 294, 56, `Vertebrae ${q.from} to ${q.to}`, 'middle', 'font-weight:600'); text(svg, 294, 330, t === 'sacf' ? 'From the front' : 'From above', 'middle', 'font-weight:600;opacity:.75'); text(svg, 294, 352, q.fused ? 'Fused: one bone' : 'Articulating', 'middle');
      const m = n === 17 ? ' <b>دي الفقرة اللي بتقسم العمود نصين</b>: 16 فوقها و16 تحتها.' : n === 4 ? ' <b>دي اللي بتقسم الرقبة نصين</b>.' : n === 1 ? ' الأولى ملهاش شوكة بارزة، عشان الراس تتحرك بسهولة.' : n === 2 ? ' شكلها مختلف عن الأولى وعن الباقي.' : ''; say(r, `Vertebra no. ${n}`, q.name, CWD[q.key] + m); };
    rg.addEventListener('input', () => { n = +rg.value; draw(); }); ctl.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { n = Math.max(1, Math.min(33, n + +b.dataset.d)); rg.value = n; draw(); } });
    svg.addEventListener('click', e => { const g = e.target.closest('[data-b]'), k = g && g.dataset.b; if (!k || !g.parentNode.querySelector('[data-b="v24"]')) return; n = k === 'sac' ? 25 : k === 'coc' ? 30 : k[0] === 'v' ? +k.slice(1) : n; rg.value = n; draw(); }); draw();
  };

  /* ---------- the four curvatures ---------- */
  const CV = [['cervical', 'Cervical', [1, 7]], ['thoracic', 'Thoracic', [8, 19]], ['lumbar', 'Lumbar', [20, 24]], ['sacral', 'Sacral and coccygeal', ['sac', 'coc']]];
  const CVW = { anterior: 'لقدّام، يعني <b>لجوه</b> الجسم. الرقبة والقطنية بس.', posterior: 'لورا، يعني <b>لبرا</b>. الصدرية، والعجزية مع العصعصية.' };
  KIND.curves = box => {
    const svg = svgOf(shell(box), '0 0 420 372', 'Curvatures of the vertebral column'), s = 360 / B.h('side'), x0 = 178, got = {}; let cur = 'cervical', r;
    const draw = () => { svg.textContent = ''; const by = cur === 'sacral' ? 24 : 360; text(svg, 398, by, 'Front', 'end', 'opacity:.7'); text(svg, 22, by, 'Back', 'start', 'opacity:.7'); B.draw(svg, 'side', { x: x0, y: 6, s, line: 1.1, col: k => RC[regOf(k)], dim: k => { const g = regOf(k) === 'coccygeal' ? 'sacral' : regOf(k); return k[0] === 'd' || g !== cur; } });
      const c = CV.find(q => q[0] === cur), id = v => typeof v === 'number' ? 'v' + v : v, a = pt('side', id(c[2][0]), x0, 6, s), b = pt('side', id(c[2][1]), x0, 6, s);
      if (got[cur]) { const f = E.CURVE[cur] === 'anterior', dir = f ? 1 : -1, x = (a[0] + b[0]) / 2 + dir * 46, m = (a[1] + b[1]) / 2, half = Math.max(26, (b[1] - a[1]) / 2); el('path', { d: `M${x - dir * 10} ${m - half}Q${x + dir * 26} ${m} ${x - dir * 10} ${m + half}`, fill: 'none', stroke: '#7B3FA0', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg); el('path', { d: `M${x + dir * 14} ${m}h${dir * 30}m${-dir * 10} -9l${dir * 10} 9l${-dir * 10} 9`, fill: 'none', stroke: '#7B3FA0', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg); text(svg, x + dir * 52, m - 2, f ? 'Anterior' : 'Posterior', f ? 'start' : 'end'); text(svg, x + dir * 52, m + 17, f ? '(inward)' : '(outward)', f ? 'start' : 'end', 'font-weight:600'); } };
    const talk = () => { const c = CV.find(q => q[0] === cur); if (!got[cur]) { r.innerHTML = `<b>${c[1]} curvature: which way does it bulge?</b><div class="bk-opts" style="margin-top:6px"><button type="button" class="bk-pill" data-g="anterior">Anterior</button><button type="button" class="bk-pill" data-g="posterior">Posterior</button></div>`; return; } say(r, got[cur] === E.CURVE[cur] ? 'You called it!' : 'Look again:', `${c[1]}: ${E.CURVE[cur]}`, CVW[E.CURVE[cur]]); };
    const set = tabs(box, CV.map(c => [c[0], c[1].split(' ')[0]]), k => { cur = k; draw(); if (r) talk(); }); r = box.appendChild(readBox()); r.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { got[cur] = b.dataset.g; draw(); talk(); } }); set('cervical'); talk();
  };

  /* ---------- the typical vertebra ---------- */
  const VP = {
    cen: ['Centrum', 'yellow', 'الجزء <b>الأمامي</b> التخين، اللي شايل الوزن.'], ring: ['Neural ring', 'blue', 'حلقة عضم متصلة بالـ<bdi>centrum</bdi> من <b>ورا</b>، ومحاوطة القناة.'], canal: ['Neural canal', '', 'الفتحة اللي بيعدّي منها <b>الحبل الشوكي</b> عشان يبقى محمي.'],
    spine: ['Neural spine', 'coral', 'نتوء <b>خلفي</b> مايل لتحت. ده اللي بتحسه لما تمشّي إيدك على ضهرك.'], trans: ['Transverse processes', 'green', '<b>اتنين</b>، واحد على كل ناحية.'], sup: ['Superior articulating processes', 'purple', '<b>اتنين</b> فوق. بيتمفصلوا مع الفقرة اللي <b>فوق</b>.'], inf: ['Inferior articulating processes', 'orange', '<b>اتنين</b> تحت. بيتمفصلوا مع الفقرة اللي <b>تحت</b>. شايفها من ورا دلوقتي.']
  };
  KIND.vertebra = box => {
    const svg = svgOf(shell(box), '0 0 420 330', 'Typical lumbar vertebra'), r = readBox(); let set;
    const draw = k => { svg.textContent = ''; const v = k === 'inf' ? 'lb' : 'lt', s = v === 'lt' ? .345 : .42, x = 210 - B.w(v) * s / 2, y = v === 'lt' ? 12 : 48; if (k === 'canal') el('ellipse', { cx: x + 440 * s, cy: y + 420 * s, rx: 122 * s, ry: 88 * s, fill: '#F2D7E8' }, svg);
      const g = B.draw(svg, v, { x, y, s, col: q => q === k ? VP[k][1] : 'bone' }); g.querySelectorAll('[data-b]').forEach(q => { q.style.cursor = 'pointer'; });
      if (k === 'canal') { const c = [x + 440 * s, y + 424 * s]; el('ellipse', { cx: c[0], cy: c[1], rx: 24, ry: 17, fill: '#F6D65B', stroke: K.ink, 'stroke-width': 3 }, svg); el('path', { d: `M${c[0] - 9} ${c[1] - 5}Q${c[0]} ${c[1] + 3} ${c[0] + 9} ${c[1] - 5}M${c[0] - 9} ${c[1] + 6}Q${c[0]} ${c[1] - 1} ${c[0] + 9} ${c[1] + 6}`, fill: 'none', stroke: '#B98A12', 'stroke-width': 3 }, svg); lead(svg, c[0] + 18, c[1], 322, 262, 'Spinal cord'); }
      text(svg, 12, 24, v === 'lt' ? 'Back' : 'Seen from the back', 'start', 'opacity:.7'); if (v === 'lt') text(svg, 12, 318, 'Front', 'start', 'opacity:.7'); };
    set = tabs(box, Object.keys(VP).map(k => [k, { sup: 'Superior artic.', inf: 'Inferior artic.', trans: 'Transverse' }[k] || VP[k][0]]), k => { draw(k); say(r, VP[k][0], '', VP[k][2]); }); box.appendChild(r);
    svg.addEventListener('click', e => { const g = e.target.closest('[data-b]'); if (g) set(g.dataset.b); }); set('cen');
  };

  /* ---------- two vertebrae together ---------- */
  const PW = { both: ['Two vertebrae', 'شكلهم من ورا وعلى جنب. الفقرة <bdi>Y</bdi> فوق، و<bdi>X</bdi> تحت.'], joint: ['The articulation', 'الاتنين <b>العلويين</b> بتوع <bdi>X</bdi> بيتمفصلوا مع الاتنين <b>السفليين</b> بتوع <bdi>Y</bdi>.'], disc: ['The cartilage', 'غضروف بين جسم كل فقرة والتانية. بيمنع الاحتكاك وبيمتص الصدمة.'] };
  KIND.pair = box => {
    const svg = svgOf(shell(box), '0 0 420 340', 'Two lumbar vertebrae'), s = .31, x = 4, y = 16, r = readBox();
    const set = tabs(box, [['both', 'Y and X'], ['joint', 'Articulation'], ['disc', 'Cartilage']], k => { svg.textContent = ''; B.draw(svg, 'pair', { x, y, s, col: q => q === 'd1' ? 'cart' : k === 'both' ? (q[0] === 'y' ? 'orange' : 'blue') : k === 'joint' && q === 'y_inf' ? 'orange' : k === 'joint' && q === 'x_sup' ? 'purple' : 'bone', dim: q => k === 'disc' && q !== 'd1' });
      if (k === 'both') { text(svg, x + 170 * s, y + 230 * s, 'Y', 'middle', 'font-size:30px'); text(svg, x + 170 * s, y + 660 * s, 'X', 'middle', 'font-size:30px'); } if (k === 'joint') { const a = pt('pair', 'y_inf', x, y, s), b = pt('pair', 'x_sup', x, y, s); lead(svg, x + 610 * s, y + 455 * s, 326, 40, 'Inferior|(of Y)'); lead(svg, x + 440 * s, y + 470 * s, 326, 300, 'Superior|(of X)'); void a; void b; } if (k === 'disc') { lead(svg, x + 250 * s, y + 432 * s, 326, 150, 'Cartilage'); } say(r, PW[k][0], '', PW[k][1]); });
    box.appendChild(r); set('both');
  };

  /* ---------- which vertebra? (true to scale) ---------- */
  const WV = { atlas: ['1st cervical', 'ملهاش <bdi>centrum</bdi> تخين ولا شوكة بارزة: حلقة، والراس قاعدة عليها.'], c5: ['Cervical', 'صغيرة، والـ<bdi>centrum</bdi> بتاعها قليل.'], t6: ['Thoracic', 'النتوءات المستعرضة طويلة ومايلة لورا، والضلوع بتركب عليها.'], lt: ['Lumbar', 'أكبر <bdi>centrum</bdi> في العمود كله، وشكله زي الكلية.'], sacf: ['Sacral', 'خمس فقرات ملتحمين في عظمة عريضة ومفلطحة.'] };
  KIND.whichv = box => {
    const keys = Object.keys(WV), svg = svgOf(shell(box), '0 0 420 310', 'Which vertebra is this?'), p = box.appendChild(h('<div></div>')); let q, n, ok, cur;
    const next = () => { if (n === keys.length) { p.innerHTML = `<p class="bk-sortitem">${ok} / ${n}</p><div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} Play again</button></div>`; return; } cur = q[n++]; svg.textContent = ''; const z = .27; B.draw(svg, cur, { x: 210 - B.w(cur) * z / 2, y: 150 - B.h(cur) * z / 2, s: z, col: () => 'bone' }); text(svg, 210, 302, 'All drawn to the same scale', 'middle', 'font-weight:600;opacity:.7'); p.innerHTML = `<p class="bk-ask">Which vertebra is this? <span style="opacity:.7">${n} / ${keys.length}</span></p><div class="bk-opts">${keys.map(k => `<button type="button" class="bk-pill" data-v="${k}">${WV[k][0]}</button>`).join('')}</div><div class="bk-read" hidden aria-live="polite"></div>`; };
    const start = () => { q = keys.slice().sort(() => Math.random() - .5); n = ok = 0; next(); };
    p.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('new' in b.dataset) return start(); if ('next' in b.dataset) return next(); if (b.dataset.v === cur) ok++; else b.classList.add('is-wrong'); p.querySelectorAll('[data-v]').forEach(x => { x.disabled = true; if (x.dataset.v === cur) x.classList.add('is-right'); }); const r = p.querySelector('.bk-read'); r.hidden = false; r.innerHTML = `<span class="ar">${WV[cur][1]}</span>`; r.insertAdjacentHTML('afterend', `<div class="bk-bar" style="margin-top:8px"><button type="button" class="bk-pill bk-pill--go" data-next>${n < keys.length ? 'Next' : 'See my score'}</button></div>`); }); start();
  };

  /* ---------- skull ---------- */
  const SV = { sf: ['Front', .3, 'الأزرق <b>الجزء الأمامي (الوجهي)</b>: 14 عظمة، وفيه الفكين وأماكن العين والمناخير.'], ss: ['Side', .275, 'الأخضر <b>الجزء الخلفي (المخي)</b>: 8 عظمات. بص على الخطوط المسنّنة: العضم داخل في بعضه زي السوستة.'], sb: ['Below', .285, 'الفتحة دي <bdi>foramen magnum</bdi>، ومنها المخ بيتوصّل <b>بالحبل الشوكي</b>.'] };
  KIND.skull = box => {
    const svg = svgOf(shell(box), '0 0 420 340', 'The skull'), r = readBox();
    const set = tabs(box, Object.keys(SV).map(k => [k, SV[k][0]]), k => { const s = SV[k][1], x = k === 'ss' ? 10 : k === 'sf' ? 22 : 14, y = 170 - B.h(k) * s / 2; svg.textContent = ''; const g = B.draw(svg, k, { x, y, s, col: q => q.startsWith('cr') ? 'green' : q === 'teeth' ? 'bone' : 'blue' }); if (k === 'sf') { const e = g.querySelector('[data-b="cr_sphenoid"] path'); if (e) e.setAttribute('stroke-width', 2.5); }
      if (k === 'sf') { lead(svg, x + 440 * s, y + 200 * s, 276, 40, 'Cerebral part|(8 bones)'); lead(svg, x + 560 * s, y + 730 * s, 276, 170, 'Facial part|(14 bones)'); lead(svg, x + 430 * s, y + 1010 * s, 276, 300, 'Lower jaw'); }
      if (k === 'ss') { lead(svg, x + 720 * s, y + 120 * s, 322, 26, 'Serrated|edges'); lead(svg, x + 930 * s, y + 860 * s, 338, 212, 'Upper|jaw'); lead(svg, x + 850 * s, y + 1040 * s, 338, 300, 'Lower|jaw'); }
      if (k === 'sb') { const c = [x + 408 * s, y + 440 * s]; el('ellipse', { cx: c[0], cy: c[1], rx: 24, ry: 26, fill: '#F6D65B', stroke: K.ink, 'stroke-width': 3 }, svg); lead(svg, c[0] + 22, c[1] - 14, 278, 60, 'Spinal cord'); lead(svg, x + 500 * s, y + 500 * s, 278, 150, 'Foramen|magnum'); lead(svg, x + 520 * s, y + 1000 * s, 278, 280, 'Upper teeth'); }
      say(r, { sf: 'Two parts: 8 + 14 = 22 bones', ss: 'The cerebral part', sb: 'The base of the skull' }[k], '', SV[k][2]); });
    box.appendChild(r); set('sf');
  };

  /* ---------- thoracic cage ---------- */
  const CG = { ten: ['The first ten pairs', 'بيربطوا بين الفقرات الصدرية <b>وعظمة القص</b>. الجزء الأزرق غضروف.'], float: ['Floating ribs: 11 and 12', 'قصيرين ومش واصلين للقص. راكبين على الفقرتين <b>18 و19</b>.'], sternum: ['Sternum', 'عظمة <b>أمامية</b> مفلطحة، طرفها التحتاني مدبب وغضروفي.'], vert: ['Twelve thoracic vertebrae', 'كل زوج ضلوع راكب من <b>ورا</b> على فقرة صدرية.'], inside: ['It protects the heart and two lungs', 'القفص زي <b>خوذة</b> للقلب والرئتين، وبيتحرك معاك وإنت بتتنفس.'] };
  KIND.cage = box => {
    const svg = svgOf(shell(box), '0 0 420 360', 'The thoracic cage'), s = .272, x = 6, y = 6, r = readBox();
    const on = { ten: k => (k[0] === 'r' && +k.slice(1) < 11) || k === 'cart', float: k => k === 'r11' || k === 'r12', sternum: k => k === 'sternum', vert: k => k[0] === 'v' };
    const set = tabs(box, [['ten', 'First ten pairs'], ['float', 'Floating ribs'], ['sternum', 'Sternum'], ['vert', 'Vertebrae'], ['inside', 'What is inside?']], k => { svg.textContent = ''; const f = on[k], P = q => pt('cage', q, x, y, s);
      if (k === 'inside') { B.draw(svg, 'organs', { x, y, s, col: q => q === 'heart' ? 'heart' : q === 'lung' ? 'lung' : 'cart' }); const g = B.draw(svg, 'cage', { x, y, s, line: 2 }); g.setAttribute('opacity', .24); const h0 = pt('organs', 'heart', x, y, s), l = [x + 760 * s, y + 420 * s]; lead(svg, h0[0], h0[1], 300, 180, 'Heart'); lead(svg, l[0], l[1], 300, 100, 'Left lung'); }
      else { B.draw(svg, 'cage', { x, y, s, line: 1.3, col: q => f(q) ? (q === 'cart' ? 'cart' : { ten: 'yellow', float: 'purple', sternum: 'coral', vert: 'green' }[k]) : '', dim: q => !f(q) });
        if (k === 'ten') { lead(svg, x + 870 * s, y + 420 * s, 302, 96, 'Rib'); lead(svg, x + 700 * s, y + 640 * s, 302, 176, 'Cartilage'); lead(svg, x + 480 * s, y + 380 * s, 302, 256, 'To the|sternum'); }
        if (k === 'float') { lead(svg, x + 660 * s, y + 930 * s, 302, 230, 'Pair 11|on no. 18'); lead(svg, x + 715 * s, y + 1130 * s, 302, 312, 'Pair 12|on no. 19'); }
        if (k === 'sternum') lead(svg, P('sternum')[0], P('sternum')[1], 302, 150, 'Sternum'); if (k === 'vert') { lead(svg, x + 495 * s, y + 860 * s, 302, 212, 'No. 18'); lead(svg, x + 495 * s, y + 975 * s, 302, 270, 'No. 19'); } }
      say(r, CG[k][0], '', CG[k][1]); }); box.appendChild(r); set('ten');
  };

  SETS.vnum = { ask: 'Which region is this vertebra in?', bins: E.REG.map(q => [q[0], q[1]]), why: { cervical: 'من <b>1 لـ 7</b>.', thoracic: 'من <b>8 لـ 19</b>: زوّد 12 على السبعة.', lumbar: 'من <b>20 لـ 24</b>.', sacral: 'من <b>25 لـ 29</b>.', coccygeal: 'من <b>30 لـ 33</b>.' }, items: () => [4, 9, 17, 19, 21, 24, 26, 31].map(n => ['Vertebra no. ' + n, E.region(n).key]) };
  SETS.axpart = { ask: 'Where does this bone belong?', bins: [['skull', 'Skull and its bones'], ['column', 'Vertebral column'], ['cage', 'Thoracic cage'], ['app', 'Not axial']], why: { skull: 'تبع <b>الجمجمة</b> أو متصلة بيها.', column: 'تبع <b>العمود الفقري</b>.', cage: 'تبع <b>القفص الصدري</b>.', app: 'ده هيكل <b>طرفي</b>، حتى لو متصل بالمحوري.' }, items: () => [['Lower jaw', 'skull'], ['Hyoid bone', 'skull'], ['Stapes', 'skull'], ['Sacrum', 'column'], ['Atlas', 'column'], ['Floating rib', 'cage'], ['Sternum', 'cage'], ['Clavicle', 'app'], ['Hip bone', 'app']] };
})();
