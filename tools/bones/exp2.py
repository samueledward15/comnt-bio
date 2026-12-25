import pickle,json,gzip
M=pickle.load(open('/tmp/bp/limb.pkl','rb')); out={}
for n,o in M.items():
    P={};C={}
    for k,p in o['p'].items():
        q=[p['f'],p['d'],p['l'],p['e']]
        while q and not q[-1]: q.pop()
        P[k]=q; C[k]=p['c']
    out[n]=dict(w=o['w'],h=o['h'],p=P,c=C)
js='/* Comnt bone art · the limbs. Made from BodyParts3D, (c) DBCLS, CC BY-SA 2.1 Japan; same licence as bone-art.js. Made by tools/bones/limb.py. */\nObject.assign(window.BoneArt.S, '+json.dumps(out,separators=(',',':'))+');\n'
open('/home/claude/comnt-bio/labs/bone-art-limbs.js','w').write(js); print(len(js)//1000,'KB',len(gzip.compress(js.encode()))//1000,'gz',{k:(v['w'],v['h'],list(v['c'].items())[:4]) for k,v in out.items() if k in('shf','shb','shl','arm','tw0','pelv','pelvf','hiplat','leg','skf','skb','hand','foot')})
