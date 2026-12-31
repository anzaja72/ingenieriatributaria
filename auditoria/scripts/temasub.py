#!/usr/bin/env python3
"""Señala remisiones cuya sub-unidad existe pero cuyo contexto se parece más a otra sub-unidad del mismo artículo (renumeraciones). Salida: data/work/temasub.json"""
import json, re, math, pathlib
from collections import Counter
from resolve import limpia, nk
W = pathlib.Path(__file__).resolve().parent.parent/'data/work'
STOP = set('para como este esta estos estas dicho dicha cuando sobre entre desde hasta artículo articulo numeral literal parágrafo inciso estatuto tributario decreto efectos dispuesto previsto siguiente siguientes deberá podrá serán caso será sean conformidad presente trata refiere cual cuales según'.split())
def tok(s): return [w[:7] for w in re.findall(r'[a-záéíóúñ]{4,}', s.lower()) if w not in STOP]
N = {}
def norma(s):
    if s not in N: N[s] = json.loads((W/'normas'/(s+'.json')).read_text())
    return N[s]
def unidades(a):
    U = {}; cur = None
    for i, p in enumerate(a['p']):
        y = re.sub(r'\s+', ' ', limpia(p)).strip(); k = None
        m = re.match(r'(\d+)[\.\)º]', y)
        if i and m: k = 'num:'+m[1]
        m = re.match(r'([a-zñ])\)', y, re.I)
        if i and m: k = 'lit:'+m[1].lower()
        m = re.match(r'PAR[ÁA]GRAFO\s+(\d+)', y, re.I)
        if i and m: k = 'par:'+m[1]
        if k: cur = k
        if cur: U.setdefault(cur, []); U[cur] += tok(y)
    return U
C = json.loads((W/'catalogo.json').read_text()); out = []; vistos = set(); cache = {}
for l in open(W/'resueltas.jsonl'):
    r = json.loads(l)
    if r['uso'] != 'normativa' or r['cls'] not in ('vigente','sustituido','parcial') or not r['sub'] or r['dest'] not in C or (r['o'] == r['dest'] and r['oa'] == r['art']): continue
    dk = (r['dest'], r['art']); a = C[r['dest']]['arts'][r['art']]
    if dk not in cache: cache[dk] = unidades(norma(r['dest'])['arts'][a['i']])
    U = cache[dk]; o = norma(r['o'])['arts'][r['ai']]; x = o['p'][r['p']]['x']
    ctx = set(tok(re.sub('<[^>]*>', '', o['p'][0]['x'][:260]+' '+x[max(0, r['ini']-350):r['ini']]+' '+x[r['fin']:r['fin']+350])))
    for s in r['sub']:
        g = s.split(':')[0]; H = {k: set(v) for k, v in U.items() if k.startswith(g+':')}
        if s not in H or len(H) < 2: continue
        df = Counter(w for v in H.values() for w in v)
        sc = {k: sum(math.log(1+len(H)/df[w]) for w in v & ctx)/math.sqrt(4+len(v)) for k, v in H.items()}
        b = max(sc, key=sc.get)
        if sc[b] > 1.0 and sc[b] > 1.9*sc[s]+0.3:
            key = (r['o'], r['oa'], dk, s)
            if key in vistos: continue
            vistos.add(key); out.append(dict(id=r['id'], o=r['o'], oa=r['oa'], dest=r['dest'], art=r['art'], sub=s, mejor=b, sc=[round(sc[s], 2), round(sc[b], 2)], ctx=x[max(0, r['ini']-160):r['fin']+160]))
out.sort(key=lambda z: -(z['sc'][1]-z['sc'][0])); (W/'temasub.json').write_text(json.dumps(out, ensure_ascii=False, indent=1)); print(len(out))
