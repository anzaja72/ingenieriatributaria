#!/usr/bin/env python3
"""Convierte el OCR de la Ley 2646 de 2026 al mismo formato de las demás normas y corrige las confusiones o/a del OCR con el vocabulario de las normas ya descargadas.
Salida: data/work/normas/ley_2646_2026.json y data/work/ley2646/correcciones.json"""
import json, re, pathlib
from collections import Counter
from itertools import combinations
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'; SL = 'ley_2646_2026'
V = Counter()
for c in json.loads((ROOT/'scripts/alcance.json').read_text())['centrales']:
    if c != SL:
        for a in json.loads((W/'normas'/(c+'.json')).read_text())['arts']:
            for p in a['p']: V.update(re.findall(r'[a-záéíóúüñ]+', p['x'].lower()))
COR = Counter()
PAL = {'ortículo': 'artículo', 'ortículos': 'artículos', 'articulo': 'artículo', 'articulos': 'artículos', 'porágrafo': 'parágrafo', 'parágrofo': 'parágrafo', 'ortícuio': 'artículo', 'rtículo': 'artículo', 'orticulo': 'artículo'}
def palabra(w):
    l = w.lower()
    if l in PAL: n = PAL[l]
    elif len(l) < 4 or V[l] >= 2: return w
    else:
        # solo o→a, que es la confusión de este OCR; nunca al revés, para no cambiar palabras válidas
        pos = [i for i, c in enumerate(l) if c == 'o']; cand = {''.join('a' if i in q else c for i, c in enumerate(l)) for n in (1, 2) for q in combinations(pos, n)}
        cand = [c for c in cand if V[c] >= 5]
        if not cand: return w
        n = max(cand, key=lambda c: V[c])
    r = n.upper() if w.isupper() else n[0].upper()+n[1:] if w[0].isupper() else n
    if r != w: COR[(w, r)] += 1
    return r
FEM = 'ley|presente ley|vigencia|tarifa|base|nación|sanción|dian|unidad|dirección|renta|retención|venta|entidad|totalidad|obligación|declaración|constitución|fecha|sociedad|resolución|misma|contribución|cotización|regla'
def limpia(x):
    x = re.sub(r'[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+', lambda m: palabra(m[0]), x)
    x = re.sub(r'(?i)\b(de|a|en|por|con|para|que|y|o)?\s?\blo (?=(?:%s)\b)' % FEM, lambda m: m[0].replace('lo ', 'la ').replace('Lo ', 'La '), x)
    x = re.sub(r'\bEsta(?:turo|tulo) Tri\w+', 'Estatuto Tributario', x); x = re.sub(r'(\d) ?- ?(\d)', r'\1-\2', x) if re.search(r'art[íi]culo', x) else x
    return x
P = json.loads((W/'ley2646/parrafos.json').read_text()); A = []; esp = 1
for p in P:
    x = limpia(p['x']); m = re.match(r'ART\S{2,6}[LO]O?\.? *(\d+)\. ?', x)
    if m and int(m[1]) == esp and not x.startswith('ARTÍCULO 1°'):
        A.append(dict(k=str(esp), t=x[:300], p=[], n=[], st=None, ev='')); esp += 1
    if not A or re.match(r'(T[ÍI]TULO|CAP[ÍI]TULO) [IVX|]+\.? ?[A-ZÁÉÍÓÚ ,]*$', x): continue
    if A[-1]['k'] == '166' and x.startswith('HONORIO'): break
    q = A[-1]['p']
    # une el párrafo cortado por el salto de página
    if q and q[-1]['pg'] != p['pg'] and not re.search(r'[.:;]\s*$', q[-1]['x']) and not re.match(r'(ART|Art[ií]culo \d|Par[áa]grafo|\d+[.)] |[a-zñ]\) )', x): q[-1]['x'] += ' '+x; q[-1]['pg'] = p['pg']; continue
    q.append(dict(x=x, s=[], l=[], e=[], tb=0, pg=p['pg']))
assert esp == 167, esp
# Repara el OCR con el texto conciliado oficial (camara.gov.co). Se conservan párrafos y páginas del PDF firmado.
# DISTINTO: diferencias reales, leídas en la imagen del PDF; ahí manda la ley firmada.
import difflib, unicodedata
from cotejo_2646 import oficial
DISTINTO = {('153', '40'): '30', ('42', 'numeral nuevo'): None}
def tok(s):
    n = ''.join(unicodedata.normalize('NFD', c)[0] for c in s.lower()); return [(m[0], m.start(), m.end()) for m in re.finditer(r'[a-z]+|\d+', n)]
O = oficial(); REAL = []; REP = 0
for a in A:
    o = re.sub(r'\s+', ' ', O[a['k']]).strip(); o = re.sub(r'(?: T[ÍI]TULO [IVX]+\b\.?.*| CAP[ÍI]TULO [IVX]+\b\.? [A-ZÁÉÍÓÚÑ ,.]{12,})$', '', o); to = tok(o)
    tl = [(w, i, s_, e) for i, p in enumerate(a['p']) for w, s_, e in tok(p['x'])]; ini = {}
    for q, u in enumerate(tl): ini.setdefault(u[1], q)
    M = [None]*(len(tl)+1); M[len(tl)] = len(to); ops = difflib.SequenceMatcher(None, [x[0] for x in tl], [x[0] for x in to], False).get_opcodes()
    for op, i, j, u, v in ops:
        for q in range(i, j): M[q] = u+(q-i) if op == 'equal' else min(u+(q-i), v)
        ot, lt = ' '.join(x[0] for x in to[u:v]), ' '.join(x[0] for x in tl[i:j])
        if (a['k'], ot) in DISTINTO and op != 'equal': REAL.append([a['k'], ot, lt, a['p'][tl[i][1]]['pg'], u, v])
    cortes = [M[ini[i]] if i in ini else None for i in range(len(a['p']))]; cortes[0] = 0; sig = len(to)
    for i in range(len(cortes)-1, -1, -1):
        cortes[i] = sig if cortes[i] is None else min(cortes[i], sig); sig = cortes[i]
    cortes.append(len(to)); nuevos = []
    for i, p in enumerate(a['p']):
        u, v = cortes[i], cortes[i+1]
        if u >= v: p['x'] = ''; continue
        d, h = to[u][1] if u else 0, to[v][1] if v < len(to) else len(o); x = o[d:h]; b = d
        for k, ot, lt, pg, ru, rv in REAL:
            if k == a['k'] and u <= ru < v: x = x[:to[ru][1]-b]+lt+x[to[rv-1][2]-b:]; b += (to[rv-1][2]-to[ru][1])-len(lt)
        while o[d-1:d] in '(«“"$' and d: d -= 1; x = o[d]+x
        x = re.sub(r'[\s(«“"$]+$', '', x); REP += x != p['x']; p['x'] = x
    a['p'] = [p for p in a['p'] if p['x']]; a['t'] = a['p'][0]['x'][:300]
FIRMADA = [('88', 'el artículo 1 de la presente Ley', 'el artículo 102 de la presente Ley'), ('165', 'el artículo 158.', 'el artículo 150 de esta Ley.'),
 ('166', '20 y 21 del b. 6, y', '20 y 21 del artículo 476, y'), ('166', '7. Con relación a movilización', '6. Con relación a movilización'), ('166', '9. Con relación al impuesto nacional', '7. Con relación al impuesto nacional'),
 ('166', '10. Con relación al Régimen', '8. Con relación al Régimen'), ('166', '11. Con relación al impuesto al patrimonio', '9. Con relación al impuesto al patrimonio')]   # leído en las páginas 99, 205 y 206
for k, v, n in FIRMADA:
    ps = [p for a in A if a['k'] == k for p in a['p'] if v in p['x']]; assert len(ps) == 1, (k, v, len(ps)); ps[0]['x'] = ps[0]['x'].replace(v, n); REAL.append([k, v, n, ps[0]['pg']])
(W/'ley2646/diferencias_reales.json').write_text(json.dumps(REAL, ensure_ascii=False)); print('párrafos reparados', REP, 'diferencias reales', REAL)
(W/'normas'/(SL+'.json')).write_text(json.dumps(dict(slug=SL, via='usuario:'+SL, titulo='Ley 2646 de 2026 (PDF firmado aportado, con texto conciliado de camara.gov.co)', sha='940832b9cbddc4fa2b076d421b76ee9ccd1ae481dd481401144351845229fa82', url='data/raw/usuario_ley_2646_2026.pdf', partes=1, arts=A), ensure_ascii=False))
(W/'ley2646/correcciones.json').write_text(json.dumps([[a, b, n] for (a, b), n in COR.most_common()], ensure_ascii=False))
print(len(A), sum(len(a['p']) for a in A), 'correcciones', sum(COR.values())); print(COR.most_common(40)); print(list(COR)[-60:])
