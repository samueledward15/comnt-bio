# icons_src.py -> comnt-icons.js (replaces the LINE and SPOT tables)
import json,re,sys
ns={}; exec(open('' + __import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/icons_src.py').read(),ns)
obj=lambda d:'{\n'+',\n'.join(f"    {json.dumps(k)}: {json.dumps(v)}" for k,v in d.items())+'\n  }'
for f in sys.argv[1:]:
    s=open(f).read()
    for n in ('LINE','SPOT'): s=re.sub(rf'const {n} = \{{\n.*?\n  \}};',lambda m:f'const {n} = {obj(ns[n])};',s,count=1,flags=re.S)
    open(f,'w').write(s); print(f,len(ns['LINE']),len(ns['SPOT']))
