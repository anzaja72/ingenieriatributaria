#!/usr/bin/env python3
"""Une dos lecturas OCR de la Ley 2646 de 2026 (200 ppp y reducida) renglón por renglón: gana la que reconoce más palabras.
Salida: data/work/ley2646/parrafos.json y texto.txt. Las lecturas salen de ocr_vision.swift y quedan guardadas en ley2646/ y ley2646_b/."""
import pathlib, re, json
from collections import Counter
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work/ley2646'; L = []; V = set()
for c in json.loads((ROOT/'scripts/alcance.json').read_text())['centrales']:
    for a in json.loads((ROOT/'data/work/normas'/(c+'.json')).read_text())['arts']:
        for p in a['p']: V.update(re.findall(r'[a-záéíóúüñ]{2,}|\d+', p['x'].lower()))
def filas(f):
    R = [l.split('\t') for l in f.read_text().split('\n') if l]
    R = [(float(r[0]), float(r[1]), float(r[2]), float(r[3]), r[5]) for r in R]
    R = sorted((r for r in R if r[1] > .078 and not (r[1] > .84 and re.fullmatch(r'\d{1,3}', r[4].strip()))), key=lambda r: r[1]); F = []
    for r in R:
        if F and abs((F[-1][0][1]+F[-1][0][3]/2)-(r[1]+r[3]/2)) < .006: F[-1].append(r)
        else: F.append([r])
    return [(min(r[1] for r in q), max(r[1]+r[3] for r in q), ' '.join(r[4] for r in sorted(q))) for q in F]
def vale(t): return sum(len(w) if w in V else -1 for w in re.findall(r'[a-záéíóúüñ]+|\d+', t.lower()))
cambios = 0
for f in sorted(W.glob('p-*.tsv')):
    pg = int(f.stem[2:]); A = filas(f); B = filas(W.parent/'ley2646_b'/f.name); usado = set(); out = []
    for y0, y1, t in A:
        j = next((j for j, b in enumerate(B) if j not in usado and abs((b[0]+b[1])/2-(y0+y1)/2) < .006), None)
        if j is not None:
            usado.add(j)
            if vale(B[j][2]) > vale(t): t = B[j][2]; cambios += 1
        out.append((y0, y1, t))
    out += [b for j, b in enumerate(B) if j not in usado and vale(b[2]) > 8 and all(abs((b[0]+b[1])/2-(a[0]+a[1])/2) > .008 for a in A)]
    L += [(pg, *r) for r in sorted(out)]
P = []; ant = None
for pg, y0, y1, t in L:
    nuevo = ant is None or (pg == ant[0] and y0-ant[1] > .0085) or re.match(r'(AR[TI]|Art[ií]culo \d|Par[áa]grafo|T[ÍI]TULO|CAP[ÍI]TULO|\d{1,2}(\.\d+)*[.)] |[a-zñ]\) )', t)
    if nuevo: P.append(dict(pg=pg, x=t))
    else: P[-1]['x'] = P[-1]['x']+t if re.search(r'\d ?-$', P[-1]['x']) else P[-1]['x'][:-1]+t if P[-1]['x'].endswith('-') else P[-1]['x']+' '+t
    ant = (pg, y1)
json.dump(P, open(W/'parrafos.json', 'w'), ensure_ascii=False, indent=0); (W/'texto.txt').write_text('\n'.join(f"[{p['pg']}] {p['x']}" for p in P)); print(len(P), sum(len(p['x']) for p in P), 'renglones tomados de la segunda lectura', cambios)
