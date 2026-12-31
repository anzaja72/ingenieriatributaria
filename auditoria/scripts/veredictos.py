#!/usr/bin/env python3
"""Une los veredictos de revisión (por id de remisión) y lista los marcados sin veredicto. Salida: data/work/veredictos.json"""
import json, glob, pathlib
W = pathlib.Path(__file__).resolve().parent.parent/'data/work'
from correcciones import MAPA, SUB
def main():
    pk = {}
    for f in glob.glob(str(W/'pkg_*.json')):
        d = json.loads(open(f).read())
        for c in (d.get('casos', []) if isinstance(d, dict) else d):
            if isinstance(c, dict) and 'caso' in c: pk[c['caso']] = c['ids']
    V = {}
    for f in ('rev_dur1','rev_dur2','rev_leyes_ru','rev_et','rev_extra'):
        p = W/(f+'.json')
        if not p.exists(): continue
        d = json.loads(p.read_text())
        for c in d['casos']:
            for i in c.get('ids') or pk.get(c['caso'], []): V[i] = (c['veredicto'], c.get('nota', ''), f)
        for c in d['tema']: V[c['id']] = (c['veredicto'], c.get('nota', ''), f)
        for q in d['problemas']:
            for i in q['ids']: V[i] = ('problema', q['clave'], f)
    for i, m in MAPA.items(): V[i] = ('error_extractor', 'corregido: '+m[6], 'correcciones') if V.get(i, ('',))[0] != 'problema' else V[i]
    C = json.loads((W/'casos.json').read_text()); falta = [c for c in C if any(i not in V for i in c['ids'])]
    (W/'veredictos.json').write_text(json.dumps({str(k): v for k, v in sorted(V.items())}, ensure_ascii=False)); return V, C, falta
if __name__ == '__main__':
    from collections import Counter
    V, C, F = main(); print(len(V), Counter(v[0] for v in V.values())); print('casos', len(C), 'sin veredicto', len(F))
    for c in F: print(c['tipo'], c['origen'][:20], c['art_origen'], '→', c['destino'], c['art_destino'], c['cls'], c['subfalta'], c['submuerta'], c['ids'][:4])
