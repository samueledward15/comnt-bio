from go import *
def classer(name):
    v=load(name)[0]; lo,hi=v.min(0),v.max(0); X0=(lo[0]+hi[0])/2; w=np.sort(v[np.abs(v[:,0]-X0)<2][:,1]); i=np.diff(w).argmax(); Y=w[i+1]   # Y = back wall of the canal
    def f(p):
        x=np.abs(p[...,0]-X0); y=p[...,1]-Y; z=p[...,2]-lo[2]; k=np.full(x.shape,'ring',dtype=object)
        k[y<-14.4]='cen'; k[(y>=-14.4)&(x>21.5-.12*(y+6))&(z>19)]='trans'; k[(x<5.5+.05*y)&(y>8.5)]='spine'
        k[(k=='ring')&(z>27)&(x>8.5)&(y>-6)]='sup'; k[(k=='ring')&(z<17)&(y>-3)]='inf'; return k
    return f
def split_ids(r,R,cl):   # cl: key → (classer, prefix)
    H,W=r['i'].shape; yy,xx=np.mgrid[0:H,0:W]; s=r['s']; P=np.stack([(xx-r['pad'])/s+r['lo'][0],(yy-r['pad'])/s+r['lo'][1],r['z']/s],-1)@R; new=np.full((H,W),-1,np.int32); keys=[]
    for j,k in enumerate(r['keys']):
        m=r['i']==j
        if k in cl:
            q=cl[k][0](P); 
            for c in ('cen','ring','trans','sup','inf','spine'): keys.append(cl[k][1]+c); new[m&(q==c)]=len(keys)-1
        else: keys.append(k); new[m]=len(keys)-1
    # smooth the borders between the parts
    al=new>=0; best=np.zeros((H,W)); out=new.copy()
    for j in range(len(keys)):
        g=ndi.gaussian_filter((new==j).astype(float),2.2); u=al&(g>best); out[u]=j; best=np.maximum(best,g)
    r['i']=np.where(al,out,-1); r['keys']=keys; return r
C=dict(cen=('#F6E3B4','#DDBB78','#FFF6DC'),ring=('#A9D3EA','#78B0D0','#D9EFFA'),trans=('#C7E08F','#9CC25A','#E8F5C8'),sup=('#F2B0A4','#D98374','#FBD9D2'),inf=('#D3B3E2','#A97FC0','#EBDCF2'),spine=('#F5D44E','#D9AE1E','#FCEFA6'))
PO=BACK@rot('z',52); PO=np.array([[1,0,0],[0,1,0],[0,0,1]])@PO
def go(n,scene,R,cl,px,**k):
    r=split_ids(render(scene,R,px),R,cl); o=vector(r,turd=16,**k); OUT[n]=dict(w=r['W']*2,h=r['H']*2,s=r['s']*2,p=o); open(f'o_{n}.svg','w').write(svg(o,r['W'],r['H'],lambda q:C.get(q.split('_')[-1],B['c']),k=2,sw=5))
L3='third lumbar vertebra'; L2='second lumbar vertebra'
go('lt',[('v',[L3])],TOP,{'v':(classer(L3),'')},430); go('lb',[('v',[L3])],BACK,{'v':(classer(L3),'')},430)
go('pair',[('y',[L2]),('x',[L3]),('d1',[NAME['FMA16034']])],PO,{'y':(classer(L2),'y_'),'x':(classer(L3),'x_')},480)
if __name__=='__main__': pickle.dump({k:OUT[k] for k in('lt','lb','pair')},open('l3.pkl','wb'))
