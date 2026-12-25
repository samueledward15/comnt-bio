/* Comnt Bio Kit · the neuro-muscular junction. Widgets (needs muscle-kit.js, nmj-engine.js):
   data-bk="volt"     measure the potential difference of the muscle fiber membrane
   data-bk="nmj"      the nerve impulse crosses the synapse, step by step
   data-bk="pulse"    charges, graph and sarcomere on one time slider
   data-bk="fault"    break one link of the chain: predict, then watch
   data-bk="inorder"  put the events in order */
(function () {
  'use strict';
  const { KIND, el, h, calm } = window.BioKit, { K, svgOf, text, shell, tabs, SETS } = window.HormoneKit, { lead } = window.SupportKit, E = window.NmjEngine, I = window.ComntIcons, M = window.MuscleKit, { P, readBox, say, slider, sarco, leadL } = M;
  const n1 = v => (+v).toFixed(1), cl = x => Math.max(0, Math.min(1, x)), ease = u => u * u * (3 - 2 * u), mix = (a, b, u) => a + (b - a) * u, W6 = 'font-weight:600;opacity:.75';
  const CLEFT = '#FFFBF3', NRV = '#F6D65B', NRV2 = '#FCEFB8', NRVD = '#D9B02F', MUS = '#F1A79C', MUSD = '#DC8176', MEM = '#9C3F3A', CHO = '#7A5AA8', ACE = '#E2679A', CA = '#2C9B5E', NA = '#2F86C9', ENZ = '#E08A2C', PLUS = '#C2453B', MINUS = '#2D5C9E';
  const sign = (g, x, y, v, r) => { r = r || 6.5; el('circle', { cx: n1(x), cy: n1(y), r, fill: v > 0 ? PLUS : MINUS, stroke: '#fff', 'stroke-width': 1.4 }, g); P(g, `M${n1(x - r * .5)} ${n1(y)}h${n1(r)}` + (v > 0 ? `M${n1(x)} ${n1(y - r * .5)}v${n1(r)}` : ''), '', '#fff', 1.9); };
  const ion = (g, x, y, c, r, o) => { if (o === 0) return; el('circle', { cx: n1(x), cy: n1(y), r, fill: c, stroke: K.ink, 'stroke-width': 1.6, opacity: o == null ? 1 : o }, g); el('circle', { cx: n1(x - r * .3), cy: n1(y - r * .35), r: r * .26, fill: '#fff', opacity: o == null ? .8 : o * .8 }, g); };
  const bit = (g, x, y, c, r) => el('circle', { cx: n1(x), cy: n1(y), r: r || 3.7, fill: c, stroke: '#fff', 'stroke-width': 1 }, g);
  const ach = (g, x, y) => { P(g, `M${n1(x - 3.4)} ${n1(y)}h6.8`, '', '#fff', 12); bit(g, x - 3.6, y, CHO, 4.7); bit(g, x + 3.6, y, ACE, 4.7); };

  /* ---------- the junction; T = 0–7 runs through the steps of the engine ---------- */
  const RX = [142, 210, 278], FX = [176, 244], FL = 214, VX = [138, 210, 282], KB = 166;
  const KNOB = `M186 -12C186 30 104 34 90 88C82 128 104 ${KB} 150 ${KB}H270C316 ${KB} 338 128 330 88C316 34 234 30 234 -12Z`;
  const FLOOR = (() => { let d = 'M-12 96H34C62 96 50 132 60 164C70 198 90 ' + FL + ' 116 ' + FL; FX.forEach(x => { d += `H${x - 9}C${x - 3} ${FL} ${x - 5} ${FL + 10} ${x - 5} ${FL + 16}V${FL + 24}A5 5 0 0 0 ${x + 5} ${FL + 24}V${FL + 16}C${x + 5} ${FL + 10} ${x + 3} ${FL} ${x + 9} ${FL}`; }); return d + 'H304C330 ' + FL + ' 350 198 360 164C370 132 358 96 386 96H432'; })();
  function junction(svg, T, o) {
    o = o || {}; const R = E.run(o.fault), p = i => ease(cl(T - i + 1)), q = (i, a, b) => ease(cl((T - i + 1 - a) / (b - a))), g = el('g', {}, svg);
    const caIn = R.calcium ? p(2) : 0, burst = R.calcium ? p(3) : 0, fly = R.released ? p(4) : 0, naIn = R.sodium ? p(5) : 0, clean = R.cleaned ? p(6) : 0, back = R.cleaned ? p(7) : 0, act = R.contracts ? ease(cl((naIn - .55) / .45)) * (1 - back) : 0, dep = R.sodium && naIn > .6 && back < .5;
    el('rect', { x: -5, y: -5, width: 430, height: 290, fill: CLEFT }, g);
    // muscle fiber
    P(g, FLOOR + 'V290H-12Z', MUS); [262, 272].forEach((y, i) => el('rect', { x: -10, y, width: 440, height: 20, fill: MUSD, opacity: i ? .5 : .35 }, g)); P(g, FLOOR, '', K.ink, 7.5); P(g, FLOOR, '', MEM, 4);
    // nerve ending
    P(g, KNOB, NRV2, K.ink, 8); P(g, 'M200 -12C202 40 118 46 104 92C98 122 114 150 150 152', '', '#FFF8DC', 9); P(g, KNOB, '', NRV, 4.4);
    P(g, 'M214 8C216 26 206 32 196 44', '', NRVD, 2, { opacity: .6 });
    [[262, 74, -28], [158, 74, 28]].forEach(m => { const c = el('g', { transform: `translate(${m[0]} ${m[1]}) rotate(${m[2]})` }, g); el('ellipse', { rx: 21, ry: 11, fill: '#E9A46B', stroke: '#8A5530', 'stroke-width': 2.2 }, c); P(c, 'M-14 -3C-10 7 -8 7 -5 -5C-2 7 1 7 4 -5C7 7 10 6 14 -3', '', '#8A5530', 2); });
    // impulse
    const im = cl(T); if (T > 0 && T < 1) { const y = mix(-20, 120, ease(im)); el('ellipse', { cx: 210, cy: y, rx: mix(16, 74, cl((y - 10) / 90)), ry: 17, fill: '#F29A2E', opacity: .55 }, g); P(g, `M210 ${n1(y - 26)}v30m-9 -10l9 11l9 -11`, '', '#C2601A', 5); }
    // calcium channels and ions
    const open = R.calcium ? cl(Math.min(caIn * 5, (3.2 - T) * 5)) : 0; [[89, 98, 1], [331, 98, -1]].forEach((c, s) => { const k = el('g', { transform: `translate(${c[0]} ${c[1]}) rotate(${s ? -8 : 8})` }, g); [-1, 1].forEach(v => el('rect', { x: -10, y: n1(v < 0 ? -15 - open * 3.5 : 1 + open * 3.5), width: 20, height: 14, rx: 5.5, fill: '#7CC68F', stroke: K.ink, 'stroke-width': 2.4 }, k)); if (o.fault === 'noCa') { P(k, 'M-9 -9L9 9M9 -9L-9 9', '', '#fff', 8); P(k, 'M-9 -9L9 9M9 -9L-9 9', '', '#D82B35', 4.4); } });
    [[18, 42], [42, 58], [66, 66], [62, 40], [84, 34]].forEach((c, i) => [0, 1].forEach(s => { const u = i < 4 ? q(2, i * .13, .55 + i * .13) * (R.calcium ? 1 : 0) : 0, m = cl(u * 2), e = cl(u * 2 - 1), xi = mix(mix(c[0], 88, m), [112, 160, 188, 174][i] || 110, e), y = mix(mix(c[1], 98, m), [138, 142, 146, 88][i] || 120, e); ion(g, s ? 420 - xi : xi, y, CA, 6.2, 1 - back * (u > 0 ? 1 : 0)); }));
    // vesicles
    [[174, 112], [210, 84], [246, 112], [122, 112], [298, 112]].forEach(c => { el('circle', { cx: c[0], cy: c[1], r: 13, fill: '#fff', stroke: '#6A4C93', 'stroke-width': 2.6 }, g); if (o.fault !== 'empty') [[-4, -4], [4, -3], [-3, 5], [5, 5]].forEach(d => ach(el('g', { transform: `translate(${c[0] + d[0]} ${c[1] + d[1]}) scale(.58)` }, g), 0, 0)); });
    VX.forEach((x, i) => { const u = q(3, i * .06, .45 + i * .06) * (R.calcium ? 1 : 0), re = back, y = mix(mix(140, KB - 9, cl(u)), 140, re), opn = u > .92 && re < .3; if (opn) { P(g, `M${x - 11} ${KB}C${x - 6} ${KB} ${x - 15} ${KB - 7} ${x - 14} ${KB - 14}A14.5 14.5 0 0 1 ${x + 14} ${KB - 14}C${x + 15} ${KB - 7} ${x + 6} ${KB} ${x + 11} ${KB}V${KB + 7}H${x - 11}Z`, CLEFT); P(g, `M${x - 13} ${KB}C${x - 6} ${KB} ${x - 15} ${KB - 7} ${x - 14} ${KB - 14}A14.5 14.5 0 0 1 ${x + 14} ${KB - 14}C${x + 15} ${KB - 7} ${x + 6} ${KB} ${x + 13} ${KB}`, '', '#6A4C93', 3); } else el('circle', { cx: x, cy: n1(y), r: 14, fill: '#fff', stroke: '#6A4C93', 'stroke-width': 2.8 }, g); if (back > .6 && o.fault !== 'empty') [[-1, -7], [-1, 1], [1, 9]].forEach(d => ach(el('g', { transform: `translate(${x + d[0]} ${n1(y + d[1])}) scale(.8)` }, g), 0, 0)); });
    // receptors
    const ro = R.sodium ? cl(Math.min(naIn * 6, (6.4 - T) * 4)) : 0; RX.forEach(x => { [-1, 1].forEach(s => P(g, `M${n1(x + s * (1.5 + ro * 3.5))} ${FL - 9}C${n1(x + s * (13 + ro * 3))} ${FL - 13} ${n1(x + s * (15 + ro * 3))} ${FL + 1} ${n1(x + s * (11 + ro * 3))} ${FL + 5}C${n1(x + s * (13 + ro * 3))} ${FL + 13} ${n1(x + s * (7 + ro * 3))} ${FL + 18} ${n1(x + s * (1.5 + ro * 3.5))} ${FL + 15}Z`, '#B5695A', K.ink, 2.2)); if (o.fault === 'block') { el('rect', { x: x - 17, y: FL - 20, width: 34, height: 11, rx: 4, fill: '#22375C', stroke: '#fff', 'stroke-width': 1.6 }, g); } if (o.fault === 'noNa') { P(g, `M${x - 6} ${FL - 2}l12 12m0 -12l-12 12`, '', '#fff', 6.6); P(g, `M${x - 6} ${FL - 2}l12 12m0 -12l-12 12`, '', '#D82B35', 3.6); } });
    // enzyme
    FX.forEach(x => { const y = FL - 8; if (o.fault === 'noChE') return; P(g, `M${x} ${y}L${x - 5.5} ${y - 9}A10.500 10.500 0 1 0 ${x + 5.5} ${y - 9}Z`, ENZ, K.ink, 2); });
    // acetylcholine: vesicle → cleft → receptor → enzyme → choline and acetic acid
    VX.forEach((x, i) => { for (let j = 0; j < 3; j++) { const hurry = q(3, i * .06, .45 + i * .06); if (R.released === false || hurry < .5 || (T < 2.01)) { if (o.fault !== 'empty' && back < .6) { const y = mix(140, KB - 9, R.calcium ? hurry : 0); ach(el('g', { transform: `translate(${x + [-1, -1, 1][j]} ${n1(y + [-7, 1, 9][j])}) scale(.8)` }, g), 0, 0); } continue; }
      const out = q(3, .5 + j * .06, .85 + j * .07), on = j < 2 && R.bound, rx = RX[i] + (j ? 9.5 : -9.5), mx = x + [-13, 13, 0][j], my = [186, 188, 178][j], fx = on ? rx : (o.fault === 'block' && j < 2 ? RX[i] + (j ? 12 : -12) : mx + [0, 0, (i - 1) * 34 + (i === 1 ? 34 : 0)][j]), fy = on ? FL - 17 : o.fault === 'block' && j < 2 ? 186 : [0, 0, 186][j] || 188; let X = mix(mix(x, mx, out), fx, fly), Y = mix(mix(KB - 9 + [-3, -2, 6][j], my, out), fy, fly);
      if (!clean) { ach(g, X, Y); continue; } const z = FX[i === 2 || (i === 1 && j) ? 1 : 0], a = q(6, .05 + j * .1, .5 + j * .1), b = q(6, .5 + j * .1, .8 + j * .1); if (b === 0) { ach(g, mix(X, z, a), mix(Y, FL - 18, a)); continue; } const s = z < 210 ? -1 : 1, cx = mix(z, VX[i] + (j - 1) * 13, b), cy = mix(FL - 18, 182, b); if (back < .55) bit(g, mix(cx, VX[i], cl(back * 2)), mix(cy, 144, cl(back * 2)), CHO, 5); if (back < .9) bit(g, mix(z, 210 + s * (92 + ((i + j) % 3) * 16), b) + s * back * 40, mix(FL - 18, 198 - ((i + j) % 3) * 11, b) - back * 30, ACE, 5); } });
    // sodium
    for (let i = 0; i < 10; i++) { const k = i % 4, u = q(5, .1 + (i >> 2) * .16, .55 + (i >> 2) * .16) * (R.sodium ? 1 : 0), x0 = [88, 104, 196, 316, 332, 224, 120, 300, 158, 262][i], y0 = [172, 194, 190, 194, 172, 190, 182, 182, 184, 184][i], rx = RX[[0, 0, 1, 2, 2, 1, 0, 2, 1, 1][i]], m = cl(u * 2), e = cl(u * 2 - 1), xi = rx + [-15, 1, -13, 0, 15, 12, 14, -15, 0, 24][i], yi = 246 - (i % 2 ? 0 : 7); const X = mix(mix(x0, rx, m), xi, e), Y = mix(mix(y0, FL - 8, m), yi, e); if (back > 0 && u > 0) { ion(g, X, Y, NA, 5.6, 1 - cl(back * 2)); ion(g, x0, y0, NA, 5.6, cl(back * 2 - 1)); } else ion(g, X, Y, NA, 5.6); }
    // charges on the shoulders of the muscle fiber
    [10, 26].forEach(x => [x, 420 - x].forEach(X => { sign(g, X, 113, dep ? 1 : -1, 6); if (o.outer !== false) sign(g, X, 80, dep ? -1 : 1, 6); }));
    // the muscle below
    const c = act, G = 52; el('rect', { x: -5, y: 284, width: 430, height: 66, fill: '#fff' }, g); P(g, 'M-5 284H425', '', K.ink, 3); M.shade(el('g', {}, g), 132, 298, 34, .98, c, { lim: 116 }); text(g, 262, 311, c > .5 ? 'Contracted' : 'Relaxed', 'start', 'font-size:17px;fill:' + (c > .5 ? '#C2453B' : K.ink)); text(g, 262, 330, dep ? 'Depolarization' : 'Polarization', 'start', W6 + ';font-size:14.5px');
    return { act, dep };
  }
  const ST = [
    ['Rest state', 'polarization', 'مفيش أوامر. الأستيل كولين متخزّن في <b>الحويصلات</b>، والعضلة مرتخية.'],
    ['The nerve impulse arrives', 'from the brain or the spinal cord', 'الأمر وصل لنهاية <b>العصب الحركي</b>.'],
    ['Calcium enters the nerve ending', 'Ca²⁺', 'قنوات <b>الكالسيوم</b> فتحت، فالكالسيوم دخل جوه <b>العصب</b>.'],
    ['The vesicles burst', 'acetylcholine is released', 'الكالسيوم خلّى الحويصلات <b>تنفجر</b> ويخرج منها <b>الأستيل كولين</b>.'],
    ['It crosses the synaptic cleft', 'acetylcholine binds to the receptors', 'عدّى <b>الشق التشابكي</b> ومسك في المستقبلات اللي على <b>غشاء الليفة</b>.'],
    ['Sodium enters the muscle fiber', 'depolarization', '<b>الصوديوم</b> دخل بسرعة، فالشحنات <b>اتعكست</b> والعضلة انقبضت.'],
    ['Cholinesterase cleans the cleft', 'acetylcholine → choline + acetic acid', 'الإنزيم كسّر الأستيل كولين لـ <b>كولين</b> و<b>حمض خليك</b>، فتأثيره وقف.'],
    ['Back to the rest state', 'repolarization', 'الشحنات رجعت زي الأول، العضلة <b>ارتخت</b>، والمكان جاهز لأمر جديد.']];
  const tag = (svg, x, y, t, c, w) => { el('rect', { x: x - w / 2, y: y - 12, width: w, height: 24, rx: 12, fill: '#fff', stroke: K.ink, 'stroke-width': 2 }, svg); if (c) el('circle', { cx: x - w / 2 + 14, cy: y, r: 5, fill: c }, svg); text(svg, x + (c ? 9 : 0), y + 5, t, 'middle', 'font-size:14.5px'); };
  const LAB = [svg => { lead(svg, 218, 78, 304, 14, 'Vesicle'); leadL(svg, 134, 226, 88, 262, 'Receptor'); lead(svg, 246, 204, 292, 262, 'Enzyme'); text(svg, 10, 18, 'Nerve ending', 'start', 'font-size:15px'); }, null, svg => tag(svg, 40, 16, 'Ca²⁺', CA, 66), svg => { tag(svg, 210, 268, 'Acetylcholine', CLEFT, 156); ach(svg, 147, 268); }, svg => tag(svg, 210, 268, 'Acetylcholine on its receptors', null, 230), svg => tag(svg, 362, 262, 'Na⁺', NA, 60), svg => { tag(svg, 150, 268, 'Choline', CHO, 92); tag(svg, 268, 268, 'Acetic acid', ACE, 118); }, null];
  const glide = (svg, from, to, ms, draw, done) => { if (calm) { draw(to); done(); return; } let t0 = 0; const f = n => { if (!svg.isConnected || svg.dataset.run !== id) return; t0 = t0 || n; const u = cl((n - t0) / ms); draw(mix(from, to, u)); if (u < 1) requestAnimationFrame(f); else done(); }, id = svg.dataset.run = Math.random().toString(36); requestAnimationFrame(f); };
  window.NmjKit = { junction, sign, ion, ach, tag, glide };
  KIND.nmj = box => {
    const svg = svgOf(shell(box), '0 0 420 340', 'The neuro-muscular junction'), ctl = box.appendChild(h('<div class="bk-bar"></div>')), r = box.appendChild(readBox()); let i = 0;
    const draw = T => { svg.textContent = ''; junction(svg, T); }, bar = b => { ctl.innerHTML = `<button type="button" class="bk-pill" data-d="-1"${i && !b ? '' : ' disabled style="opacity:.4"'}>Back</button><button type="button" class="bk-pill bk-pill--go" data-d="1"${b ? ' disabled' : ''}>${i < 7 ? (i ? 'Next' : 'Send the impulse') : I.line('replay') + ' Again'}</button>`; };
    const rest = () => { draw(i); if (LAB[i]) LAB[i](svg); bar(); say(r, i + '. ' + ST[i][0], ST[i][1], ST[i][2]); if (!i) r.querySelector('.v').textContent = ST[0][0]; };
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = +b.dataset.d; if (d > 0 && i < 7) { i++; bar(true); say(r, i + '. ' + ST[i][0], ST[i][1], ST[i][2]); glide(svg, i - 1, i, 1900, draw, rest); } else { i = d > 0 ? 0 : i - 1; rest(); } }); rest();
  };

  /* ---------- break one link ---------- */
  const FA = {
    noCa: ['No calcium enters', 'الحويصلات محتاجة <b>الكالسيوم</b> عشان تنفجر. من غيره الأستيل كولين محبوس جوه العصب.'],
    block: ['Receptors blocked', 'الأستيل كولين <b>خرج</b> عادي، بس السم قافل <b>المستقبلات</b>. الرسالة وصلت ومحدش استلمها.'],
    noNa: ['No sodium enters', 'من غير دخول <b>الصوديوم</b> الشحنات مابتتعكسش: الغشاء فاضل مستقطب، فمفيش انقباض.'],
    noChE: ['No cholinesterase', 'الأستيل كولين <b>مابيتكسرش</b>، فبيفضل ماسك في المستقبلات والعضلة تفضل <b>منقبضة</b>.']
  };
  const RES = { normal: 'Contracts, then relaxes', none: 'Does not contract', stuck: 'Stays contracted' };
  KIND.fault = box => {
    const svg = svgOf(shell(box), '0 0 420 340', 'What if one step fails?'), seen = {}; let k, ctl, r;
    const paint = () => { const s = seen[k]; svg.textContent = ''; junction(svg, s ? 7 : 0, { fault: k }); r.hidden = !s; if (!s) { ctl.innerHTML = `<p class="bk-ask">A nerve impulse arrives. The muscle:</p><div class="bk-opts bk-opts--3">${['normal', 'none', 'stuck'].map(x => `<button type="button" class="bk-pill" data-v="${x}">${RES[x]}</button>`).join('')}</div>`; return; } const R = E.run(k).result; ctl.innerHTML = `<p class="bk-ask">${s === R ? 'You called it!' : 'Not what you expected? Read why:'}</p><div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-v="${s}">${I.line('replay')} Watch again</button></div>`; say(r, RES[R], '', FA[k][1]); };
    const set = tabs(box, Object.keys(FA).map(x => [x, FA[x][0]]), x => { k = x; if (!ctl) return; svg.dataset.run = ''; paint(); }); ctl = box.appendChild(h('<div></div>')); r = box.appendChild(readBox());
    ctl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const me = k, v = b.dataset.v; ctl.querySelectorAll('button').forEach(q => { q.disabled = true; }); r.hidden = true; glide(svg, 0, 7, 7000, T => { svg.textContent = ''; junction(svg, T, { fault: me }); }, () => { if (me !== k) return; seen[me] = v; paint(); }); }); set('noCa');
  };

  /* ---------- the voltmeter ---------- */
  const VT = { out: ['Both probes outside', '0', 'السنّين على <b>نفس الناحية</b>، فمفيش فرق: صفر.'], in: ['One probe inside', '−70', 'بره موجب وجوه سالب: <b>فرق جهد</b> 70، والسالب معناه إن <b>جوه</b> هو السالب. ده <b>الاستقطاب</b>.'], stim: ['Inside, impulse arrives', '+32', 'الصوديوم دخل فجوه بقى <b>موجب</b>. اتعكست! ده <b>زوال الاستقطاب</b>.'] };
  KIND.volt = box => {
    const svg = svgOf(shell(box), '0 0 420 318', 'Measuring the potential difference of a muscle fiber membrane'), r = readBox(); let v = 0;
    const draw = (k, V) => { svg.textContent = ''; const stim = k === 'stim' && V > 0, y0 = 206, R = 50;
      // fiber
      P(svg, `M-10 ${y0 - R}H352A20 ${R} 0 0 1 352 ${y0 + R}H-10Z`, '#EE9A8E', K.ink, 3.4); P(svg, `M-10 ${y0 + 18}H370Q366 ${y0 + R - 3} 352 ${y0 + R - 2}H-10Z`, '#CF6F66', '', 0, { opacity: .7 }); P(svg, `M-10 ${y0 - R + 13}H340`, '', '#FAD0C8', 5); el('ellipse', { cx: 352, cy: y0, rx: 20, ry: R, fill: '#FBE6DC', stroke: K.ink, 'stroke-width': 3.2 }, svg); [[-6, -26], [6, -20], [-8, 0], [6, 4], [-4, 24], [7, 26]].forEach(d => el('ellipse', { cx: 352 + d[0], cy: y0 + d[1], rx: 4, ry: 8, fill: '#C9625A', stroke: '#7D1C28', 'stroke-width': 1.4 }, svg));
      // cut window that shows the inside
      P(svg, `M40 ${y0 - R}H300V${y0 + 4}H40Z`, '#FBE6DC'); P(svg, `M40 ${y0 - R}V${y0 + 4}H300V${y0 - R}`, '', K.ink, 2.4); P(svg, `M38 ${y0 - R}H302`, '', K.ink, 9); P(svg, `M38 ${y0 - R}H302`, '', '#9C3F3A', 5);
      for (let i = 0; i < 8; i++) { const x = 58 + i * 32; sign(svg, x, y0 - R - 17, stim ? -1 : 1, 7.5); sign(svg, x, y0 - R + 18, stim ? 1 : -1, 7.5); } 
      // meter
      const mx = 210, my = 74; el('rect', { x: mx - 82, y: 6, width: 164, height: 92, rx: 16, fill: '#22375C' }, svg); P(svg, `M${mx - 66} ${my + 4}A66 60 0 0 1 ${mx + 66} ${my + 4}Z`, '#fff'); const an = u => Math.PI * (1 - (u + 85) / 140), pt = (u, q) => [mx + Math.cos(an(u)) * q, my + 2 - Math.sin(an(u)) * q * .9]; [-70, -35, 0, 40].forEach(u => { const a = pt(u, 65), b = pt(u, 59), c = pt(u, 49); P(svg, `M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}`, '', K.ink, 2.6); if (u !== -35) text(svg, n1(c[0] - (u > 0 ? 4 : u ? -3 : 0)), n1(c[1] + 4), u === -70 ? '−70' : u === 40 ? '+40' : '0', 'middle', 'font-size:11.5px'); }); const a = pt(V, 36); P(svg, `M${mx} ${my + 2}L${n1(a[0])} ${n1(a[1])}`, '', '#D82B35', 3.6); el('circle', { cx: mx, cy: my + 2, r: 6, fill: K.ink }, svg); text(svg, mx, 93, 'mV', 'middle', 'fill:#fff;font-size:13px');
      // probes
      const probe = (x, y, c, d) => { P(svg, d, '', K.ink, 6); P(svg, d, '', c, 3.2); P(svg, `M${x} ${y - 32}V${y}`, '', K.ink, 9.5); P(svg, `M${x} ${y - 32}V${y - 11}`, '', c, 5.6); P(svg, `M${x} ${y - 9}V${y}`, '', '#E9EDF3', 4); };
      probe(106, y0 - R - 6, '#3E4F6E', `M128 70C96 72 104 92 106 ${y0 - R - 38}`); const iy = k === 'out' ? y0 - R - 6 : y0 - 8; probe(266, iy, '#D82B35', `M292 70C322 72 ${k === 'out' ? '276 92' : '276 100'} 266 ${iy - 32}`);
      text(svg, 12, 20, 'Outside', 'start', W6); text(svg, 60, y0 - 6, 'Inside', 'start', W6); text(svg, 150, 292, 'Muscle fiber'); };
    let k = 'out'; const set = tabs(box, [['out', 'Both outside'], ['in', 'One inside'], ['stim', 'Impulse arrives']], q => { const to = E.meter(q === 'out' ? 'out' : 'in', q === 'stim'), from = q === 'stim' ? E.meter('in') : v; k = q; v = to; glide(svg, from, to, 700, V => draw(q, V), () => {}); if (calm || from === to) draw(q, to); say(r, VT[q][1] + ' mV', VT[q][0], VT[q][2]); }); box.appendChild(r); set('out');
  };

  /* ---------- one time slider: charges, graph, sarcomere ---------- */
  KIND.pulse = box => {
    const svg = svgOf(shell(box), '0 0 420 352', 'Charges, graph and sarcomere over time'), X = t => 58 + t * 3.44, Y = v => 88 - v * 1.02; let rg, r, t = 0, play = 0;
    const curve = (f, a, b) => { let d = ''; for (let q = a; q <= b + .01; q += 1) d += (d ? 'L' : 'M') + n1(X(q)) + ' ' + n1(Y(f(Math.min(q, b)))); return d; };
    const draw = () => { svg.textContent = ''; const nv = E.nerve(t), mv = E.muscle(t), N = E.charge(nv), U = E.charge(mv), c = E.squeeze(t); el('rect', { x: 58, y: 30, width: 350, height: 144, rx: 0, fill: '#fff' }, svg); P(svg, `M58 ${Y(0)}H408`, '', '#9AA6BC', 2, { 'stroke-dasharray': '5 7' }); P(svg, 'M58 26V176H410', '', K.ink, 3); [[40, '+40'], [0, '0'], [-70, '−70']].forEach(q => { text(svg, 50, Y(q[0]) + 5, q[1], 'end', 'font-size:14px'); P(svg, `M53 ${Y(q[0])}h5`, '', K.ink, 2.4); }); text(svg, 408, 194, 'Time', 'end', W6 + ';font-size:14px'); text(svg, 8, 16, 'Potential difference (mV)', 'start', W6 + ';font-size:14px'); [['Nerve', '#D8574C', 292], ['Muscle', '#2F86C9', 292]].forEach((q, i) => { P(svg, `M300 ${44 + i * 20}h24`, '', q[1], 5); text(svg, 332, 49 + i * 20, q[0], 'start', 'font-size:15px'); });
      [[E.nerve, '#D8574C', nv], [E.muscle, '#2F86C9', mv]].forEach(q => { P(svg, curve(q[0], 0, 100), '', q[1], 3, { opacity: .22 }); if (t > 0) P(svg, curve(q[0], 0, t), '', q[1], 5); }); [[nv, '#D8574C'], [mv, '#2F86C9']].forEach(q => el('circle', { cx: n1(X(t)), cy: n1(Y(q[0])), r: 6.5, fill: q[1], stroke: '#fff', 'stroke-width': 2.4 }, svg));
      // synapse
      const bx = 86; P(svg, `M${bx - 15} 204C${bx - 15} 226 ${bx - 56} 226 ${bx - 56} 250C${bx - 56} 272 ${bx - 34} 278 ${bx} 278C${bx + 34} 278 ${bx + 56} 272 ${bx + 56} 250C${bx + 56} 226 ${bx + 15} 226 ${bx + 15} 204Z`, nv > 0 ? '#F8C46A' : NRV2, K.ink, 3.2); P(svg, `M14 306H158A9 18 0 0 1 158 342H14A9 18 0 0 1 14 306Z`, mv > 0 ? '#E8776C' : '#F1A79C', K.ink, 3.2); for (let i = 0; i < 5; i++) { const x = bx - 36 + i * 18; sign(svg, x, 268 - (i === 0 || i === 4 ? 4 : 0), N.inside, 5.6); sign(svg, x, 286, N.outside, 5.6); sign(svg, x, 299, U.outside, 5.6); sign(svg, x, 317, U.inside, 5.6); } text(svg, bx, 246, 'Nerve', 'middle', 'font-size:14px'); text(svg, bx, 337, 'Muscle', 'middle', 'font-size:14px');
      sarco(svg, 292, 262, 1.02, c, { gap: 21, lim: 116 }); text(svg, 292, 334, c > .5 ? 'Contracted' : 'Relaxed', 'middle', 'fill:' + (c > .5 ? '#C2453B' : K.ink)); };
    const talk = () => { const n = E.nerve(t) > 0, m = E.muscle(t) > 0, c = E.squeeze(t); t < 12 ? say(r, 'Rest', 'both membranes polarized', 'قبل ما الأمر يوصل: بره موجب وجوه سالب في الاتنين.') : t < 26 ? say(r, n ? 'The nerve is depolarized' : 'The impulse arrives', 'the muscle is still polarized', 'العصب <b>الأول</b>. العضلة لسه ماحستش بحاجة.') : m ? say(r, 'The muscle is depolarized', 'the nerve is polarized again', 'العصب <b>خلّص ورجع</b>، والدور على العضلة. جوه الليفة بقى <b>موجب</b>.') : t < 48 ? say(r, 'Crossing the synapse', 'acetylcholine is on its way', 'الرسالة بتعدّي <b>الشق</b> كيميائيًا، عشان كده فيه <b>تأخير</b> بين المنحنيين.') : t < 92 ? say(r, 'Repolarization', 'cholinesterase did its job', 'الشحنات رجعت لأصلها، والعضلة <b>بترتخي</b>.') : say(r, 'Rest again', 'ready for a new impulse', 'كله رجع زي الأول، وجاهز للأمر اللي بعده.'); };
    rg = slider(box, 'Start', 'End', 'Time', { min: 0, max: 100, value: 0 }); const ctl = box.appendChild(h(`<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go">${I.line('play')} Play</button></div>`)); r = box.appendChild(readBox()); const go = () => { draw(); talk(); };
    rg.addEventListener('input', () => { svg.dataset.run = ''; t = +rg.value; go(); }); ctl.addEventListener('click', e => { if (!e.target.closest('button')) return; glide(svg, 0, 100, 9000, v => { t = v; rg.value = v; go(); }, () => {}); }); go();
  };

  /* ---------- put the events in order ---------- */
  const OR = ['The nerve impulse reaches the nerve ending', 'Calcium ions enter the nerve ending', 'The synaptic vesicles burst', 'Acetylcholine binds to the receptors', 'Sodium ions enter the muscle fiber', 'The muscle contracts', 'Cholinesterase destroys the acetylcholine'];
  const HINT = ['ابدأ من <b>الأمر</b> نفسه.', 'مين بيخلّي الحويصلات تنفجر؟', 'الأستيل كولين لسه محبوس. إيه اللي يخرّجه؟', 'خرج في الشق. يروح فين؟', 'المستقبلات اتفتحت. مين يدخل؟', 'الشحنات اتعكست. النتيجة؟', 'لازم حد <b>ينضّف</b> عشان العضلة ترتخي.'];
  KIND.inorder = box => {
    box.className = 'bk'; let n, slip, L; const start = () => { n = 0; slip = 0; L = OR.map((_, i) => i).sort(() => Math.random() - .5); paint(''); };
    const paint = m => { box.innerHTML = `<p class="bk-ask">${n < OR.length ? 'Tap what happens next' : slip ? 'Done, with ' + slip + (slip > 1 ? ' slips' : ' slip') : 'Perfect order!'} <span style="opacity:.7">${n} / ${OR.length}</span></p><ol style="margin:0 0 10px;padding-inline-start:26px;font-weight:600">${OR.slice(0, n).map(q => `<li>${q}</li>`).join('')}</ol><div style="display:grid;gap:8px">${L.filter(i => i >= n).map(i => `<button type="button" class="bk-pill" data-i="${i}" style="text-align:start;justify-content:flex-start">${OR[i]}</button>`).join('')}</div>${m ? `<div class="bk-read" aria-live="polite"><span class="ar">${m}</span></div>` : ''}${n === OR.length ? `<div class="bk-bar"><button type="button" class="bk-pill bk-pill--go" data-new>${I.line('replay')} Again</button></div>` : ''}`; };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if ('new' in b.dataset) return start(); if (+b.dataset.i === n) { n++; paint(''); } else { slip++; paint(HINT[n]); } }); start();
  };

  SETS.nmjside = { ask: 'Where does it happen?', bins: [['n', 'Nerve ending'], ['c', 'Synaptic cleft'], ['m', 'Muscle fiber']], why: { n: 'في <b>نهاية العصب</b>.', c: 'في <b>الشق</b> اللي بين الاتنين.', m: 'في <b>الليفة العضلية</b> وغشاها.' }, items: () => [['Calcium channels let Ca²⁺ in', 'n'], ['The synaptic vesicles burst', 'n'], ['Acetylcholine is stored', 'n'], ['Acetylcholine crosses it', 'c'], ['Acetylcholine turns into choline and acetic acid', 'c'], ['Na⁺ enters rapidly', 'm'], ['The receptors are found', 'm'], ['The charges change, then contraction follows', 'm']] };
  SETS.polstate = { ask: 'The state of the muscle fiber membrane?', bins: [['p', 'Polarization'], ['d', 'Depolarization']], why: { p: '<b>استقطاب</b>: بره موجب، جوه سالب، والعضلة مرتخية.', d: '<b>زوال استقطاب</b>: بره سالب، جوه موجب، والعضلة بتنقبض.' }, items: () => [['The outer surface is positive', 'p'], ['The inner surface is positive', 'd'], ['Before the nerve impulse arrives', 'p'], ['Na⁺ has just entered the fiber', 'd'], ['The potential difference is −70 mV', 'p'], ['The outer surface is negative', 'd'], ['After cholinesterase finishes its work', 'p'], ['The muscle gets the order to contract', 'd']] };
})();
