#!/usr/bin/env python3
"""Lee artículos. Uso: lee.py [-m largo] norma:art[,art...] ..."""
import json,sys,pathlib
N=pathlib.Path(__file__).resolve().parent.parent/'data/work/normas'; a=sys.argv[1:]; M=3000
if a[0]=='-m': M=int(a[1]); a=a[2:]
for q in a:
    s,ks=q.split(':'); d=json.loads((N/(s+'.json')).read_text())
    for k in ks.split(','):
        for x in d['arts']:
            if x['k'].upper()==k.upper(): print('###',s,k,x['st'] or ''); print('\n'.join('  '+p['x'] for p in x['p'])[:M])
