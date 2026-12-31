#!/usr/bin/env python3
"""Coteja la Ley 2646 (PDF aportado, OCR) con el texto conciliado que publica la Cámara (camara.gov.co).
Salida: data/work/cotejo_2646.json {articulo: {parecido, difs}}"""
import json, pathlib, re, difflib, unicodedata, subprocess
from concurrent.futures import ProcessPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'; D = W/'ley2646'
def pal(s):
    s = unicodedata.normalize('NFD', s.lower()); s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.findall(r'[a-z]+|\d+', s)
def oficial():
    m = [json.loads(l) for l in open(ROOT/'data/manifiesto.jsonl')]; r = [x for x in m if x['slug'] == 'camara_texto_conciliado_rescate'][-1]
    t = subprocess.run(['pdftotext', '-layout', str(ROOT/'data/raw'/r['archivo']), '-'], capture_output=True, text=True).stdout
    i = [m.end() for m in re.finditer(r'(?m)^\s*DECRETA:?\s*$', t)][-1]; t = t[i:]
    t = re.sub(r'(?m)^\s*\d{3}\s*$', '', t.replace('\f', '\n')); A = {}; n = 0; pos = []
    for m in re.finditer(r'(?m)^ {0,14}ART[ÍI]CULO\s+(?:nuevo\s+)?(\d+)[\s°.o]', t, re.I):
        if int(m[1]) == n+1 : n += 1; pos.append((n, m.start()))
    for k, (n, a) in enumerate(pos): A[str(n)] = t[a: pos[k+1][1] if k+1 < len(pos) else len(t)]
    return A
def comp(x):
    k, a, b = x; p, q = pal(a), pal(b); s = difflib.SequenceMatcher(None, p, q, False)
    return k, round(s.ratio(), 4), [(' '.join(p[i:j]), ' '.join(q[u:v])) for o, i, j, u, v in s.get_opcodes() if o != 'equal']
if __name__ == '__main__':
    O = oficial(); L = {a['k']: ' '.join(p['x'] for p in a['p']) for a in json.loads((W/'normas/ley_2646_2026.json').read_text())['arts']}
    with ProcessPoolExecutor(6) as ex: R = {k: dict(parecido=r, difs=d) for k, r, d in ex.map(comp, [(k, O[k], L[k]) for k in L if k in O])}
    (W/'cotejo_2646.json').write_text(json.dumps(R, ensure_ascii=False))
    print('oficial', len(O), 'ley', len(L), 'cotejados', len(R)); print('≥.98:', sum(r['parecido'] >= .98 for r in R.values()), '≥.95:', sum(r['parecido'] >= .95 for r in R.values()))
    print('menores:', sorted((r['parecido'], int(k)) for k, r in R.items())[:25])
