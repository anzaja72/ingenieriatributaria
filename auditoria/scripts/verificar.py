#!/usr/bin/env python3
"""Verificador independiente: no usa parse.py ni extract.py. Comprueba (1) SHA-256 de cada respuesta, (2) que cada párrafo de Lean está en el HTML crudo
del origen, (3) que el fragmento decodificado de Lean coincide, (4) que cada artículo destino existente tiene encabezado o ancla en el HTML crudo del destino."""
import json, re, hashlib, html, pathlib, sys
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'
M = [json.loads(l) for l in open(ROOT/'data/manifiesto.jsonl')]
def plano(b):
    for enc in ('utf-8', 'latin-1'):
        try: t = b.decode(enc); break
        except UnicodeDecodeError: pass
    if enc == 'latin-1': t = b.decode('cp1252', 'replace')
    t = re.sub(r'(?is)<(script|style)\b.*?</\1>|<!--.*?-->', '', t); return html.unescape(re.sub(r'<[^>]*>', '', t))
def llave(s): return re.sub(r'[^0-9A-Za-zÀ-ÿ]', '', html.unescape(s))
def carga(slug): 
    A = [m for m in M if (m['slug'] == slug or m['slug'].split(':')[-1] == slug or re.sub(r':pr\d+$', '', m['slug']).split(':')[-1] == slug) and m['http'] == 200]
    return [plano((ROOT/'data/raw'/m['archivo']).read_bytes()) for m in A]
def gramas(slug, ps):
    t = llave((W/'ley2646/capa_pdf.txt').read_text()).lower(); G = {t[i:i+6] for i in range(len(t)-5)}; out = []
    for k, x in ps:
        q = llave(x).lower(); g = [q[i:i+6] for i in range(len(q)-5)]
        if g and sum(y in G for y in g)/len(g) < .5: out.append(k)
    return slug, out, len(ps)
def origen(a):
    if a[0] == 'ley_2646_2026': return gramas(*a)
    slug, ps = a; T = llave(' '.join(carga(slug))); return slug, [k for k, x in ps if llave(x) not in T], len(ps)
def destino(a):
    slug, arts = a; T = ' '.join(carga(slug)+carga(slug+'.js')) if slug != 'ley_2646_2026' else (W/'ley2646/capa_pdf.txt').read_text()+' '+(W/'ley2646/conciliado.txt').read_text(); K = {re.sub(r'[\s.ºo°]+$', '', re.sub(r'\s', '', m[1])).upper() for m in re.finditer(r'(?i)art(?:[íiÍI]culo|\.)?s?\s*[:.]?\s*(\d[\d.]*(?:\s?-\s?\d+)?(?:-?[A-Z]\b)?)', T)}
    K |= {re.sub('-(?=[A-Z])', '', k) for k in K}; return slug, [x for x in arts if x not in K], len(arts)
def main():
    mal = [m['slug'] for m in M if m.get('sha256') and m['http'] == 200 and hashlib.sha256((ROOT/'data/raw'/m['archivo']).read_bytes()).hexdigest() != m.get('sha256_publicado', m['sha256'])]
    mal += [a['slug'] for a in json.loads((ROOT/'data/aportados.json').read_text()) if hashlib.sha256((ROOT/'data/raw'/a['archivo']).read_bytes()).hexdigest() != a['sha256']]
    R = {r['id']: r for r in map(json.loads, open(W/'resueltas.jsonl'))}; O = defaultdict(dict); nf = 0; idv = set()
    for f in sorted((ROOT/'lean/Auditoria').glob('Ref*.lean')):
        P = {}
        for l in f.read_text().split('\n'):
            m = re.match(r'def (p\d+) : Nat := 0x(\w+)', l)
            if m: P[m[1]] = bytes.fromhex(m[2])
            m = re.match(r'def r\d+ : Remision := ⟨(\d+), (p\d+), 0x(\w+), (\d+), (\d+),', l)
            if m:
                r = R[int(m[1])]; idv.add(r['id']); b = P[m[2]]; fr = bytes.fromhex(m[3]); c = int(m[4]); assert b[len(b)-c-int(m[5]):len(b)-c] == fr and fr.decode() == r['frag'], r['id']; nf += 1
                O[r['o']][(r['o'], r['ai'], r['p'])] = b.decode()
    assert idv == set(R); D = defaultdict(set)
    for r in R.values():
        if r['cls'] not in ('inexistente', 'pendiente', 'creado'): D[r['dest']].add(r['art'])
    with ProcessPoolExecutor(8) as ex: o = list(ex.map(origen, [(k, list(v.items())) for k, v in O.items()])); d = list(ex.map(destino, [(k, sorted(v)) for k, v in D.items()]))
    rep = dict(respuestas=len(M), sha_mal=mal, fragmentos=nf, parrafos=sum(x[2] for x in o if x[0] != 'ley_2646_2026'), parrafos_sin_hallar=[k for x in o if x[0] != 'ley_2646_2026' for k in x[1]], ley_parrafos=sum(x[2] for x in o if x[0] == 'ley_2646_2026'), ley_dudosos=[k for x in o if x[0] == 'ley_2646_2026' for k in x[1]], destinos=sum(x[2] for x in d), destinos_sin_encabezado={x[0]: x[1] for x in d if x[1]})
    (W/'verificacion.json').write_text(json.dumps(rep, ensure_ascii=False, indent=1)); print({k: (len(v) if not isinstance(v, int) else v) for k, v in rep.items()}); print(json.dumps(rep['destinos_sin_encabezado'], ensure_ascii=False)[:1500]); print(rep['parrafos_sin_hallar'][:8], mal[:5])
if __name__ == '__main__': main()
