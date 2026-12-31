#!/usr/bin/env python3
"""Efecto de las derogatorias de la Ley 2646 de 2026 (art. 166) sobre las remisiones que antes llegaban a un artículo vivo.
La tabla se leyó en la imagen de las páginas 205 y 206. Salida: data/work/efecto_2646.json"""
import json, pathlib
W = pathlib.Path(__file__).resolve().parent.parent/'data/work'; ET = 'estatuto_tributario'
P, E27 = 'promulgación', '2027-01-01'
DER = [(ET,'243',None,P),(ET,'643','num:11',P)]+[('ley_2277_2022',a,None,P) for a in ('50','51','52','53')]+[
 (ET,'616-1','par:2',P),(ET,'617','par:1',P),(ET,'617','par:?',P)]+[(ET,'424','num:'+n,E27) for n in ('5','6','7','16')]+[
 (ET,'428','lit:j',E27),(ET,'465',None,E27),(ET,'468-1','num:2',E27),(ET,'468-1','num:3',E27),(ET,'476','num:20',E27),(ET,'476','num:21',E27),(ET,'481','lit:d',E27),
 ('ley_0633_2000','108',None,E27),('ley_1816_2016','33',None,E27)]+[('ley_0223_1995',str(n),None,P) for n in [*range(147,156),158]]+[
 ('ley_1607_2012','146',None,P),('ley_1762_2015','31',None,P),('ley_1450_2011','238',None,P),('ley_1819_2016','222','par:1',P),
 (ET,'764','par:3',E27),(ET,'906','num:11',E27),(ET,'912','inc:2',E27)]+[(ET,a,None,E27) for a in ('292-3','294-3','295-3','296-3','297-3','298-8')]+[(ET,'254-1',None,E27)]
def main():
    C = json.loads((W/'catalogo.json').read_text())
    for n, a, u, d in DER: assert a in C[n]['arts'] and (u is None or u in C[n]['arts'][a]['sub']), (n, a, u)
    T = {(n, a, u): d for n, a, u, d in DER}; out = []
    for l in open(W/'resueltas.jsonl'):
        r = json.loads(l)
        for u in [None]+r['sub']:
            d = T.get((r['dest'], r['art'], u))
            if d: out.append(dict(id=r['id'], o=r['o'], oa=r['oa'], dest=r['dest'], art=r['art'], sub=u, desde=d, uso=r['uso'], oest=r['oest'], posterior=bool(r.get('posterior')), origen_derogado=any((r['o'], r['oa'], None) == k for k in T))); break
    (W/'efecto_2646.json').write_text(json.dumps(dict(derogadas=DER, afectadas=out), ensure_ascii=False, indent=1)); return out
if __name__ == '__main__':
    o = main(); v = [x for x in o if x['uso'] == 'normativa' and not x['posterior'] and x['oest'] not in ('derogado','inexequible','nulo','decaido') and not x['origen_derogado']]
    print(len(o), 'remisiones a lo derogado;', len(v), 'normativas vivas en', len({(x['o'], x['oa']) for x in v}), 'artículos')
