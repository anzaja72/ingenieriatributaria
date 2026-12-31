#!/usr/bin/env python3
"""Cifras que la reparación tomó del texto conciliado y que el OCR del PDF firmado no confirma.
Las busca en la capa de texto del PDF (lectura independiente). Salida: data/work/ley2646/huecos.json"""
import json, pathlib, sys, difflib
from cotejo_2646 import oficial, pal
W = pathlib.Path(__file__).resolve().parent.parent/'data/work'
def main(previa):
    O = oficial(); L = {a['k']: a for a in json.loads(pathlib.Path(previa).read_text())['arts']}; pg = (W/'ley2646/capa_pdf.txt').read_text().split('\f'); out = []
    for k, a in L.items():
        t = [(w, p['pg']) for p in a['p'] for w in pal(p['x'])]; o = pal(O[k]); q = [x[0] for x in t]
        for op, i, j, u, v in difflib.SequenceMatcher(None, o, q, False).get_opcodes():
            d = [w for w in o[i:j] if w.isdigit() and w not in q[u:v]]
            if op == 'equal' or not d: continue
            P = t[min(u, len(t)-1)][1]; capa = ' '+' '.join(' '.join(pal(x)) for x in pg[P-2:P+1])+' '; ctx = o[max(0, i-2):j+2]
            falta = [w for n, w in enumerate(ctx) if w.isdigit() and w in d and not any(' '+' '.join(ctx[max(0, n-b):n+c])+' ' in capa for b, c in ((2, 1), (1, 2), (0, 3)))]
            if falta: out.append(dict(art=k, pag=P, cifras=falta, oficial=' '.join(o[max(0, i-6):j+4])[:260], escaneo=' '.join(q[u:v])[:80]))
    return out
if __name__ == '__main__':
    r = main(sys.argv[1]); (W/'ley2646/huecos.json').write_text(json.dumps(r, ensure_ascii=False, indent=1)); print(len(r)); [print(x['art'], x['pag'], x['cifras'], '|', x['oficial'], '| ESC', x['escaneo']) for x in r]
