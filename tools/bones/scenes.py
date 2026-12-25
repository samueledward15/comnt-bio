from bones import *; import json,sys,pickle
ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth']
CV=['atlas','axis']+[o+' cervical vertebra' for o in ORD[2:7]]; TV=[o+' thoracic vertebra' for o in ORD]; LV=[o+' lumbar vertebra' for o in ORD[:5]]
rib=lambda i:[f'{s} {ORD[i-1]} rib' for s in('right','left')]
cart=[x for x in ID if 'costal cartilage' in x]
CR=['occipital bone','frontal bone','sphenoid bone','ethmoid','right temporal bone','left temporal bone','right parietal bone','left parietal bone']
TE=[x for x in ID if 'tooth' in x]; MD=['mandible']; FC=[x for x in ID if re.search(r'(zygomatic|lacrimal|nasal) bone|vomer|maxilla|palatine|concha',x)]
two=lambda n:[f'right {n}',f'left {n}']
def split(name,zc):   # sacrum / coccyx: cut the mesh at a height
    v,n,t=load(name); c=v[t][:,:,2].mean(1); return (v,n,t[c>=zc]),(v,n,t[c<zc])
if __name__=='__main__':
    v,n,t=load('sacrum'); 
    for z in range(790,940,8): m=np.abs(v[:,2]-z)<4; print(z,int(np.ptp(v[m][:,0])),end=' | ')
    print(); print({k:[int(x) for x in np.ptp(load(k)[0],0)] for k in ('atlas','fifth cervical vertebra','sixth thoracic vertebra','third lumbar vertebra')})
