#!/usr/bin/env python3
"""Agrupa remisiones problemáticas vivas en casos (origen-artículo + destino). Salida data/work/casos.json"""
import json, re, pathlib
from collections import OrderedDict
W=pathlib.Path(__file__).resolve().parent.parent/'data/work'
C=json.loads((W/'catalogo.json').read_text()); D={'derogado','inexequible','nulo','decaido'}
N={}
def norm(s):
    if s not in N: N[s]=json.loads((W/'normas'/(s+'.json')).read_text())
    return N[s]
G=OrderedDict()
for l in open(W/'resueltas.jsonl'):
    r=json.loads(l)
    if r['uso']!='normativa' or r['oest'] in D or r['o']=='ley_1943_2018': continue
    t='muerto' if r['cls'] in D else 'inexistente' if r['cls']=='inexistente' else 'sub_ausente' if r.get('subfalta') else 'sub_muerta' if r.get('submuerta') else 'conflicto' if r.get('conflicto') else None
    if not t: continue
    k=(r['o'],r['oa'],r['dest'],r['art'],t)
    a=norm(r['o'])['arts'][r['ai']]; x=a['p'][r['p']]['x']
    g=G.setdefault(k,dict(tipo=t,origen=r['o'],art_origen=r['oa'],titulo_origen=a['t'][:120],estado_origen=r['oest'],nota_origen=a['ev'][:160],destino=r['dest'],art_destino=r['art'],cls=r['cls'],link=[r['link'],r['lart']],sub=r['sub'],subfalta=r.get('subfalta'),submuerta=r.get('submuerta'),ids=[],ctx=[]))
    g['ids'].append(r['id'])
    if len(g['ctx'])<2: g['ctx'].append(x[max(0,r['ini']-260):r['ini']]+'»'+x[r['ini']:r['fin']]+'«'+x[r['fin']:r['fin']+200])
    d=C.get(r['dest'],{}).get('arts',{}).get(r['art']); g['destino_info']=(d['t'][:110]+' | '+d['ev'][:200]) if d else None
L=[dict(caso=i,**g) for i,g in enumerate(G.values())]; (W/'casos.json').write_text(json.dumps(L,ensure_ascii=False,indent=1))
from collections import Counter
print(len(L),Counter((c['origen'],c['tipo']) for c in L))
