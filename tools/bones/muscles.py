"""Lesson 1-6: the muscular system from the front and the back, and the arm with biceps and triceps."""
import sys; ARGS=sys.argv[1:]
from joints import *
from pickm import MUS
import cairosvg
COL={}
def body(nm,R,order,px):
    bones=[x for x in ID if re.search(r'bone|vertebra|\brib\b|sternum|manubrium|xiphoid|cartilage|clavicle|scapula|humerus|radius|ulna|femur|patella|tibia$|fibula|mandible|maxilla|calcaneus|talus|sacrum|scaphoid|lunate|triquetral|pisiform|trapez(ium|oid)$|capitate|hamate|phalan|metacarp|metatars|cuboid|cuneiform|tooth|navicular',x) and not re.search('nasal cart|head of|part of|muscle',x) and all(x not in v for v in MUS.values())]
    bones=[b for b in bones if os.path.exists(D+ID[b]+'.stl')]; print(nm,len(bones))
    # the flat tendon of the oblique muscles hides the rectus in the model: open it, so that the rectus shows
    ra=np.concatenate([load(m)[0] for m in MUS['abs'] if 'rectus' in m]); zz=np.linspace(ra[:,2].min(),ra[:,2].max(),40); hw=np.array([np.abs(ra[np.abs(ra[:,2]-z)<8][:,0]).max() for z in zz])
    op=lambda m:clip(m,lambda c:~((np.abs(c[:,0])<np.interp(c[:,2],zz,hw,left=0,right=0)+1)&(c[:,1]<ra[:,1].max()))) if re.search('oblique|transversus',m) else m
    sc=[('bone',bones)]+[(k,[op(m) for m in MUS[k]]) for k in order]
    go2(nm,sc,R,{},px,blur=1.3,turd=10,line=1.0,ao=(9,.7)); png(nm,520)
if __name__=='__main__':
    OUT.clear(); W={}; ALL=list(MUS)
    if 'arm' not in ARGS: body('mf',FRONT,ALL,860); body('mb',BACK,ALL,860)
    hu=load(Rr('humerus'))[0]; hd=hu[hu[:,2]>1315].mean(0); el_=hu[hu[:,2]<1062].mean(0)
    RT=lambda k,pat='right':[m for m in MUS[k] if pat in m]
    A3=[[('humerus',[Rr('humerus')])],[('radius',[Rr('radius')]),('ulna',[Rr('ulna')]),('hand',CARP+MC+PH)],[('clavicle',[Rr('clavicle')]),('scapula',[Rr('scapula')])],[('bi',RT('bi'))],[('tri',[x for x in RT('tri') if 'anconeus' not in x])]]
    f=group('am',A3,LAT,640,blur=1.6,turd=14,line=1.2,ao=(12,.7)); W['am']=[f(hd),f(el_)]
    for m in RT('bi')+RT('tri'): v=load(m)[0]; print(m,f(v[v[:,2].argmax()]),f(v[v[:,2].argmin()]))
    pickle.dump(dict(out=dict(OUT),W=W),open('muscles.pkl','wb')); print(W); [png(f'am{i}',360) for i in range(5)]
