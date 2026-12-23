"""Screenshots every step of a lesson (phone + desktop) into contact sheets, after running its experiments. python3 tests/lesson.py l21 src/ch2-l21.html"""
import sys, os, math; sys.path.insert(0, os.path.dirname(__file__))
from shot import shoot; from steps import steps
from PIL import Image
uid, src = sys.argv[1:3]; only = sys.argv[3:]
T = [s for s in steps(src, uid) if not only or s in only]
def act(pg):
    pg.evaluate("""async () => { const s=[...document.querySelectorAll('section[data-step]')].find(x=>x.offsetParent); if(!s) return;
      s.querySelectorAll('.cl-next-step').forEach(b=>{for(let i=0;i<5&&b.isConnected;i++)b.click()}); s.querySelectorAll('details').forEach(d=>d.open=true);
      const b=s.querySelector('.bk-opts .bk-pill, .bk .bk-pill--go:not([data-g])'); if(b) b.click(); const o=s.querySelector('.cl-opt'); if(o) o.click(); await new Promise(r=>setTimeout(r,4600)); scrollTo(0,0); }""")
A = {'#' + s: act for s in T}
out = shoot(['#' + s for s in T], actions=A)
for m, cols, w in (('m', 6, 330), ('d', 3, 640)):
    ims = [Image.open(p).convert('RGB') for p in out if p.endswith(f'_{m}.png')]; ims = [i.resize((w, i.height * w // i.width)) for i in ims]; H = max(i.height for i in ims); per = cols * 2
    for k in range(0, len(ims), per):
        part = ims[k:k + per]; c = Image.new('RGB', (cols * w, H * math.ceil(len(part) / cols)), 'white')
        for j, i in enumerate(part): c.paste(i, (j % cols * w, j // cols * H))
        c.save(f'/tmp/shots/sheet_{uid}_{m}{k // per}.png'); print(f'/tmp/shots/sheet_{uid}_{m}{k // per}.png', c.size)
