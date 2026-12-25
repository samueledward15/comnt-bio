import pickle,json,gzip
D=pickle.load(open('/tmp/bp/muscles.pkl','rb')); M=D['out']; out={}
for n,o in M.items():
    P={};C={}
    for k,p in o['p'].items():
        q=[p['f'],p['d'],p['l'],p['e']]
        while q and not q[-1]: q.pop()
        P[k]=q; C[k]=p['c']
    out[n]=dict(w=o['w'],h=o['h'],p=P,c=C)
js='/* Comnt bone art · the muscular system (front, back) and the arm with biceps and triceps. Made from BodyParts3D, (c) DBCLS, CC BY-SA 2.1 Japan; same licence as bone-art.js. Made by tools/bones/muscles.py. */\nObject.assign(window.BoneArt.S, '+json.dumps(out,separators=(',',':'))+');\nObject.assign(window.BoneArt.PIVOT, '+json.dumps(D['W'],separators=(',',':'))+');\nObject.assign(window.BoneArt.PAL, { meat2: ["#C95A52", "#A33E3B", "#E08A80", "#6B1622"], hot: ["#F0A030", "#CF7D16", "#FFD27A", "#7A4308"] });\n'
open('/home/claude/comnt-bio/labs/bone-art-muscles.js','w').write(js); print(len(js)//1000,'KB',len(gzip.compress(js.encode()))//1000,'gz',{k:(v['w'],v['h'],v['c']) for k,v in out.items()})
