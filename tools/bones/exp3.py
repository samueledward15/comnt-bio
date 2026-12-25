import pickle,json,gzip
D=pickle.load(open('/tmp/bp/joints.pkl','rb')); M=D['out']; out={}
for n,o in M.items():
    if n in('hd3',): continue
    P={};C={}
    for k,p in o['p'].items():
        q=[p['f'],p['d'],p['l'],p['e']]
        while q and not q[-1]: q.pop()
        P[k]=q; C[k]=p['c']
    out[n]=dict(w=o['w'],h=o['h'],p=P,c=C)
js='/* Comnt bone art · joints, ligaments, the calf and the baby skull. Made from BodyParts3D, (c) DBCLS, CC BY-SA 2.1 Japan; same licence as bone-art.js. The knee ligaments, the cartilage caps and the fibrous tissue are our own additions. Made by tools/bones/joints.py. */\nObject.assign(window.BoneArt.S, '+json.dumps(out,separators=(',',':'))+');\nwindow.BoneArt.PIVOT = '+json.dumps(D['W'],separators=(',',':'))+';\nObject.assign(window.BoneArt.PAL, { band: ["#F4EFE2", "#D2C8AE", "#FFFFFF", "#8F8770"], meat: ["#DC6A60", "#B94A44", "#EF9F94", "#7D1C28"], skin: ["#F3DCC4", "#E3C2A2", "#FBEEE0", "#B08A66"] });\n'
open('/home/claude/comnt-bio/labs/bone-art-joints.js','w').write(js); print(len(js)//1000,'KB',len(gzip.compress(js.encode()))//1000,'gz')
