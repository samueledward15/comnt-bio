from scenes import *; import time
B={'v':('#F6E3B4','#DDBB78','#FFF6DC'),'c':('#A9D3EA','#78B0D0','#D9EFFA')}
sac,coc=split('sacrum',832)
SIDE=np.array([[0,-1,0],[0,0,-1],[-1,0,0]],float); BACK=np.array([[-1,0,0],[0,0,-1],[0,1,0]],float); TOP=np.array([[1,0,0],[0,-1,0],[0,0,1]],float)*1.0
BASE=np.array([[-1,0,0],[0,-1,0],[0,0,-1]],float)   # skull seen from below, face at the top? see picture
vkeys=[(f'v{i+1}',[n]) for i,n in enumerate(CV+TV+LV)]
hand=[x for x in ID if re.search('finger|thumb',x)]; toes=[x for x in ID if re.search(' toe$',x)]
carp=[x for x in ID if re.search('scaphoid|lunate|triquetral|pisiform|trapezi|trapezoid|capitate|hamate',x)]; tars=[x for x in ID if re.search('talus|calcaneus|navicular|cuboid|cuneiform',x)]
mc=[x for x in ID if 'metacarpal' in x]; mt=[x for x in ID if 'metatarsal' in x]
SK=[('cerebral',CR),('facial',FC+MD+TE),('hyoid',['hyoid bone']),('cervical',CV),('thoracic',TV),('lumbar',LV),('sacrum',[sac]),('coccyx',[coc]),('rib',sum([rib(i) for i in range(1,11)],[])),('floating',rib(11)+rib(12)),('cart',cart),('sternum',['body of sternum','manubrium','xiphoid process'])]
AP=[('clavicle',two('clavicle')),('scapula',two('scapula')),('humerus',two('humerus')),('radius',two('radius')),('ulna',two('ulna')),('carpals',carp),('metacarpals',mc),('phalh',hand),('hip',two('hip bone')),('femur',two('femur')),('patella',two('patella')),('tibia',two('tibia')),('fibula',two('fibula')),('tarsals',tars),('metatarsals',mt),('phalf',toes)]
print({k:len(v) for k,v in AP})
CRS=[('cr_'+k,[x for x in CR if k in x]) for k in('occipital','frontal','sphenoid','ethmoid','temporal','parietal')]
OUT={}
def do(n,scene,R,px,**k):
    t=time.time(); r=render(scene,R,px,box=k.pop('box',None)); o=vector(r,**k); OUT[n]=dict(w=r['W']*2,h=r['H']*2,s=r['s']*2,p=o); s=svg(o,r['W'],r['H'],lambda q:B['c' if 'cart' in q or q.startswith('d') and q[1:].isdigit() else 'v'],k=2,sw=5); open(f'o_{n}.svg','w').write(s); print(n,r['W'],r['H'],len(s)//1000,'KB',round(time.time()-t,1),flush=True)
disk=[(f'd{i}',[x]) for i,x in enumerate(sorted(x for x in ID if 'disk' in x))]
if __name__!="__main__": sys.argv=["x"]
W=sys.argv[1:] 
J=dict(skel=lambda:do('skel',SK+AP,FRONT,900,blur=1.4,turd=14,line=1.2,ao=(12,.8),jump=6),
 side=lambda:do('side',vkeys+[('sac',[sac]),('coc',[coc])]+disk,SIDE,900,blur=1.6,turd=14,line=1.2,ao=(14,.8)),
 sf=lambda:do('sf',CRS+[('fc',FC),('mandible',MD),('teeth',TE)],FRONT,520,turd=20,ao=(34,.7),deep=.75),
 ss=lambda:do('ss',CRS+[('fc',FC),('mandible',MD),('teeth',TE)],SIDE,560,turd=20,ao=(34,.7),deep=.75,light_dir=[.4,-.65,.66]),
 sb=lambda:do('sb',[('cr',CR),('fc',FC),('teeth',[x for x in TE if 'upper' in x])],BASE,560,turd=20,ao=(40,.7),deep=1.1),
 cage=lambda:do('cage',[(f'v{i+8}',[n]) for i,n in enumerate(TV)]+[(f'r{i}',rib(i)) for i in range(1,13)]+[('cart',cart),('sternum',['body of sternum','manubrium','xiphoid process']),('clav',two('clavicle'))],FRONT,620,turd=16,blur=1.8,line=1.3,ao=(16,.7)),
 pair=lambda:do('pair',[('y',['second lumbar vertebra']),('x',['third lumbar vertebra']),('d1',[NAME['FMA16034']])],SIDE@rot('z',-28)@rot('x',0),460))
for n,m in dict(atlas='atlas',axis='axis',c5='fifth cervical vertebra',t6='sixth thoracic vertebra',l3='third lumbar vertebra').items(): J[n]=lambda n=n,m=m:do(n,[('v',[m])],TOP,int(5.2*max(np.ptp(load(m)[0][:,0]),np.ptp(load(m)[0][:,1]))))
J['sacf']=lambda:do('sacf',[('sac',[sac]),('coc',[coc])],FRONT,520)
if __name__=="__main__":
  for n in (W or J): J[n]()
if __name__=="__main__" and not W: pickle.dump(OUT,open('out.pkl','wb'))
