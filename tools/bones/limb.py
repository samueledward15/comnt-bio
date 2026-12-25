from l3 import *
Rr=lambda n:f'right {n}'; pick=lambda pat:[x for x in ID if re.search(pat,x) and 'left' not in x and not re.search('hallucis|digit|lumbrical|interosse',x)]
CARP=pick('scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate'); MC=pick('metacarpal'); PH=pick('finger|thumb'); TAR=pick('talus|calcaneus|navicular|cuboid|cuneiform'); MT=pick('metatarsal'); TO=pick(' toe$')
assert [len(x) for x in (CARP,MC,PH,TAR,MT,TO)]==[8,5,14,7,5,14],[len(x) for x in (CARP,MC,PH,TAR,MT,TO)]
sh=lambda l,p:[(f'{p}{i}',[x]) for i,x in enumerate(l)]

def rotated(names,axis_p,axis_q,deg):
    a=np.array(axis_q,float)-np.array(axis_p,float); a/=np.linalg.norm(a); th=np.radians(deg); K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]); R=np.eye(3)+np.sin(th)*K+(1-np.cos(th))*K@K; out=[]
    for n in names: v,nn,t=load(n); out.append((((v-axis_p)@R.T+axis_p).astype(np.float32),(nn@R.T).astype(np.float32),t))
    return out
def mirror(name): v,n,t=load(name); f=np.array([-1,1,1],np.float32); return (v*f,n*f,t[:,::-1].copy())
A=np.array([-65.,-88.,818.])   # centre of the hip joint
def hipcls(p):
    x=np.abs(p[...,0]); y=p[...,1]; z=p[...,2]; k=np.full(x.shape,'ischium',dtype=object)
    k[z>A[2]+8]='ilium'; k[(y<-80)&(x<48)&(z<A[2]+40)]='pubis'; k[(y<A[1]-16)&(z<=A[2]+8)&(z>A[2]-16)]='pubis'
    k[(k=='pubis')&(z<A[2]-36)&(y>-112)]='ischium'; return k
def go2(n,scene,R,cls,px,cut=None,names=('ilium','ischium','pubis'),**kw):
    r=render(scene,R,px,box=kw.pop('box',None)); H,W=r['i'].shape; yy,xx=np.mgrid[0:H,0:W]; s=r['s']; P=np.stack([(xx-r['pad'])/s+r['lo'][0],(yy-r['pad'])/s+r['lo'][1],r['z']/s],-1)@R; new=np.full((H,W),-1,np.int32); keys=[]
    for j,k in enumerate(r['keys']):
        m=r['i']==j
        if cut and k in cut: m=m&cut[k](P)
        if k in cls:
            q=cls[k](P)
            for c in names:
                if c not in keys: keys.append(c)
                new[m&(q==c)]=keys.index(c)
        else: keys.append(k); new[m]=len(keys)-1
    al=new>=0; best=np.zeros((H,W)); out=new.copy()
    for j in range(len(keys)): g=ndi.gaussian_filter((new==j).astype(float),2.2); u=al&(g>best); out[u]=j; best=np.maximum(best,g)
    r['i']=np.where(al,out,-1); r['keys']=keys; o=vector(r,**kw); OUT[n]=dict(w=r['W']*2,h=r['H']*2,s=r['s']*2,p=o)
    PP={'ilium':('#9DC3F2','#6A97D3','#D3E4FB'),'ischium':('#F7C48A','#E29A4C','#FDE6CB'),'pubis':('#C7E08F','#9CC25A','#E8F5C8')}; open(f'o_{n}.svg','w').write(svg(o,r['W'],r['H'],lambda q:PP.get(q,B['c'] if q=='sym' else B['v']),k=2,sw=5))
LAT=np.array([[0,-1,0],[0,0,-1],[-1,0,0]],float)     # right side, front to the right
def clip(name,f): v,n,t=load(name); c=v[t].mean(1); return (v,n,t[f(c)])
HIPS=[('hipr',[Rr('hip bone')]),('hipl',['left hip bone']),('sac',[sac]),('coc',[coc])]
if __name__=='__main__':
    low=lambda c:c[:,2]<9999
    HC={'humerus':lambda P:P[...,2]>1172}; SHS=[('clavicle',[Rr('clavicle')]),('scapula',[Rr('scapula')]),('humerus',[Rr('humerus')])]; q=np.concatenate([load(m[1][0])[0] for m in SHS]); q=q[q[:,2]>1172]; bf=lambda R:((q@R.T).min(0)[:2],(q@R.T).max(0)[:2])
    go2('shf',SHS,FRONT,{},430,cut=HC,box=bf(FRONT))
    go2('shb',SHS,BACK,{},430,cut=HC,box=bf(BACK))
    do('shl',[('scapula',[Rr('scapula')])],np.array([[.42,-.907,0],[0,0,-1],[-.907,-.42,0]]),430)
    do('arm',[('clavicle',[Rr('clavicle')]),('scapula',[Rr('scapula')]),('humerus',[Rr('humerus')]),('radius',[Rr('radius')]),('ulna',[Rr('ulna')]),('carpals',CARP),('metacarpals',MC),('phalanges',PH)],FRONT,900,blur=1.6,turd=14,line=1.2,ao=(12,.7))
    p,q=np.array([-232.,-67.9,1041.5]),np.array([-239.4,-110.1,822.1]); FR=[]
    for d in (0,30,60,90,120,150,175): FR.append((d,[('humerus',[Rr('humerus')]),('ulna',[Rr('ulna')]),('radius',rotated([Rr('radius')],p,q,d)),('hand',rotated(CARP+MC+PH,p,q,d))]))
    Q=np.concatenate([(load(m)[0][load(m)[0][:,2]<1118] if isinstance(m,str) else m[0])@FRONT.T for d,sc in FR for k,ms in sc for m in ms]); bx=(Q.min(0)[:2],Q.max(0)[:2])
    for d,sc in FR: do(f'tw{d}',sc,FRONT,430,box=bx,blur=1.6,turd=20,line=1.2,ao=(12,.7),tol=1.2) if False else go2(f'tw{d}',sc,FRONT,{},430,cut={'humerus':lambda P:P[...,2]<1118},box=bx,blur=1.6,turd=20,line=1.2,ao=(12,.7))
    go2('pelv',HIPS,FRONT@rot('x',0),{'hipr':hipcls,'hipl':hipcls},480)
    def fem(m):
        v,n,t=load(m) if isinstance(m,str) else m; w=v.copy(); lowr=np.clip((900-v[:,2])/110,0,1); w[:,0]=v[:,0]*1.1+np.sign(v[:,0])*np.minimum(np.abs(v[:,0])/12,1)*20*lowr*np.clip((850-v[:,2])/60,0,1)**.5; w[:,2]=900+(v[:,2]-900)*.93; return (w.astype(np.float32),n,t)
    go2('pelvf',[(k,[fem(m) for m in ms]) for k,ms in HIPS],FRONT,{},480)
    go2('hiplat',[('hipr',[Rr('hip bone')])],LAT,{'hipr':hipcls},440)
    do('leg',[('hip',[Rr('hip bone')]),('femur',[Rr('femur')]),('patella',[Rr('patella')]),('tibia',[Rr('tibia')]),('fibula',[Rr('fibula')]),('tarsals',TAR),('metatarsals',MT),('toes',TO)],FRONT,900,blur=1.6,turd=14,line=1.2,ao=(12,.7))
    SHK=[('femur',[Rr('femur')]),('patella',[Rr('patella')]),('tibia',[Rr('tibia')]),('fibula',[Rr('fibula')])]
    q=np.concatenate([load(m[1][0])[0] for m in SHK]); q=q[q[:,2]<478]; FC2={'femur':lambda P:P[...,2]<478}
    go2('skf',SHK,FRONT,{},520,blur=1.8,cut=FC2,box=bf(FRONT)); go2('skb',SHK,BACK,{},520,blur=1.8,cut=FC2,box=bf(BACK))
    do('hand',sh(CARP,'c')+sh(MC,'m')+sh(PH,'p'),FRONT,520,blur=1.8,turd=16); FT=np.array([[1,0,0],[0,1,0],[0,0,1]],float); FT=np.array([[-1,0,0],[0,1,0],[0,0,1]],float)
    TOPF=np.array([[-1,0,0],[0,1,0],[0,0,1]],float); do('foot',sh(TAR,'c')+sh(MT,'m')+sh(TO,'p'),TOPF if np.linalg.det(TOPF)*-1>0 else TOP,520,blur=1.8,turd=16)
    pickle.dump({k:OUT[k] for k in OUT if k not in('lt','lb','pair')},open('limb.pkl','wb')); print({k:sum(len(str(x)) for x in v['p'].values())//1000 for k,v in OUT.items()})
