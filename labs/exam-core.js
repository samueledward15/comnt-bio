/* Comnt Bio · what every chapter exam shares: the order of the options, the marks and the weak lessons.
   ExamCore.build({ LESSONS, A, B, W }) → { LESSONS, FORMS, W, mark, weak } */
(function (root) {
  'use strict';
  function build(X) {
    const A = X.A, B = X.B;
    const PLACE = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 1, 0];
    let c = 0;
    const make = (rows, form) => rows.map((q, i) => {
      const x = q[4] || {}, keep = x.r != null; let opts = q[2], right = x.r;
      if (!keep) { right = PLACE[c++ % PLACE.length]; opts = q[2].slice(1); opts.splice(right, 0, q[2][0]); }
      return { id: form + (i + 1), lesson: q[0], q: q[1], opts, right, why: q[3], fig: x.fig || null };
    });
    const FORMS = { A: make(A, 'A'), B: make(B, 'B') };
    /* marks: total, and right / out of for every lesson */
    function mark(form, ans) {
      const by = {}; let right = 0, empty = 0;
      FORMS[form].forEach((q, i) => { const b = by[q.lesson] = by[q.lesson] || { right: 0, of: 0 }; b.of++; if (ans[i] == null) empty++; if (ans[i] === q.right) { b.right++; right++; } });
      return { right, empty, of: FORMS[form].length, by };
    }
    const weak = r => Object.keys(r.by).filter(k => r.by[k].right / r.by[k].of < .75);
    return { LESSONS: X.LESSONS, FORMS, W: X.W, mark, weak };
  }
  if (typeof module !== 'undefined') module.exports = { build }; else root.ExamCore = { build };
})(this);
