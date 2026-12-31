#!/usr/bin/env python3
"""Citas de las 27 normas a numerales, literales, parágrafos o incisos que ya no están en el texto nuevo de un artículo que la Ley 2646 reescribe entero."""
import json, re, pathlib
from resolve import subunidades, nk, NOMP
from correcciones import CTX
from extract import amendctx
W = pathlib.Path(__file__).resolve().parent.parent/'data/work'; T = {}
for a in json.loads((W/'normas/ley_2646_2026.json').read_text())['arts']:
    ctx = CTX.get(('ley_2646_2026', a['k'])) or amendctx(a); cr = None
    if not ctx: continue
    for p in a['p'][1:]:
        m = re.match(r'["“]?Art[íi]culo (\d+(?:-\d+)?[A-Z]?)[°º]?\.? ', p['x'])
        if m: cr = T.setdefault((ctx, nk(m[1])), dict(p=[], a=a['k']))
        if cr: cr['p'].append(p)
if __name__ == '__main__':
    print(len(T), 'artículos reescritos o creados')
    for l in open(W/'resueltas.jsonl'):
        r = json.loads(l); t = T.get((r['dest'], r['art']))
        if not t or r.get('posterior') or r['uso'] != 'normativa' or r['oest'] in ('derogado', 'inexequible', 'nulo', 'decaido'): continue
        S = subunidades(t); f = [u for u in r['sub'] if u not in S and u not in r.get('subfalta', [])]
        if f: x = json.loads((W/'normas'/(r['o']+'.json')).read_text())['arts'][r['ai']]['p'][r['p']]['x']; print(r['id'], r['o'][:14], r['oa'], '→', r['dest'][:14], r['art'], f, 'art. 2646:', t['a'], '|', x[max(0, r['ini']-110):r['fin']+50])
