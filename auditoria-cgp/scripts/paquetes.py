#!/usr/bin/env python3
"""Paquetes de lectura: artículo de origen + texto de cada destino. Salida data/work/paquetes/pN.txt"""
import json, pathlib, collections
from resolve import nk
W=pathlib.Path(__file__).resolve().parent.parent/'data/work'; (W/'paquetes').mkdir(exist_ok=True); N={}
def norm(s):
    if s not in N:
        f=W/'normas'/(s+'.json'); N[s]=json.loads(f.read_text()) if f.exists() else None
    return N[s]
R=[json.loads(l) for l in open(W/'resueltas.jsonl')]; G=collections.OrderedDict()
for r in R:
    if r['uso']!='operativa' or r['cls'] in('inexistente','pendiente'): G.setdefault((r['o'],r['ai']),[]).append(r)
vistos=set()
def bloque(k,rs):
    a=norm(k[0])['arts'][k[1]]; o=['\n======== ORIGEN %s art. %s %s'%(k[0],a['k'],a['st'] or '')]
    ps=sorted({r['p'] for r in rs}); keep={0}|{q for p in ps for q in(p-1,p,p+1)}
    o+=['  '+p['x'][:1300] for i,p in enumerate(a['p']) if i in keep]
    for r in rs: o.append('-- [%d] «%s» → %s art. %s %s | %s%s%s'%(r['id'],r['frag'][:110],r['dest'],r['art'],','.join(r['sub']),r['cls'],' FALTA '+str(r['subfalta']) if r.get('subfalta') else '',' MUERTA '+str(r['submuerta']) if r.get('submuerta') else ''))
    for d in dict.fromkeys((r['dest'],r['art']) for r in rs):
        n=norm(d[0]); t=next((x for x in n['arts'] if nk(x['k'])==nk(d[1])),None) if n else None
        if t: o.append('   DESTINO %s %s: %s'%(d[0],d[1],' / '.join(p['x'] for p in t['p'])[:850]))
    return '\n'.join(o)
B=[(k,bloque(k,v)) for k,v in G.items()]; tot=sum(len(b) for _,b in B); n=5; cur=[];acc=0;i=0
for k,b in B:
    cur.append(b); acc+=len(b)
    if acc>=tot/n*(i+1) and i<n-1: (W/f'paquetes/p{i}.txt').write_text('\n'.join(cur)); cur=[]; i+=1
(W/f'paquetes/p{i}.txt').write_text('\n'.join(cur)); print(len(G),'artículos',tot)
