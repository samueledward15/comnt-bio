import numpy as np, ctypes, potrace, cv2, os, re
from scipy import ndimage as ndi
L=ctypes.CDLL('/tmp/bp/ras.so'); D='/tmp/bp/r/assets/BodyParts3D_data/stl/'
NAME=dict(l.split('\t') for l in open('/tmp/bp/need.txt').read().split('\n')); ID={n:i for i,n in NAME.items()}
_c={}
def load(name):
    if name in _c: return _c[name]
    f=D+ID[name]+'.stl'; b=open(f,'rb').read()
    if b[:5]==b'solid' and b'facet' in b[:400]: p=np.array(re.findall(rb'vertex\s+(\S+)\s+(\S+)\s+(\S+)',b),dtype=np.float32)
    else:
        n=np.frombuffer(b[80:84],'<u4')[0]; d=np.frombuffer(b[84:84+50*n],dtype=np.dtype([('n','<f4',3),('v','<f4',9),('a','<u2')])); p=d['v'].reshape(-1,3).astype(np.float32)
    k,inv=np.unique(np.round(p,3),axis=0,return_inverse=True); t=inv.reshape(-1,3).astype(np.int32); fn=np.cross(k[t[:,1]]-k[t[:,0]],k[t[:,2]]-k[t[:,0]]); vn=np.zeros_like(k,dtype=np.float64)
    for j in range(3): np.add.at(vn,t[:,j],fn)
    vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-12
    _c[name]=(k.astype(np.float32),vn.astype(np.float32),t); return _c[name]
def rot(ax,deg):
    a=np.radians(deg); c,s=np.cos(a),np.sin(a); return {'x':np.array([[1,0,0],[0,c,-s],[0,s,c]]),'y':np.array([[c,0,s],[0,1,0],[-s,0,c]]),'z':np.array([[c,-s,0],[s,c,0],[0,0,1]])}[ax]
"""scene: list of (key, [mesh names] or [(verts,normals,tris)]). view: 3x3 rows = screen right, screen down, toward the viewer"""
def render(scene,R,px,pad=8,box=None):
    M=[]; 
    for k,ms in scene:
        for m in ms:
            v,n,t=load(m) if isinstance(m,str) else m; M.append((k,v@R.T,n@R.T,t))
    lo=np.min([m[1].min(0) for m in M],0); hi=np.max([m[1].max(0) for m in M],0)
    if box is not None: lo[:2],hi[:2]=box[0],box[1]
    s=px/max(hi[0]-lo[0],hi[1]-lo[1]); W=int((hi[0]-lo[0])*s)+2*pad; H=int((hi[1]-lo[1])*s)+2*pad
    zb=np.full(W*H,-1e9,np.float32); ib=np.full(W*H,-1,np.int32); nb=np.zeros(W*H*3,np.float32); keys=[]
    for k,v,n,t in M:
        if k not in keys: keys.append(k)
        q=((v-np.array([lo[0],lo[1],0]))*s+np.array([pad,pad,0])).astype(np.float32); q=np.ascontiguousarray(q); n=np.ascontiguousarray(n.astype(np.float32)); t=np.ascontiguousarray(t)
        F=ctypes.POINTER(ctypes.c_float); I=ctypes.POINTER(ctypes.c_int)
        L.ras(q.ctypes.data_as(F),n.ctypes.data_as(F),t.ctypes.data_as(I),len(t),keys.index(k),W,H,zb.ctypes.data_as(F),ib.ctypes.data_as(I),nb.ctypes.data_as(F))
    nn=nb.reshape(H,W,3); nn=nn/(np.linalg.norm(nn,axis=2,keepdims=True)+1e-9)
    return dict(W=W,H=H,s=s,lo=lo,z=zb.reshape(H,W),i=ib.reshape(H,W),n=nn,keys=keys,pad=pad)
def BM(m):
    b=potrace.Bitmap(np.zeros(m.shape,bool)); b.data=np.asarray(m,bool).copy(); return b
def trace(mask,k,turd,tol=.8,alpha=1.15):
    if mask.sum()<turd: return ''
    c=BM(mask).trace(turdsize=turd,alphamax=alpha,opttolerance=tol); o=''; R=lambda p:(int(round(p.x*k)),int(round(p.y*k))); cur=(0,0)
    def rel(*ps): return ' '.join(f'{p[0]-cur[0]} {p[1]-cur[1]}' for p in ps).replace(' -','-')
    for cu in c:
        p=R(cu.start_point); o+=f'M{p[0]} {p[1]}'; cur=p
        for g in cu.segments:
            e=R(g.end_point)
            if g.is_corner:
                q=R(g.c); o+='l'+rel(q); cur=q; o+='l'+rel(e); cur=e
            else: o+='c'+rel(R(g.c1),R(g.c2),e); cur=e
        o+='z'
    return o
LIGHT=np.array([-.45,-.6,.66]); LIGHT/=np.linalg.norm(LIGHT)
def vector(r,k=2.,blur=2.5,dark=.40,light=.88,jump=5.,turd=24,line=1.6,minpx=30,ao=(26,.9),deep=0,light_dir=None):
    """→ {key: {f: silhouette, d: shade, l: light, e: inner edges}} in units of px*k"""
    LIGHT=np.array(light_dir or [-.45,-.6,.66]); LIGHT=LIGHT/np.linalg.norm(LIGHT); out={}; sh=(r['n']*LIGHT).sum(2); sh=np.where(r['n'][:,:,2]<0,(-r['n']*LIGHT).sum(2),sh)
    al=r['i']>=0; z0=np.where(al,r['z'],0); wz=ndi.gaussian_filter(al.astype(float),ao[0]); oc=np.where(al,ndi.gaussian_filter(z0,ao[0])/np.maximum(wz,1e-6)-r['z'],0); sh=sh-np.clip(oc/ao[0]-.35,0,1)*ao[1]
    nz=np.maximum(np.abs(r['n'][:,:,2]),.08); sx=np.abs(r['n'][:,:,0])/nz; sy=np.abs(r['n'][:,:,1])/nz
    for j,key in enumerate(r['keys']):
        m=r['i']==j
        if m.sum()<minpx: continue
        w=ndi.gaussian_filter(m.astype(float),blur); q=ndi.gaussian_filter(np.where(m,sh,0),blur)/np.maximum(w,1e-6)
        z=np.where(m,r['z'],np.nan); e=np.zeros_like(m)
        for ax in (0,1):
            d=np.diff(z,axis=ax); g=sy if ax==0 else sx; g=np.minimum(g[1:],g[:-1]) if ax==0 else np.minimum(g[:,1:],g[:,:-1]); th=jump+1.6*g; a=np.nan_to_num(d)>th; b=np.nan_to_num(d)<-th
            if ax==0: e[1:][a]=1; e[:-1][b]=1
            else: e[:,1:][a]=1; e[:,:-1][b]=1
        e=e.astype(bool); lab,n=ndi.label(e,np.ones((3,3))); 
        if n: sz=ndi.sum(e,lab,range(1,n+1)); e=np.isin(lab,1+np.where(sz>=turd*.7)[0])
        if line>1: e=ndi.gaussian_filter(e.astype(float),line*.55)>.24
        e&=ndi.binary_dilation(m,iterations=1)
        out[key]=dict(f=trace(m,k,8),d=trace(m&(q<dark),k,turd),l=trace(m&(q>light),k,turd),e=trace(e,k,turd))
        dt=ndi.distance_transform_edt(np.pad(m,1))[1:-1,1:-1]; yy,xx=np.unravel_index(dt.argmax(),dt.shape); out[key]['c']=[int(xx*k),int(yy*k)]
        if deep: dm=ndi.gaussian_filter((m&(oc/ao[0]>deep)).astype(float),blur)>.5; out[key]['k']=trace(dm&m,k,turd*3)
    return out
def svg(o,W,H,col,sw=2.4,k=1.,bg='#EEF6DF'):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W*k:.0f} {H*k:.0f}" width="{W*k:.0f}" height="{H*k:.0f}"><rect width="100%" height="100%" fill="{bg}"/>'
    for key,p in o.items():
        c=col(key); s+=f'<g><path d="{p["f"]}" fill="{c[0]}" stroke="#22375C" stroke-width="{sw}" stroke-linejoin="round" fill-rule="evenodd"/>'
        s+=f'<path d="{p["d"]}" fill="{c[1]}" fill-rule="evenodd"/><path d="{p["l"]}" fill="{c[2]}" fill-rule="evenodd"/><path d="{p.get("k","")}" fill="#A67C3E" fill-rule="evenodd"/><path d="{p["e"]}" fill="#22375C" opacity=".75" fill-rule="evenodd"/></g>'
    return s+'</svg>'
FRONT=np.array([[1,0,0],[0,0,-1],[0,-1,0]],float)
