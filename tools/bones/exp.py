from l3 import *; import json
CG=[(f'v{i+8}',[n]) for i,n in enumerate(TV)]+[(f'r{i}',rib(i)) for i in range(1,13)]+[('cart',cart),('sternum',['body of sternum','manubrium','xiphoid process'])]
ORG=[('lung',[x for x in ID if 'lobe' in x and 'lung' in x]),('heart',['wall of heart','pulmonary artery','ascending aorta','arch of aorta']),('trachea',['trachea'])]
Q=np.concatenate([load(m)[0]@FRONT.T for k,ms in CG+[('cl',two('clavicle'))] for m in ms]); bx=(Q.min(0)[:2],Q.max(0)[:2])
do('organs',ORG,FRONT,620,turd=18,ao=(30,.6),box=bx)
M=pickle.load(open('out.pkl','rb')); M.update(OUT); M.pop('l3',None)
def cen(name,R,sc): pass
out={}
for n,o in M.items():
    P={}; C0={}
    for k,p in o['p'].items():
        q=[p['f'],p['d'],p['l'],p['e']]+([p['k']] if p.get('k') else []); 
        while q and not q[-1]: q.pop()
        P[k]=q; C0[k]=p['c']
    out[n]=dict(w=o['w'],h=o['h'],p=P,c=C0)
j=json.dumps(out,separators=(',',':'))
js='''/* Comnt bone art: the human skeleton as flat vector drawings, made from the anatomical 3D models of BodyParts3D.
   BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution-Share Alike 2.1 Japan. These drawings are shared under the same licence.
   BoneArt.draw(parent, scene, { x, y, s, col: key => palette, dim: key => bool }) ; every part is a <g data-b="key">. */
(function () {
  'use strict';
  const S = '''+j+''';
  const PAL = { bone: ['#F6E3B4', '#DDBB78', '#FFF6DC', '#A67C3E'], cart: ['#A9D3EA', '#78B0D0', '#D9EFFA', '#4F87A8'], green: ['#C7E08F', '#9CC25A', '#E8F5C8', '#6C8F33'], orange: ['#F7C48A', '#E29A4C', '#FDE6CB', '#B06F28'], blue: ['#9DC3F2', '#6A97D3', '#D3E4FB', '#44699C'], coral: ['#F2B0A4', '#D98374', '#FBD9D2', '#A95446'], yellow: ['#F5D44E', '#D9AE1E', '#FCEFA6', '#9C7B0E'], purple: ['#D3B3E2', '#A97FC0', '#EBDCF2', '#7B559A'], lung: ['#F4B9B4', '#DE908B', '#FBDCD9', '#B0605C'], heart: ['#D8434B', '#A82C38', '#EE8C88', '#7D1C28'] };
  const NS = 'http://www.w3.org/2000/svg', el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  function draw(parent, name, o) {
    o = o || {}; const sc = S[name], s = o.s || 1, g = el('g', { transform: `translate(${o.x || 0} ${o.y || 0}) scale(${s})` }, parent), sw = (o.line || 1.5) / s;
    for (const k in sc.p) { const c = PAL[(o.col && o.col(k)) || (/^(cart|d\\d+)$/.test(k) ? 'cart' : 'bone')], q = sc.p[k], b = el('g', { 'data-b': k }, g); if (o.dim && o.dim(k)) b.setAttribute('opacity', .28);
      el('path', { d: q[0], fill: c[0], stroke: '#22375C', 'stroke-width': sw, 'stroke-linejoin': 'round', 'fill-rule': 'evenodd' }, b);
      [[1, c[1]], [2, c[2]], [4, c[3]], [3, '#22375C']].forEach(t => { if (q[t[0]]) el('path', { d: q[t[0]], fill: t[1], 'fill-rule': 'evenodd', 'pointer-events': 'none' }, b); }); }
    return g;
  }
  window.BoneArt = { S, PAL, draw, w: n => S[n].w, h: n => S[n].h, c: (n, k) => S[n].c[k] };
})();
'''
open('/home/claude/comnt-bio/labs/bone-art.js','w').write(js); print(len(js)//1000,'KB'); import gzip; print(len(gzip.compress(js.encode()))//1000,'KB gz'); print({k:(v['w'],v['h'],len(json.dumps(v))//1000) for k,v in out.items()})
