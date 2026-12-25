"""Lesson 1-4: joints that move, knee ligaments, the calf and its tendon, the baby skull, cartilage of the head."""
import sys; ARGS=sys.argv[1:]
from limb import *
def tube(pts,ra,rb,wide,n=40,m=20):
    """a flat band along a smooth curve: half-width ra (along `wide`), half-thickness rb, flared ends"""
    p=np.array(pts,float); u=np.linspace(0,1,len(p)); q=np.linspace(0,1,n); from_=[np.interp(q,u,p[:,i]) for i in range(3)]
    if len(p)==3: c=np.outer((1-q)**2,p[0])+np.outer(2*q*(1-q),2*p[1]-.5*p[0]-.5*p[2])+np.outer(q*q,p[2])
    else:
        from scipy.interpolate import PchipInterpolator as PI; c=np.stack([PI(u,p[:,i])(q) for i in range(3)],1)
    T=np.gradient(c,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True); wd=np.array(wide,float); W=wd-(T@wd)[:,None]*T; W/=np.linalg.norm(W,axis=1,keepdims=True); N=np.cross(T,W); fl=1+.45*np.abs(2*q-1)**3; V=[];F=[]
    for i in range(n):
        for j in range(m): a=2*np.pi*j/m; V.append(c[i]+W[i]*ra*fl[i]*np.cos(a)+N[i]*rb*np.sin(a))
    for i in range(n-1):
        for j in range(m): a,b=i*m+j,i*m+(j+1)%m; F+=[[a,b,a+m],[b,b+m,a+m]]
    V+= [c[0],c[-1]]
    for j in range(m): F+=[[n*m,(j+1)%m,j],[n*m+1,(n-1)*m+j,(n-1)*m+(j+1)%m]]
    V=np.array(V,np.float32); F=np.array(F,np.int32); fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); vn=np.zeros_like(V,dtype=float)
    for j in range(3): np.add.at(vn,F[:,j],fn)
    vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9; ctr=np.repeat(c,m,0); s=np.sign((vn[:n*m]*(V[:n*m]-ctr)).sum()); return (V,(vn*s).astype(np.float32),F)
def turn(m,p,deg):   # about the x axis through p
    v,n,t=load(m) if isinstance(m,str) else m; R=rot('x',deg); return (((v-p)@R.T+p).astype(np.float32),(n@R.T).astype(np.float32),t)
fe,ti,fi=[load(Rr(x))[0] for x in('femur','tibia','fibula')]
con=fe[fe[:,2]<440]; med=con[con[:,0].argmax()]; lat_=con[con[:,0].argmin()]; pl=ti[ti[:,2]>392]; fh=fi[fi[:,2].argmax()]
AX=(med+lat_)/2; CX=(pl[:,0].min()+pl[:,0].max())/2; print('knee',med,lat_,pl.min(0),pl.max(0),fh,AX)
def cartcls(deg):
    c=np.cos(np.radians(-deg)); R=rot('x',-deg)
    def f(P):
        p=(P-AX)@R.T+AX; x,y,z=p[...,0]-AX[0],p[...,1],p[...,2]; hi=np.where(y<-88,441-.012*(x+6)**2,np.where(y>-62,436-.006*np.minimum(np.abs(np.abs(x)-20),20)**2,425))
        k=(z<hi)&(np.abs(x)<37.5); k&=~((np.abs(x)<9)&(y>-87+.16*x*x)); return np.where(k,'cartf','femur').astype(object)
    return f
tibcls=lambda P:np.where((P[...,2]>394)&(np.abs(P[...,0]-CX)>7),'cartt','tibia').astype(object)
def knee(deg):
    T=lambda p:(np.array(p)-AX)@rot('x',deg).T+AX; z=ti[:,2].max()
    y0,y1=pl[:,1].min(),pl[:,1].max(); L={}
    L['acl']=tube([[CX+2,y0+20,z-2],T([CX-9,AX[1]+14,AX[2]+2])],5,3.2,[1,0,0])
    L['pcl']=tube([[CX+3,y1-3,z-9],T([CX+9,AX[1]-6,AX[2]-1])],5.5,3.4,[1,0,0])
    lowm=ti[(ti[:,2]>334)&(ti[:,2]<340)]; lm=lowm[lowm[:,0].argmax()]
    m0=T(med); sx=lambda zz:ti[np.abs(ti[:,2]-zz)<3][:,0].max()
    L['mcl']=tube([m0+[1,0,4],[max(m0[0],sx(400))+2,m0[1]*.7+lm[1]*.3,414],[sx(392)+2,m0[1]*.5+lm[1]*.5,392],[sx(370)+1.5,m0[1]*.2+lm[1]*.8,370],[sx(350)+1,lm[1],350]],7,2,[.55,.83,0])
    l0=T(lat_); L['lcl']=tube([l0-[1,0,0],[min(l0[0],fh[0])-3,(l0[1]+fh[1])/2,(l0[2]+fh[2])/2],fh+[-3,0,-3]],3.8,2.4,[0,1,0])
    return [('femur',[turn('right femur',AX,deg)]),('tibia',['right tibia']),('fibula',['right fibula'])]+[(k,[v]) for k,v in L.items()]

def group(pre,groups,R,px,**kw):
    """rigid groups drawn on the same sheet, so the page can turn each one about its joint"""
    top=kw.pop('top',9e9); bot=kw.pop('bot',-9e9); q=np.concatenate([(lambda w:w[0][np.unique(w[2])])(load(m) if isinstance(m,str) else m) for g in groups for k,ms in g for m in ms]); q=q[(q[:,2]<top)&(q[:,2]>bot)]@R.T; bx=(q.min(0)[:2],q.max(0)[:2]); s=px/max(bx[1]-bx[0])
    for i,g in enumerate(groups): go2(f'{pre}{i}',g,R,{},px,box=bx,**kw)
    f=lambda p:[round(float(c)) for c in ((np.array(p)@R.T)[:2]-bx[0])*s*2+16]; return f
def png(n,w=520):
    import cairosvg; cairosvg.svg2png(open(f'o_{n}.svg').read().encode(),write_to=f'o_{n}.png',output_width=w)
def fontanelle(px=460):
    """top of the skull: fibrous tissue of width w (mm) along the sutures, wider where three bones meet"""
    sc=[('fr',['frontal bone']),('pr',['right parietal bone']),('pl',['left parietal bone']),('oc',['occipital bone'])]; R=np.array([[1,0,0],[0,1,0],[0,0,1]],float); R=np.array([[1,0,0],[0,1,0],[0,0,1]],float)@rot('x',12)
    r0=render(sc,R,px); lab=r0['i']; al=ndi.binary_opening(ndi.binary_fill_holes(lab>=0),iterations=3); s=r0['s']; idx=ndi.distance_transform_edt(lab<0,return_distances=False,return_indices=True); L0=np.where(al,lab[tuple(idx)],-1)
    B=[ndi.gaussian_filter((L0==j).astype(float),3) for j in range(4)]; L0=np.where(al,np.argmax(B,0),-1); D=[ndi.distance_transform_edt(L0!=j)/s for j in range(4)]; S=np.sort(np.stack(D),0); two,three=S[1],S[2]; yy,xx=np.mgrid[0:lab.shape[0],0:lab.shape[1]]
    front=ndi.distance_transform_edt(~((D[0]<3)&(D[1]<3)&(D[2]<3)))/s; back=ndi.distance_transform_edt(~((D[3]<3)&(D[1]<3)&(D[2]<3)))/s
    for n,(w,a,b) in enumerate([(3.2,17,8),(2.3,10,4),(1.5,3,0),(1.0,0,0),(0,0,0)]):
        r=dict(r0); fib=(two<w)&al if w else np.zeros_like(al)
        for rad,dist in ((a,front),(b,back)):
            if rad: # diamond: L1 ball round the meeting point
                cy,cx=np.unravel_index(dist.argmin(),dist.shape); fib|=((np.abs(xx-cx)*(1.25 if dist is front else .8)+np.abs(yy-cy)*(.8 if dist is front else 1.3))/s<rad*1.25)&al
        fib=ndi.gaussian_filter(fib.astype(float),2.2)>.5 if w else fib; r['i']=np.where(fib,4,L0); r['keys']=['fr','pr','pl','oc','fib']; o=vector(r,blur=3,turd=60,ao=(60,.35),jump=99); OUT[f'fo{n}']=dict(w=r['W']*2,h=r['H']*2,s=s*2,p=o); open(f'o_fo{n}.svg','w').write(svg(o,r['W'],r['H'],lambda q:B_C if q=='fib' else B_V,k=2,sw=5)); png(f'fo{n}')
B_C=('#A9D3EA','#78B0D0','#D9EFFA'); B_V=('#F6E3B4','#DDBB78','#FFF6DC')
if __name__=='__main__':
    OUT.clear(); W={}
    for n,d,R in(('kf',-50,FRONT),('kb',0,BACK)):
        sc=knee(d); q=np.concatenate([sc[0][1][0][0],ti,fi,sc[5][1][0][0]]); z=AX[2]; q=q[(q[:,2]<z+62)&(q[:,2]>z-105)]@R.T; low=lambda P:P[...,2]>z-105
        go2(n,sc,R,{'femur':cartcls(d),'tibia':tibcls},460,names=('femur','cartf','tibia','cartt'),cut={'femur':lambda P:P[...,2]<z+62,'tibia':low,'fibula':low},box=(q.min(0)[:2],q.max(0)[:2]),blur=1.8)
    A3=[[('humerus',[Rr('humerus')])],[('radius',[Rr('radius')]),('ulna',[Rr('ulna')]),('hand',CARP+MC+PH)],[('clavicle',[Rr('clavicle')]),('scapula',[Rr('scapula')])]]
    G3=[[('femur',[Rr('femur')]),('patella',[Rr('patella')])],[('tibia',[Rr('tibia')]),('fibula',[Rr('fibula')]),('foot',TAR+MT+TO)],[('hip',[Rr('hip bone')])]]
    hu=load(Rr('humerus'))[0]; hd=hu[hu[:,2]>1315].mean(0); el_=hu[hu[:,2]<1062].mean(0); hipc=A; kn=AX; kw=dict(blur=1.6,turd=14,line=1.2,ao=(12,.7))
    f=group('as',A3,LAT,640,**kw); W['as']=[f(hd),f(el_)]; f=group('af',A3,FRONT,640,**kw); W['af']=[f(hd),f(el_)]
    f=group('gs',G3,LAT,760,**kw); W['gs']=[f(hipc),f(kn)]; f=group('gf',G3,FRONT,760,**kw); W['gf']=[f(hipc),f(kn)]
    ta=load(Rr('talus'))[0].mean(0)+[0,4,8]; low=lambda n,z:clip(n,lambda c:c[:,2]<z)
    CF=[[('fibula',[low(Rr('fibula'),300)]),('tibia',[low(Rr('tibia'),300)])],[('foot',TAR+MT+TO)],[('gas',['medial head of right gastrocnemius','lateral head of right gastrocnemius'])],[('sol',['right soleus'])],[('ten',['right calcaneal tendon'])]]
    CF[0]=[('fibula',[Rr('fibula')]),('tibia',[Rr('tibia')])]
    CF=[[('femur',[Rr('femur')])]+CF[0]]+CF[1:]; f=group('cf',CF,LAT,640,top=505,cut={'femur':lambda P:P[...,2]<505},**kw); W['cf']=[f(ta),f([-80,-14,20])]
    go2('cfb',[g for G in (CF[0],CF[1],CF[3],CF[2],CF[4]) for g in G],BACK,{},560,cut={'femur':lambda P:P[...,2]<505},box=(lambda q:(q.min(0)[:2],q.max(0)[:2]))(np.concatenate([load(m)[0] for m in TAR+MT+[Rr('tibia'),Rr('fibula'),'right soleus','lateral head of right gastrocnemius']]+[load(Rr('femur'))[0][load(Rr('femur'))[0][:,2]<505]])@BACK.T),**kw)
    fontanelle()
    head=clip('skin',lambda c:c[:,2]>1300); inner=[('ear',[clip('ear',lambda c:c[:,0]<0)]),('nose',['set of nasal cartilages']),('larynx',['thyroid cartilage']),('trachea',['trachea'])]
    f=group('hd',[[('skin',[head])]]+[[g] for g in inner],LAT,560,blur=2.2,turd=30,bot=1352,cut={'skin':lambda P:P[...,2]>1352,'trachea':lambda P:P[...,2]>1352})
    pickle.dump(dict(out=dict(OUT),W=W),open('joints.pkl','wb')); print(W); [png(k,360) for k in OUT]
