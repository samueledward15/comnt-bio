/* Comnt Bio Kit · acquired immunity. Widgets (needs hormone-kit.js, muscle-kit.js, repro-kit.js, repro2-kit.js, plantdef-kit.js, lymph-kit.js, wbc-kit.js, antibody-kit.js, acquired-engine.js):
   data-bk="self6"    MHC proteins: a body cell and a foreign cell
   data-bk="apc6"     a macrophage presents the antigen, 4 steps
   data-bk="humor6"   humoral immunity in five steps
   data-bk="where6"   antibodies and a virus outside or inside a cell
   data-bk="helper6"  what the activated helper T-cell does
   data-bk="killer6"  a cytotoxic T-cell kills an infected cell, 4 steps
   data-bk="stop6"    suppressor T-cells end the response, 4 steps
   data-bk="miss6"    one type of cells is missing: what stops?
   window.AcquiredKit = MHC, receptor, plasma cell, active cell */
(function () {
  'use strict';
  const { KIND, el, h } = window.BioKit, { K, svgOf, text, shell, tabs, SETS } = window.HormoneKit, { P, readBox, say } = window.MuscleKit, { E2, timeline } = window.ReproKit, { arrow } = window.Repro2Kit, { germ } = window.PlantDefKit, { lym, mac, ab, CT } = window.LymphKit, { vir, cell, ring } = window.WbcKit, { bact, bcell, AGC } = window.AntibodyKit, E = window.AcquiredEngine;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cl = x => Math.max(0, Math.min(1, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), n1 = v => (+v).toFixed(1), S7 = 'font-weight:700;font-size:14px', S13 = 'font-weight:700;font-size:13px';
  const R = (g, x, y, w, hh, r, fill, stroke, sw) => el('rect', { x: n1(x), y: n1(y), width: n1(Math.max(0, w)), height: n1(Math.max(0, hh)), rx: r, fill, stroke: stroke || 'none', 'stroke-width': sw || 0 }, g);
  const rot = (g, x, y, a, k) => el('g', { transform: `translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k || 1})` }, g);
  const two = (g, d, c, w) => { P(g, d, '', K.ink, w + 5); P(g, d, '', c, w); };
  const lead = (g, x, y, tx, ty, t, a) => { P(g, `M${n1(x)} ${n1(y)}L${tx} ${ty}`, '', K.ink, 2.2); E2(g, x, y, 3.6, null, K.ink, '#fff', 1.4); t.split('|').forEach((w, i) => text(g, tx + (a === 'end' ? -5 : a === 'middle' ? 0 : 5), ty + (a === 'middle' ? (ty > y ? 16 : -6) : 5) + i * 16, w, a || 'start', S7)); };
  const clip = (svg, f) => { const id = 'mk' + Math.random().toString(36).slice(2, 8); f(el('clipPath', { id }, svg)); return `url(#${id})`; };
  const boxed = (svg, w, hh, fill) => { const c = clip(svg, z => R(z, 2, 2, w - 4, hh - 4, 16)), g = el('g', { 'clip-path': c }, svg); R(g, 2, 2, w - 4, hh - 4, 16, fill); return g; };
  const live = (svg, draw) => { let id = 0; return () => { const me = ++id; let a = 0; const f = now => { if (me !== id || !svg.isConnected) return; if (!a) a = now; if (svg.getBoundingClientRect().width) { svg.textContent = ''; draw(svg, (now - a) / 1000); } requestAnimationFrame(f); }; svg.textContent = ''; draw(svg, calm ? 5 : 0); if (!calm) requestAnimationFrame(f); }; };
  const W8 = 'font-weight:800;font-size:14px', C = { skin: '#F6CFAF', skin2: '#FBE2CC', cord: '#E9929C', plac: '#A9405A', plac2: '#C9647E', cho: '#7DB04A', amn: '#1F6FB5', fluid: '#DCEFFA', wall: '#E98F8A', cav: '#FBE3E0', cell: '#FBE3EA', cell2: '#FFF6E2', red: '#D8434E', blue: '#5B8FC9' };
  const T = (g, x, y, t, a, st, col) => { const q = el('text', { x: n1(x), y: n1(y), 'text-anchor': a || 'start', style: (st || S13) + ';fill:' + (col || K.ink) }, g); q.textContent = t; return q; };
  const pill = (g, x, y, w, t, fill, h) => { R(g, x, y, w, h || 30, 14, fill, K.ink, 2.6); const L = t.split('|'); L.forEach((s, i) => T(g, x + w / 2, y + (h || 30) / 2 + 5 + (i - (L.length - 1) / 2) * 17, s, 'middle', W8)); };


  const big = 'font-weight:800;font-size:20px', YES = '#CDEBD8', NO = '#F8D5CF', at = (g, x, y, k, kx) => el('g', { transform: `translate(${n1(x)} ${n1(y)}) scale(${kx || k} ${k})` }, g);
  const dots = (g, n, i, x, y) => { for (let j = 0; j < n; j++) { E2(g, x + j * 30, y, 12, null, j === i ? '#EFD349' : j < i ? YES : '#fff', K.ink, 2.4); T(g, x + j * 30, y + 5, j + 1, 'middle', S13); } };
  const nuc = (g, x, y, r, c) => { E2(g, x, y, r, null, c || '#C3A9E2', K.ink, 2.2); E2(g, x - r * .3, y - r * .35, r * .26, null, '#fff', '', 0, { opacity: .8 }); };

  const SKY = '#E3F1F8', TISS = '#FDEFE6', YB = '#EFD349', MH = '#5FB4A8', IL = '#E0912F', PF = '#D8434E', LK = '#33659E', TX = '#7B3FA0';
  const frac = v => v - Math.floor(v), rad = a => a * Math.PI / 180;
  const frag = (g, x, y, k, a) => P(rot(g, x, y, a || 0, k || 1), 'M0 -8L8 6H-8Z', AGC.tri, K.ink, 2);
  /* MHC protein: points up from (x, y); ag = it carries an antigen */
  const mhc = (g, x, y, a, k, ag) => { const q = rot(g, x, y, a || 0, k || 1); P(q, 'M0 3V-9M-8 -19V-9H8V-19', '', K.ink, 7.4); P(q, 'M0 3V-9M-8 -19V-9H8V-19', '', MH, 3.8); if (ag) frag(q, 0, -19, .95); return q; };
  /* receptor of a T-cell */
  const rec = (g, x, y, a, k, c) => { const q = rot(g, x, y, a || 0, k || 1), d = 'M0 3V-7M-10 -20L-7 -7H7L10 -20'; P(q, d, '', K.ink, 7.4); P(q, d, '', c || '#fff', 3.8); };
  const glow = (g, x, y, r) => { E2(g, x, y, r + 9, null, YB, K.ink, 2.2); };
  /* a T-cell with its receptor in the direction a (0 = up) */
  const tcell = (g, x, y, r, t, a, on) => { if (on) glow(g, x, y, r); if (a !== null && a !== undefined) rec(g, x + Math.sin(rad(a)) * r, y - Math.cos(rad(a)) * r, a, r / 30, CT[t][0]); lym(g, x, y, r, t, t); };
  const plasma = (g, x, y, k) => { const q = at(g, x, y, k); E2(q, 0, 0, 44, 34, CT.B[0], K.ink, 3.4); for (let j = 0; j < 4; j++) P(q, `M${-2 + j * 9} ${-20 + j * 2}q9 ${20 - j * 2} 0 ${40 - j * 4}`, '', '#8FB4DC', 3); E2(q, -18, 0, 17, null, CT.B[1], K.ink, 2.6); E2(q, -23, -6, 4.4, null, '#fff', '', 0, { opacity: .75 }); };
  /* the edge of a macrophage in its own units: x, y, direction out */
  const EDGE = [[-24, -37, -32], [14, -45, 8], [46, -20, 62], [43, 14, 108], [6, 39, 170], [-38, 27, 232], [-46, -6, 270]];
  const macP = (g, x, y, k, L) => { EDGE.forEach((p, j) => { const v = typeof L === 'function' ? L(j) : L; if (v === null) return; mhc(g, x + p[0] * k, y + p[1] * k, p[2], .62 * k ** .6, v); }); mac(g, x, y, k, 0); };
  const stepper = (svg, W, H, bg, L, r, fn) => u => { const n = L.length, i = Math.min(n - 1, Math.floor(u * (n - .001))), f = ease(cl((u * n - i) * 1.25)); svg.textContent = ''; const g = boxed(svg, W, H, bg); fn(g, i, f, u); dots(g, n, i, 26, 26); T(g, W - 14, 32, L[i][0], 'end', W8); say(r, L[i][0], '', L[i][1]); };
  const chem = (g, x1, y1, x2, y2, t, n, c, sq) => { for (let j = 0; j < n; j++) { const v = frac(t + j / n), x = mix(x1, x2, v), y = mix(y1, y2, v) + Math.sin(j * 2.3) * 8; sq ? R(g, x - 4, y - 4, 8, 8, 2, c, K.ink, 1.4) : E2(g, x, y, 4, null, c, K.ink, 1.4); } };
  const small = innerWidth <= 640;

  /* ---------- MHC ---------- */
  KIND.self6 = box => {
    const svg = svgOf(shell(box), '0 0 440 290', 'Body cell or foreign cell?'), r = readBox(); let k = 'self';
    const V = { self: ['Body cell', 'it has MHC proteins', 'عليها بروتينات <b>MHC</b>، زي كارنيه العضوية. جهاز المناعة <b>عرفها</b> وسابها.'], alien: ['Foreign cell', 'no MHC proteins of the body', 'مفيش عليها <b>MHC</b>. دي غريبة، فالآليتين بتوع المناعة المكتسبة <b>يشتغلوا</b>.'] };
    const run = live(svg, (s, t) => { const g = boxed(s, 440, 290, SKY), T0 = t % 7, me = k === 'self', e = ease(cl(T0 / 1.6)), ok = T0 > 2.4, out = ease(cl((T0 - 4.6) / 1.8)); const cx = 282, cy = 156, y = cy + Math.sin(t * 2) * 2;
      if (me) { for (let i = 0; i < 10; i++) { const a = i * 36; mhc(g, cx + Math.sin(rad(a)) * 62, cy - Math.cos(rad(a)) * 62, a, .95); } cell(g, cx, cy, 64, {}); } else bact(g, cx, cy, 1.75, 0, 'tri');
      const x = me ? mix(mix(-40, 138, e), 40, out) : mix(-40, 128, e), yy = me ? mix(y, 238, out) : y; if (!me && ok) { const p = 34 + Math.sin(t * 9) * 3; E2(g, x, yy, p, null, '#F7B7AE', PF, 2.6); } lym(g, x, yy, 30, 'TH', 'T'); if (e >= 1 && !out) P(g, `M${n1(x + 34)} ${n1(yy)}H${me ? 190 : 198}`, '', K.ink, 2.6, { 'stroke-dasharray': '5 6' });
      if (ok) pill(g, me ? 82 : 72, 60, 112, me ? 'Known' : 'Foreign', me ? YES : NO, 32); if (!me && T0 > 3.2) { pill(g, 26, 238, 180, 'Humoral immunity', YB, 34); if (T0 > 3.9) pill(g, 234, 238, 180, 'Cellular immunity', YB, 34); }
      if (me) lead(g, 282 + 74 * .59, 156 - 74 * .81, 372, 44, 'MHC', 'middle'); else lead(g, 326, 114, 372, 62, 'Antigen', 'middle'); });
    const set = tabs(box, [['self', 'Body cell'], ['alien', 'Bacterium']], v => { k = v; say(r, V[v][0], V[v][1], V[v][2]); run(); }); box.appendChild(r); set('self');
  };

  /* ---------- a macrophage presents the antigen ---------- */
  const AP = [['It engulfs the pathogen', 'خلية <b>macrophage</b> بلعت الميكروب كله.'], ['Lysosomes digest it', 'إنزيمات <b>الليسوسوم</b> كسّرته حتت صغيرة: دي <b>الأنتيجينات</b>.'], ['Antigens bind to MHC', 'جوه الخلية، كل حتة أنتيجين ركبت على بروتين <b>MHC</b>.'], ['Presented on the surface', 'المركّب طلع على <b>سطح</b> الغشاء. دلوقتي خلايا <b>TH</b> تقدر تشوفه.']];
  KIND.apc6 = box => {
    const svg = svgOf(shell(box), '0 0 440 330', 'A macrophage presents the antigen'), r = readBox(), X = 214, Y = 186, S = 2.35, VX = 250, VY = 214;
    const F = EDGE.map((p, j) => [VX + [-26, -4, 24, 26, 2, -24, -30][j], VY + [-14, -24, -12, 12, 24, 14, 0][j]]);
    const draw = stepper(svg, 440, 330, TISS, AP, r, (g, i, f) => { const up = i < 3 ? 0 : f;
      if (i === 3) EDGE.forEach((p, j) => { const e = cl(f * 1.7 - j * .1); if (e > .6) mhc(g, X + p[0] * S, Y + p[1] * S, p[2], 1.12, true); }); mac(g, X, Y, S, 0); void up;
      [[150, 214], [176, 250], [284, 140]].forEach((p, j) => { const e = i < 1 ? 0 : i === 1 ? ease(cl(f * 2.2 - j * .1)) : 1; if (e < 1) E2(g, mix(p[0], VX, e), mix(p[1], VY, e), 13 - e * 4, null, '#9CCB6E', K.ink, 2.4); });
      if (i === 0) { const e = ease(cl(f * 1.5)); if (e > .82) E2(g, VX, VY, 38, null, '#FFF6E6', K.ink, 2.6); bact(g, mix(388, VX, e), mix(290, VY, e), mix(1.05, .66, cl(e * 1.6 - .6)), mix(-20, 0, e), 'tri'); if (f < .4) T(g, 384, 250, 'Pathogen', 'middle', W8); lead(g, 150, 214, 62, 292, 'Lysosome', 'middle'); }
      if (i === 1) { E2(g, VX, VY, 38, null, '#E9F4D6', K.ink, 2.6); if (f < .5) bact(g, VX, VY, .66, 0, 'tri', { fill: '#CDBFE4' }); else F.forEach((p, j) => frag(g, mix(VX, p[0], cl((f - .5) * 3)), mix(VY, p[1], cl((f - .5) * 3)), .85, j * 50)); if (f > .8) lead(g, 280, 224, 392, 292, 'Antigens', 'middle'); }
      if (i === 2) { E2(g, VX, VY, 38 + f * 6, null, '#E9F4D6', K.ink, 2.6, { opacity: n1(1 - f * .75) }); F.forEach((p, j) => { const e = ease(cl(f * 1.6 - j * .07)), a = j * 51, qx = VX + Math.sin(rad(a)) * 38, qy = VY - Math.cos(rad(a)) * 34 + 6; const mx = mix(VX - 110 + j * 34, qx, e), my = mix(Y + 70, qy, e); if (e > 0) mhc(g, mx, my, 0, .82, e > .92); if (e <= .92) frag(g, mix(p[0], qx, e), mix(p[1], qy - 15, e), .82, j * 50 * (1 - e)); }); lead(g, VX + 36, VY + 6, 396, 292, 'MHC', 'middle'); }
      if (i === 3) { EDGE.forEach((p, j) => { const e = ease(cl(f * 1.7 - j * .1)), a = j * 51, qx = VX + Math.sin(rad(a)) * 38, qy = VY - Math.cos(rad(a)) * 34 + 6; if (e < .62) mhc(g, mix(qx, X + p[0] * S, e / .62), mix(qy, Y + p[1] * S, e / .62), p[2] * e, .95, true); }); if (f > .8) lead(g, X + 50 * S, Y - 24 * S, 384, 84, 'Antigen-MHC', 'middle'); } });
    const t = timeline(box, 'Pathogen', 'Antigens', 'A macrophage presents the antigen', draw, 14000); box.appendChild(r); t.reset();
  };

  /* ---------- humoral immunity ---------- */
  const HU = [['B-cell binds the antigen', 'خلية <b>B</b> المتخصصة عرفت الميكروب بمستقبلها، دخّلته وكسّرته، وعرضت الأنتيجين على سطحها مع <b>MHC</b>.'], ['Role of macrophages', 'في <b>نفس الوقت</b>، الـ <b>macrophage</b> بلعت وهضمت وعرضت الأنتيجين مع MHC.'], ['Helper T-cells are activated', 'خلية <b>TH</b> ارتبطت بالمركّب واتنشطت، وطلّعت <b>interleukins</b> بتنشّط خلية B.'], ['B-cells divide', 'خلايا B انقسمت وبقت نوعين: <b>plasma</b> بتنتج أجسام مضادة، و<b>memory</b> بتعيش 20 : 30 سنة.'], ['Destruction of pathogens', 'الأجسام المضادة مسكت الأنتيجينات، فالـ <b>macrophages</b> بلعت تاني. ده بيستمر أيام أو أسابيع.']];
  KIND.humor6 = box => {
    const svg = svgOf(shell(box), '0 0 440 340', 'Humoral immunity'), r = readBox(); if (small) svg.style.setProperty('max-height', '42vh', 'important');
    const bc = (g, x, y, rr, n) => { [40, 100, 160, 220].forEach((a, j) => { if (j < n) mhc(g, x + Math.sin(rad(a)) * rr, y - Math.cos(rad(a)) * rr, a, .8, true); }); [-90, -30, 10].forEach(a => { const q = rot(g, x, y, a); P(q, `M0 ${-rr}V${-rr - 8}M-8 ${-rr - 17}L0 ${-rr - 8}L8 ${-rr - 17}`, '', K.ink, 7); P(q, `M0 ${-rr}V${-rr - 8}M-8 ${-rr - 17}L0 ${-rr - 8}L8 ${-rr - 17}`, '', AGC.tri, 3.4); }); lym(g, x, y, rr, 'B', 'B'); };
    const draw = stepper(svg, 440, 340, SKY, HU, r, (g, i, f, u) => { const tt = u * 14;
      if (i === 0) { const a = ease(cl(f * 2.6)), b = ease(cl(f * 2.6 - 1.05)), n = Math.floor(cl(f * 3 - 1.9) * 4.01); bc(g, 220, 200, 58, n); if (b < 1) bact(g, 220, mix(mix(78, 108, a), 190, b), mix(.95, .3, b), 0, 'tri'); if (f > .85) { lead(g, 272, 162, 346, 116, 'Antigen-MHC', 'middle'); T(g, 220, 316, 'B-lymphocyte', 'middle', W8); } }
      if (i === 1) { bc(g, 96, 206, 44, 4); const a = ease(cl(f * 2)), n = cl(f * 2.4 - 1.3) * 7; macP(g, 312, 206, 1.35, j => j < n ? true : null); if (a < 1) bact(g, mix(420, 326, a), mix(70, 222, a), mix(.9, .35, cl(a * 1.6 - .6)), 20, 'tri'); T(g, 96, 300, 'B-cell', 'middle', W8); T(g, 312, 312, 'Macrophage', 'middle', W8); }
      if (i === 2) { macP(g, 352, 246, 1.2, true); bc(g, 92, 218, 42, 4); const a = ease(cl(f * 2.2)), on = a >= 1; const x = mix(250, 262, a), y = mix(40, 156, a); tcell(g, x, y, 30, 'TH', 130, on); if (on) { chem(g, 222, 160, 142, 196, tt * .7, 6, IL); T(g, 178, 142, 'Interleukins', 'middle', W8); T(g, 262, 108, 'Activated', 'middle', S13); } T(g, 92, 302, 'B-cell', 'middle', W8); T(g, 352, 326, 'Macrophage', 'middle', W8); }
      if (i === 3) { const a = ease(cl(f * 1.8)), b = ease(cl(f * 1.8 - .7)); lym(g, 62, 196, 34, 'B', 'B'); if (a > .2) { arrow(g, 104, 176, mix(110, 150, a), mix(172, 142, a), '#5B4030'); arrow(g, 104, 216, mix(110, 150, a), mix(220, 250, a), '#5B4030'); } [[206, 110], [286, 98], [246, 162], [330, 152]].forEach((p, j) => { const e = cl(a * 2.4 - .6 - j * .2); if (e > 0) b > .4 ? plasma(g, p[0], p[1], .82) : lym(g, p[0], p[1], 26 * e, 'B', ''); }); [[206, 252], [276, 262], [346, 252]].forEach((p, j) => { const e = cl(a * 2.4 - .6 - j * .2); if (e > 0) { bcell(g, p[0], p[1], 24 * e, 'tri', 0); if (b > .4) T(g, p[0] + 2, p[1] + 7, 'M', 'middle', big, '#fff'); } }); if (b > .5) { T(g, 416, 76, 'Plasma cells', 'end', W8); T(g, 276, 318, 'Memory cells', 'middle', W8); } T(g, 62, 256, 'Activated', 'middle', S13); }
      if (i === 4) { plasma(g, 62, 108, .95); plasma(g, 62, 200, .95); const a = f, D = [[210, 116, -34], [250, 90, 8], [292, 118, 48], [206, 176, 210], [252, 204, 180], [296, 174, 130]], z = ease(cl(f * 2.4 - 1.3)); const bx = mix(252, 338, z), by = mix(146, 250, z), kb = mix(1, .45, z); const mg = macG => { macP(macG, 344, 252, 1.25, null); }; if (z < .55) mg(g); if (z < 1) { const q = at(g, bx, by, kb); D.forEach((p, j) => { const e = ease(cl(a * 2.4 - j * .1)); ab(q, mix(62 - 252, p[0] - 252, e), mix(j % 2 ? -38 : 54, p[1] - 146, e), 1.35, mix(0, p[2] + 180, e), YB); }); bact(q, 0, 0, 1, 0, 'tri'); } if (z >= .55) { mg(g); if (z < 1) bact(g, bx, by, kb, 0, 'tri'); } [[150, 262, 20], [196, 296, 70], [116, 304, 140], [392, 96, 30], [414, 150, 100]].forEach((p, j) => { const e = ease(cl(a * 1.8 - .2 - j * .08)); if (e > .05) ab(g, mix(90, p[0], e), mix(200, p[1], e), 1.2, p[2], YB); }); T(g, 62, 256, 'Plasma cells', 'middle', S13); T(g, 344, 328, 'Macrophage', 'middle', W8); if (f > .6) T(g, 210, 252, 'Antibodies', 'middle', W8); } });
    const t = timeline(box, 'Infection', 'Antibodies', 'Humoral immunity', draw, 22000); box.appendChild(r); t.reset();
  };

  /* ---------- outside or inside a cell ---------- */
  KIND.where6 = box => {
    const svg = svgOf(shell(box), '0 0 440 300', 'Antibodies and a virus'), r = readBox(); let k = 'out';
    const V = { out: ['Virus in the body fluids', 'humoral immunity', 'الفيروس في البلازما أو الليمف: الأجسام المضادة <b>وصلتله</b> ومسكته.'], in: ['Virus inside a body cell', 'cellular immunity', 'الجسم المضاد جزيء <b>كبير</b>، مابيعديش من غشاء الخلية. فخلية <b>TC</b> بتقتل الخلية المصابة كلها.'] };
    const run = live(svg, (s, t) => { const g = boxed(s, 440, 300, k === 'out' ? '#FFF6E0' : SKY), T0 = t % 8;
      if (k === 'out') { T(g, 26, 34, 'Blood plasma', 'start', W8); [[130, 120], [292, 104], [214, 212]].forEach((v, i) => { const bx = v[0], by = v[1] + Math.sin(t * 1.5 + i) * 3; [0, 72, 144, 216, 288].forEach((a, j) => { const e = ease(cl(T0 * .7 - .2 - i * .25 - j * .12)), R1 = mix(150, 37, e), aa = a + i * 25 + (1 - e) * 60; ab(g, bx + Math.sin(rad(aa)) * R1, by - Math.cos(rad(aa)) * R1, 1.35, aa + 180, YB); }); vir(g, bx, by, 1.45, i * 20); }); if (T0 > 3.4) T(g, 416, 280, 'Bound to antibodies', 'end', W8); return; }
      const cx = 226, cy = 160, dead = ease(cl((T0 - 5.6) / 1.2)); if (dead < .35) { cell(g, cx, cy, 82, { in: '#F6E0B0' }); [[-40, -34], [36, -42], [46, 26], [-20, 50], [-50, 14]].forEach((p, j) => vir(g, cx + p[0], cy + p[1], .8, j * 20)); } else { const d = (dead - .35) / .65; ring(18, 18, 74 + d * 22, (a, b, j) => E2(g, cx + a, cy + b, 14 - d * 5, null, ['#F6E0B0', '#EBD9B8'][j % 2], K.ink, 2.4)); }
      [38, 88, 132, 182, 318].forEach((a, i) => { const p = frac(t * .22 + i * .2), b = Math.abs(p - .5) * 2, R1 = 108 + b * 34; ab(g, cx + Math.sin(rad(a)) * R1, cy - Math.cos(rad(a)) * R1, 1.35, a + 180, YB); }); if (T0 < 3.4) T(g, 416, 280, 'They can’t enter', 'end', W8);
      const e = ease(cl((T0 - 3) / 1.6)); if (e > 0) { const x = mix(-40, 108, e); tcell(g, x, 196, 32, 'TC', 74, T0 > 4.6); } if (dead > .5) T(g, 416, 280, 'The infected cell is dead', 'end', W8); });
    const set = tabs(box, [['out', 'Outside the cells'], ['in', 'Inside a cell']], v => { k = v; say(r, V[v][0], V[v][1], V[v][2]); run(); }); box.appendChild(r); set('out');
  };

  /* ---------- the activated helper ---------- */
  KIND.helper6 = box => {
    const svg = svgOf(shell(box), '0 0 440 300', 'What the activated helper T-cell does'), r = readBox(); let k = 'itself';
    const V = { itself: ['Interleukins', 'TH-cells divide', 'بتنشّط <b>نفسها</b>: بتنقسم وتعمل نسخ منها، شوية <b>منشطة</b> وشوية <b>ذاكرة</b>.'], mac: ['Cytokines', 'macrophages come', '<b>بتجذب</b> خلايا macrophages بأعداد كبيرة لمكان العدوى، وبتنشّطها.'], b: ['Cytokines', 'humoral immunity', 'بتنشّط خلايا <b>B</b>، يعني الخلوية بتساعد <b>الخلطية</b> كمان.'], tc: ['Cytokines', 'cellular immunity', 'بتنشّط <b>TC</b> القاتلة، و<b>TS</b> المثبطة.'], nk: ['Cytokines', 'against abnormal cells', 'بتنشّط <b>NK</b> فتهاجم خلايا الجسم غير الطبيعية، زي السرطان والخلايا المصابة.'] };
    const run = live(svg, (s, t) => { const g = boxed(s, 440, 300, SKY), T0 = t % 6, a = ease(cl(T0 / 1.4)), b = ease(cl((T0 - 1.2) / 1.6)), y = 156, it = k === 'itself'; 
      if (!it || b < .1) chem(g, 130, y, it ? 150 : 232, it ? y - 6 : y, t * .5, it ? 3 : 8, it ? IL : MH, !it); pill(g, 19, 52, 130, E.SUB[k], it ? '#F9CFA0' : '#BFE5DE', 32);
      if (it) { const L = [[196, 104, 'a'], [282, 104, 'a'], [368, 104, 'a'], [238, 222, 'm'], [326, 222, 'm']]; L.forEach((p, i) => { const e = ease(cl((T0 - .8 - i * .25) / 1.1)); if (e <= 0) return; const x = mix(84, p[0], e), yy = mix(y, p[1], e), m = p[2] === 'm'; if (!m && e > .9) glow(g, x, yy, 24); lym(g, x, yy, 24, 'TH', m && e > .9 ? 'M' : 'TH'); }); if (T0 > 2.6) { T(g, 282, 160, 'Activated TH-cells', 'middle', W8); T(g, 282, 274, 'Memory TH-cells', 'middle', W8); } }
      if (k === 'mac') [[262, 100], [352, 118], [290, 196], [378, 214]].forEach((p, i) => { const e = ease(cl((T0 - .5 - i * .3) / 1.7)); mac(g, mix(520, p[0], e), mix(p[1] + 40, p[1], e), .92, i * 30 + Math.sin(t * 2 + i) * 4); });
      if (k === 'b') { const on = T0 > 1.5; if (on) glow(g, 270, y, 40); bcell(g, 270, y, 34, 'tri'); if (T0 > 2.4) { arrow(g, 324, y, 350, y, '#5B4030'); plasma(g, 392, 120, .8); plasma(g, 392, 188, .8); T(g, 380, 238, 'Plasma cells', 'middle', S13); } T(g, 270, 230, 'B-cell', 'middle', W8); }
      if (k === 'tc') { [['TC', 104, 'Kills'], ['TS', 214, 'Stops, at the end']].forEach(c => { if (T0 > 1.5) glow(g, 280, c[1], 32); lym(g, 280, c[1], 32, c[0], c[0]); if (T0 > 1.5) T(g, 330, c[1] + 5, c[2].split(',')[0], 'start', W8); }); }
      if (k === 'nk') { const on = T0 > 1.5, d = ease(cl((T0 - 3.6) / 1.2)), x = mix(254, 292, ease(cl((T0 - 1.8) / 1.2))); if (d < .3) cell(g, 380, y, 40, { in: '#E9C7D8', nuc: '#8E4A78' }); else ring(12, 8, 38 + d * 12, (p, q, j) => E2(g, 380 + p, y + q, 9 - d * 3, null, ['#E9C7D8', '#D6A9C2'][j % 2], K.ink, 2)); if (on) glow(g, x, y, 30); lym(g, x, y, 30, 'S', 'NK'); T(g, 380, 226, 'Cancer cell', 'middle', W8); }
      tcell(g, 84, y, 36, 'TH', null, true); T(g, 84, 230, 'Activated TH', 'middle', W8); void a; });
    const set = tabs(box, [['itself', 'Itself'], ['mac', 'Macrophages'], ['b', 'B-cells'], ['tc', 'TC and TS'], ['nk', 'NK cells']], v => { k = v; say(r, V[v][0], V[v][1], V[v][2]); run(); }); box.appendChild(r); set('itself');
  };

  /* ---------- a cytotoxic T-cell ---------- */
  const KL = [['TC-cell binds the infected cell', 'خلية <b>TC</b> عرفت الخلية المصابة بمستقبلها <b>المتخصص</b> وارتبطت بيها.'], ['Perforin makes pores', 'بروتين <b>perforin</b> عمل <b>ثقوب</b> في غشاء الخلية.'], ['Lymphatic toxins enter', 'السموم <b>الليمفاوية</b> دخلت، وشغّلت جينات معينة في <b>نواة</b> الخلية المصابة.'], ['The cell is destroyed', 'النواة <b>اتدمرت</b> والخلية ماتت. وخلية TC سليمة وتقدر تكمّل على غيرها.']];
  KIND.killer6 = box => {
    const svg = svgOf(shell(box), '0 0 440 310', 'A cytotoxic T-cell destroys an infected cell'), r = readBox(), cx = 300, cy = 170, R0 = 82;
    const draw = stepper(svg, 440, 310, SKY, KL, r, (g, i, f, u) => { const nx = i === 0 ? mix(20, 146, ease(cl(f * 1.5))) : i === 3 ? mix(146, 96, f) : 146, gone = i === 3 && f > .35;
      if (!gone) { [-90, -20, 40, 110, 180].forEach(a => mhc(g, cx + Math.sin(rad(a)) * R0, cy - Math.cos(rad(a)) * R0, a, .95, true)); E2(g, cx, cy, R0, null, '#F6E0B0', K.ink, 5); const bad = i === 3 ? cl(f * 3) : 0; if (i === 2 && f > .55) E2(g, cx + 22, cy + 4, 38, null, YB, '', 0, { opacity: .75 }); if (bad < .5) { E2(g, cx + 22, cy + 4, 29, null, '#C3A9E2', K.ink, 3); P(g, `M${cx + 6} ${cy + 4}q6 -14 12 0t12 0t8 -4`, '', i === 2 && f > .55 ? PF : TX, 4); } else ring(7, 4, 30, (a, b) => E2(g, cx + 22 + a, cy + 4 + b, 7, null, '#C3A9E2', K.ink, 2)); [[-26, -44], [30, -52], [36, 54], [-22, 50]].forEach((p, j) => vir(g, cx + p[0], cy + p[1], .74, j * 20)); }
      else { const d = (f - .35) / .65; ring(18, 18, R0 + d * 16, (a, b, j) => E2(g, cx + a, cy + b, 13 - d * 4, null, ['#F6E0B0', '#EBD9B8', '#C3A9E2'][j % 3], K.ink, 2.4)); }
      if (i > 0 && !gone) [238, 252, 288, 302].forEach((a, j) => { const e = i > 1 ? 1 : cl(f * 2.2 - .7 - j * .15); if (e <= 0) return; const q = rot(g, cx + Math.sin(rad(a)) * R0, cy - Math.cos(rad(a)) * R0, a, 1); R(q, -6 * e, -7, 12 * e, 14, 0, SKY); R(q, -6 * e - 5, -8, 6, 16, 3, PF, K.ink, 1.8); R(q, 6 * e - 1, -8, 6, 16, 3, PF, K.ink, 1.8); });
      if (i === 1) for (let j = 0; j < 8; j++) { const e = ease(cl(f * 2 - j * .08)); if (e < 1) R(g, mix(nx + 30, 222, e) - 5, mix(cy, cy - 44 + (j % 4) * 29, e) - 4, 11, 7, 3, PF, K.ink, 1.8); }
      if (i === 2) for (let j = 0; j < 9; j++) { const e = ease(cl(f * 1.9 - j * .06)); E2(g, mix(nx + 30, cx + 22 + Math.cos(j * 2.4) * 34, e), mix(cy + (j % 2 ? 42 : -42) * Math.sin(e * 3.1), cy + 4 + Math.sin(j * 2.4) * 34, e), 5, null, '#7DB04A', K.ink, 1.6); }
      tcell(g, nx, cy, 40, 'TC', 90, i > 0 && i < 3); if (i === 0) T(g, cx, 299, 'Infected body cell', 'middle', W8); if (i === 1) T(g, 150, 246, 'Perforin', 'middle', W8); if (i === 2) T(g, 134, 246, 'Lymphatic toxins', 'middle', W8); if (gone) T(g, nx + 4, 240, 'Not harmed', 'middle', W8); void u; });
    const t = timeline(box, 'Find', 'Destroy', 'A cytotoxic T-cell', draw, 14000); box.appendChild(r); t.reset();
  };

  /* ---------- the end of the response ---------- */
  const ST = [['The antigens are destroyed', 'المعركة <b>خلصت</b>. بس الجيش كله لسه شغال وبينتج.'], ['TS-cells bind to the cells', 'خلايا <b>TS</b> بترتبط بمستقبلاتها بخلايا <b>plasma</b> و<b>TH</b> و<b>TC</b>.'], ['Lymphokines stop the response', 'بتفرز <b>lymphokines</b>: إنتاج الأجسام المضادة <b>وقف</b>، وكتير من TH وTC <b>ماتوا</b>.'], ['Some cells are stored', 'شوية خلايا اتخزنوا في <b>الأعضاء الليمفاوية</b>، جاهزين لو العدوى رجعت.']];
  KIND.stop6 = box => {
    const svg = svgOf(shell(box), '0 0 440 330', 'Suppressor T-cells end the immune response'), r = readBox(); const Y = [96, 176, 256];
    const draw = stepper(svg, 440, 330, SKY, ST, r, (g, i, f, u) => { const tt = u * 14, quiet = i > 2 || (i === 2 && f > .5), bind = i < 1 ? 0 : i === 1 ? ease(cl(f * 1.6)) : i === 3 ? 1 - ease(cl(f * 2)) : 1, st = i === 3 ? ease(cl(f * 1.6 - .3)) : 0;
      if (i === 3) { R(g, 262, 62, 164, 236, 60, '#F3D5C3', K.ink, 3.4); R(g, 276, 76, 136, 208, 50, '#FBEADF', '#B98A6A', 2); T(g, 344, 318, 'Lymphoid organ', 'middle', W8); }
      if (!quiet) for (let j = 0; j < 7; j++) { const v = frac(tt * .16 + j / 7); ab(g, 72 - v * 80, Y[0] - 26 + (j % 3) * 18, 1.05, j * 50 + v * 90, YB); }
      Y.forEach((y, a) => { [0, 1, 2].forEach(b => { const x = 116 + b * 58, die = a > 0 && b < 2, x2 = 344 + (a - 1) * 4, keep = b === 2; const z = keep ? st : 0, o = quiet ? (keep ? 1 : a ? (i === 2 ? 1 - cl((f - .5) * 2.4) * .62 : .38 * (1 - f)) : (i === 3 ? 1 - f * .8 : 1)) : 1; if (o < .04) return; const q = el('g', { opacity: n1(o) }, g), X = mix(x, x2, z), YY = mix(y, 116 + a * 64, z); if (!quiet && a) glow(q, X, YY, 21); a === 0 ? plasma(q, X, YY, .6) : lym(q, X, YY, 21, ['', 'TH', 'TC'][a], ['', 'TH', 'TC'][a]); if (die && quiet && i === 2) P(q, `M${X - 12} ${YY - 12}l24 24m0 -24l-24 24`, '', PF, 5); }); });
      if (i > 0 && bind > 0) Y.forEach((y, a) => { const x = mix(480, 308, bind); if (i === 2 && f < .9) chem(g, 282, y, 128, y, tt * .5, 6, LK, true); tcell(g, x, y, 25, 'TS', 270, i === 2); void a; });
      if (i === 0) { P(at(g, 350, 176, 1), 'M-30 2L-10 24L32 -22', '', '#2C9B5E', 11); T(g, 350, 232, 'No antigens', 'middle', W8); } if (i === 2) T(g, 384, 308, 'Lymphokines', 'middle', W8), chem(g, 330, 303, 330, 303, 0, 1, LK, true);
      if (i < 3) [['Plasma', 0], ['TH', 1], ['TC', 2]].forEach(c => T(g, 14, Y[c[1]] + (c[1] ? 5 : 44), c[1] ? c[0] : 'Plasma B-cells', 'start', S13)); });
    const t = timeline(box, 'Victory', 'Calm', 'The end of the immune response', draw, 15000); box.appendChild(r); t.reset();
  };

  /* ---------- a missing type ---------- */
  KIND.miss6 = box => {
    const svg = svgOf(shell(box), '0 0 440 340', 'The immune response when one type of cells is missing'), r = readBox(); if (small) svg.style.setProperty('max-height', '42vh', 'important'); let k = 'none';
    const V = { none: ['All the cells are present', 'both mechanisms work', 'كل حاجة شغالة، والاتنين <b>مترابطين</b>: نفس البداية وفرعين.'], mac: ['No macrophages', 'both mechanisms stop', 'مفيش حد <b>يعرض</b> الأنتيجين، فخلايا TH مش هتشوفه أصلاً.'], TH: ['No helper T-cells', 'both mechanisms stop', 'دي <b>حلقة الوصل</b>. من غيرها لا B ولا TC بيتنشطوا.'], B: ['No B-cells', 'humoral immunity stops', 'مفيش <b>أجسام مضادة</b>. الخلوية لسه شغالة.'], TC: ['No cytotoxic T-cells', 'the infected cells survive', 'الأجسام المضادة موجودة، بس الفيروس <b>جوه الخلايا</b> محدش بيوصله.'], TS: ['No suppressor T-cells', 'the response doesn’t stop', 'المعركة خلصت والجيش <b>لسه بيضرب</b>.'] };
    const run = live(svg, (s, t) => { const c = E.chain(k), g = boxed(s, 440, 340, SKY), line = (x1, y1, x2, y2, on, col) => { P(g, `M${x1} ${y1}L${x2} ${y2}`, '', on ? K.ink : '#B9C4D2', on ? 3.4 : 2.6, on ? {} : { 'stroke-dasharray': '4 7' }); if (on) [0, .5].forEach(o => { const v = frac(t * .7 + o); E2(g, mix(x1, x2, v), mix(y1, y2, v), 5, null, col, K.ink, 1.6); }); };
      const node = (key, x, y, on, fn, name, ty) => { const q = el('g', { opacity: on || key === k ? 1 : .3 }, g); if (key === k) { E2(q, x, y, 27, null, '#fff', PF, 3.4, { 'stroke-dasharray': '7 6' }); P(q, `M${x - 11} ${y - 11}l22 22m0 -22l-22 22`, '', PF, 5); } else fn(q); T(q, x, ty || y + 46, name, 'middle', S13); };
      line(62, 172, 146, 172, c.present, AGC.tri); line(186, 154, 240, 92, c.help && k !== 'B', IL); line(186, 190, 240, 252, c.help && k !== 'TC', MH); line(296, 82, 346, 82, c.antibodies, YB); line(296, 262, 346, 262, c.killing, PF);
      node('mac', 50, 172, true, q => mac(q, 50, 172, .72, t * 8), 'Macrophage', 222); node('TH', 166, 172, c.help, q => { if (c.help) glow(q, 166, 172, 25); lym(q, 166, 172, 25, 'TH', 'TH'); }, 'Helper', 222); node('B', 268, 82, c.antibodies, q => lym(q, 268, 82, 26, 'B', 'B'), 'B-cell', 130); node('TC', 268, 262, c.killing, q => lym(q, 268, 262, 26, 'TC', 'TC'), 'Killer', 310);
      const on = c.stop !== null; node('TS', 330, 172, on, q => lym(q, 330, 172, 24, 'TS', 'TS'), 'Suppressor', 214); if (c.stop && c.antibodies) { P(g, 'M322 146L306 114', '', LK, 3.4); P(g, 'M297 118L315 109', '', LK, 4.6); } if (c.stop && c.killing) { P(g, 'M318 222L300 240', '', LK, 3.4); P(g, 'M292 232L308 248', '', LK, 4.6); }
      const out = (y, ok, f1) => { E2(g, 386, y, 38, null, ok ? YES : NO, K.ink, 3); if (ok) f1(); else P(g, `M${372} ${y - 14}l28 28m0 -28l-28 28`, '', PF, 7); }; out(82, c.antibodies, () => [[-14, -8, 20], [14, -10, -30], [0, 16, 160]].forEach(p => ab(g, 386 + p[0], 82 + p[1], 1.2, p[2] + Math.sin(t * 2) * 8, YB))); T(g, 386, 136, 'Antibodies', 'middle', S13); out(262, c.killing, () => { ring(9, 4, 24, (a, b, j) => E2(g, 386 + a, 262 + b, 6, null, ['#F6E0B0', '#C3A9E2'][j % 2], K.ink, 1.8)); }); T(g, 380, 316, 'Killing of the|'.split('|')[0], 'middle', S13); T(g, 380, 331, 'infected cells', 'middle', S13);
      T(g, 14, 32, c.antibodies && c.killing ? 'Both mechanisms' : c.antibodies ? 'Humoral only' : c.killing ? 'Cellular only' : 'No acquired response', 'start', W8); if (k === 'TS') pill(g, 14, 290, 150, 'It doesn’t stop', NO, 34); });
    const set = tabs(box, [['none', 'None'], ['mac', 'Macrophages'], ['TH', 'TH'], ['B', 'B'], ['TC', 'TC'], ['TS', 'TS']], v => { k = v; say(r, V[v][0], V[v][1], V[v][2]); run(); }); box.insertBefore(h('<div class="bk-bar"><span class="en" style="font-weight:700">Which type is missing?</span></div>'), box.lastElementChild); box.appendChild(r); set('none');
  };

  SETS.hc6 = { ask: 'Humoral, cellular or both?', bins: [['h', 'Humoral'], ['c', 'Cellular'], ['b', 'Both']], why: { h: 'الخلطية: خلايا <b>B</b> وأجسام مضادة، في سوائل الجسم.', c: 'الخلوية: خلايا <b>T</b> بنفسها.', b: 'موجودة في <b>الاتنين</b>.' }, items: () => [['It produces antibodies', 'h'], ['Cytotoxic T-cells destroy the infected cells', 'c'], ['Macrophages present the antigen', 'b'], ['Against the toxins in blood plasma and lymph', 'h'], ['Helper T-cells are activated', 'b'], ['Perforin is secreted', 'c'], ['Plasma cells are formed', 'h'], ['Against transplanted organs', 'c']] };
  SETS.chem6 = { ask: 'Which substance?', bins: [['i', 'Interleukins'], ['c', 'Cytokines'], ['p', 'Perforin'], ['t', 'Lymphatic toxins'], ['l', 'Lymphokines']], why: { i: '<b>interleukins</b>: TH بتنشّط نفسها.', c: '<b>cytokines</b>: من TH لباقي الخلايا.', p: '<b>perforin</b>: بيثقب.', t: '<b>السموم الليمفاوية</b>: على جينات النواة.', l: '<b>lymphokines</b>: من TS، بتوقّف.' }, items: () => [['Perforates the membrane of the infected cell', 'p'], ['Suppresses or stops the immune response', 'l'], ['Makes the TH-cells divide and form a clone', 'i'], ['Attracts macrophages to the site of infection', 'c'], ['Activates certain genes in the nucleus of the infected cell', 't'], ['Activates the natural killer cells', 'c'], ['Secreted by suppressor T-cells', 'l']] };
  SETS.who6 = { ask: 'Which T-cell?', bins: [['h', 'TH'], ['c', 'TC'], ['s', 'TS']], why: { h: 'المساعدة <b>TH</b>: بتنشّط.', c: 'القاتلة <b>TC</b>: بتدمر.', s: 'المثبطة <b>TS</b>: بتوقّف.' }, items: () => [['Binds to the antigen-MHC complex on the macrophage', 'h'], ['Attacks cancer cells', 'c'], ['Binds to plasma B-cells after the antigens are destroyed', 's'], ['Activates both mechanisms', 'h'], ['Secretes perforin', 'c'], ['Without it, the response doesn’t stop', 's']] };
  window.AcquiredKit = { mhc, rec, plasma, tcell, glow, macP, frag };
})();
