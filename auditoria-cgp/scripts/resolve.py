#!/usr/bin/env python3
"""Cruza remisiones con el catálogo de artículos. Salida: data/work/resueltas.jsonl, catalogo.json"""
import json, re, pathlib
from collections import Counter, defaultdict
from correcciones import MAPA, SUB, EXTRA, VISTA, ESTADO, CTX, MAPA_POST, PROPIAS_46, NUM_POST, ARREGLOS, FUERA
from extract import amendctx
CORTE = (2026, 12, 27); MES = dict(zip('enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(), range(1, 13)))
def diferida(ev):
    """inexequibilidad cuyos efectos empiezan después del corte: el artículo sigue vigente en la fecha auditada"""
    m = re.search(r'(?i)efectos diferidos (?:a partir del?|hasta el?|al) (\d{1,2})o?\.? de (\w+) de (\d{4})', ev or ''); return bool(m and m[2].lower() in MES and (int(m[3]), MES[m[2].lower()], int(m[1])) > CORTE)
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'
POST = json.loads((ROOT/'scripts/alcance.json').read_text())['posteriores']; NOMP = {}
MUERTO = {'derogado','inexequible','nulo','decaido'}
PAL = {'PRIMERO':1,'SEGUNDO':2,'TERCERO':3,'CUARTO':4,'QUINTO':5,'SEXTO':6,'SÉPTIMO':7,'OCTAVO':8,'NOVENO':9,'DÉCIMO':10}
def nk(k):
    k = re.sub(r'SIC(\.?\d+)?$|-?INEXEQUIBLE|-?ELIMINADO|\(TRANSITORIO\)', '', k.strip().rstrip('.').upper().replace(' ', '')).rstrip('.')
    return re.sub(r'-(?=[A-ZÑ])', '', k)
def limpia(p):
    x = p['x']; 
    for a, b in reversed(p['e']): x = x[:a]+' '*(b-a)+x[b:]
    return x
def subunidades(a):
    S = {}; inc = 0; enpar = False; pk = None; pi = 0; par1 = False; en_num = 0
    for i, p in enumerate(a['p']):
        x = limpia(p); y = x.strip()
        if i == 0:
            t = re.sub(r'^ART[IÍ]CULO\s+[\d\.\-]+\s*[oº°]?\.?', '', y).strip(); y0 = t
            inc += 1 if len(re.sub(r'^[^a-z]{4,}', '', t)) > 15 or len(a['p']) == 1 else 0
            ms = list(re.finditer(r'(?<=[:;\.] )([a-zñ])\)|(?<=[:;\.] )(\d{1,2})[\.\)] ', t))
            for m in ms: S.setdefault('lit:'+m[1] if m[1] else 'num:'+m[2], None)
            continue
        dead = None
        h = p['x'].strip()
        if p['e'] and p['e'][0][0] < 60:
            e = p['x'][p['e'][0][0]:p['e'][0][1]]
            if len(e) < 220 and re.search(r'(?i)derogad|INEXEQUIBLE|NULO', e) and not re.search(r'(?i)condicional|aparte|antes de', e): dead = 'derogado' if re.search('(?i)derogad', e) else 'inexequible'
        m = re.match(r'PAR[ÁA]GRAFOS?\s*(TRANSITORIO)?\.?\s*(?:(\d+(?:-\d+)?)|(%s))?\s*[oº°]?\.?\s*(TRANSITORIO)?' % '|'.join(PAL), y, re.I)
        if m:
            n = m[2] or (str(PAL[m[3].upper()]) if m[3] else ''); tr = bool(m[1] or m[4]); enpar = True; pk = ('t' if tr else '')+n or '?'; pi = 1; S['par:%s/inc:1' % pk] = dead; S.setdefault('par:?/inc:1', None)
            if n: S.setdefault('par:'+('t' if tr else '')+n, dead); S.setdefault('par:'+n, dead)
            else: S.setdefault('par:t' if tr else 'par:?', dead)
            continue
        m = re.match(r'(\d+(?:\.\d+)*)\s*[oº°]?\s*[\.\)\-–]?\s*', y)
        if m and len(m[1]) < 9 and (y[m.end()-1:m.end()] or 'x') in '.)-–oº° ' : S.setdefault('num:'+m[1], dead); continue
        m = re.match(r'["“]?([a-zñA-ZÑ]{1,2})\s?[\)\.]', y)
        if m: S.setdefault('lit:'+m[1].lower(), dead); 
        elif not enpar and not p['tb'] and len(y) > 2: inc += 1
        elif enpar and not p['tb'] and len(y) > 2: pi += 1; S['par:%s/inc:%d' % (pk, pi)] = dead; S.setdefault('par:?/inc:%d' % pi, dead)
    for k in range(1, inc+1): S['inc:%d' % k] = S.get('inc:%d' % k)
    if 'par:?' in S: S.setdefault('par:1', S['par:?'])
    if any(k.startswith('par:') for k in S): S.setdefault('par:?', None)
    if any(k.startswith('par:t') for k in S): S.setdefault('par:t', None)
    return S
def catalogo():
    C = {}
    for f in sorted((W/'normas').glob('*.json')):
        d = json.loads(f.read_text()); K = {}
        ley_muerta = bool(re.search(r'\(INEXEQUIBLE\)', d['titulo']))
        for i, a in enumerate(d['arts']):
            k = nk(a['k']); lt = re.match(r'ART[IÍ]CULO (\d+[A-Z])\.', a['t']); k = lt[1] if lt and lt[1][:-1] == k else k   # 65A y 65B de la Ley 23 de 1991
            if not re.match(r'\d', k): continue
            dif = a['st'] == 'inexequible' and diferida(a['ev']); v = dict(st='inexequible' if ley_muerta else None if dif else a['st'], dif=dif, i=i, sub=subunidades(a), ev=a['ev'][:300], t=a['t'][:140])
            if k in K and (v['st'] in MUERTO or K[k]['st'] not in MUERTO): continue
            K[k] = v
        for i, a in enumerate(d['arts']):   # artículos que solo sobreviven como legislación anterior (derogatoria de título/capítulo)
            for k in dict.fromkeys(a.get('leg', [])):
                if k not in K and a['k'][0] == '#': K[k] = dict(st='derogado', i=i, sub={}, ev='Solo figura en «Legislación Anterior» de '+a['t'][:100], t='ARTÍCULO '+k, leg=1)
        for k, t in VISTA.get(d['slug'], {}).items(): K[k] = dict(st=None, i=0, sub={'inc:%d' % j: None for j in range(1, 4)} if k == '4' else {}, ev='Leído en la imagen oficial', t=t, vista=1)
        for (n, k), t in ESTADO.items():
            if n == d['slug'] and k in K: K[k].update(st=None, ev=t)
        if not K: continue   # copia sin articulado legible: el destino queda pendiente
        C[d['slug']] = dict(titulo=d['titulo'], via=d['via'], n=len(K), arts=K)
    for f in POST:   # artículos que una ley posterior al corte crea en otra norma: existen solo para esa ley
        for a in json.loads((W/'normas'/(f+'.json')).read_text())['arts']:
            cr = None; ctx = CTX.get((f, a['k'])) or amendctx(a)
            if not ctx or ctx not in C: continue
            for p in a['p'][1:]:
                m = re.match(r'["“]?Art[íi]culo (\d+(?:-\d+)?[A-Z]?)[°º]?\.? ', p['x'])
                if m: cr = dict(k=m[1], p=[]) if nk(m[1]) not in C[ctx]['arts'] or C[ctx]['arts'][nk(m[1])].get('creado') or C[ctx]['arts'][nk(m[1])]['st'] == 'derogado' else None
                if cr is None: continue
                antes = C[ctx]['arts'].get(nk(cr['k']), {}); antes = antes.get('antes') if antes.get('creado') else antes.get('st')
                cr['p'].append(p); C[ctx]['arts'][nk(cr['k'])] = dict(st='creado', creado=f, antes=antes, i=0, sub=subunidades(cr), ev='Lo crea el artículo %s de la %s' % (a['k'], NOMP[f]), t=cr['p'][0]['x'][:140])
    return C
NC = {}
VERB = re.compile(r'(?i)\b(der[óo]g[ua]\w*|der[óo]gan?se|quedan?\s+(?:expresamente\s+)?(?:derogad|suprimid|sin efecto)|supr[íi]m\w+|elim[íi]n[ea]\w*|modif[íi][qc]\w+|adici[óo]n[ea]\w*|ad[íi]ci[óo]n\w*|sustit[úu]y\w+|reempl[áa][cz]\w+|subr[óo]g\w+|quedar[áa]n?\s+as[íi]|quedar[áa]n?\s+de la siguiente|renum[ée]r\w+|corr[íi]j\w+|incl[úu]y[ae]\w*)')
def uso(r):
    """normativa | operativa (deroga/modifica: efecto ya consumido) | transcrita (texto de otra norma dentro de la ley que la modifica)"""
    if r['o'] not in NC: NC[r['o']] = json.loads((W/'normas'/(r['o']+'.json')).read_text())
    a = NC[r['o']]['arts'][r['ai']]; x = a['p'][r['p']]['x']; ant = x[:r['ini']]
    vig = re.search(r'(?i)vigencia|derogatori|derogaci', a['t'][:200])
    if vig and re.search(r'(?i)derog|sin efecto|vigencia|suprim', x): return 'operativa'
    seg = re.split(r'(?<=[.;:])\s', ant)[-1]+x[r['ini']:r['fin']+90]
    if r['ctx'] and r['p'] > 0: return 'transcrita'
    if r['ctx'] and VERB.search(x[:400]): return 'operativa' if r['ini'] < 500 else 'transcrita'
    if r['o'].startswith(('ley','decreto')) and r['p'] <= 1 and VERB.search(seg): return 'operativa'
    if re.search(r'(?i)\bder[óo]g[ua](?:n?se|ense|r?se)\b', x): return 'operativa'
    return 'normativa'
def main():
    C = catalogo(); (W/'catalogo.json').write_text(json.dumps(C, ensure_ascii=False)); out = open(W/'resueltas.jsonl', 'w'); T = Counter()
    B = [json.loads(l) for l in open(W/'remisiones.jsonl')]; ids = {r['id']: r for r in B}
    for i, tx, art, sub, *ds in EXTRA:
        b = ids[i]; x = json.loads((W/'normas'/(b['o']+'.json')).read_text())['arts'][b['ai']]['p'][b['p']]['x']; q = x.index(tx, b['ini'])
        B.append(dict(b, id=len(B), ini=q, fin=q+len(tx), frag=tx, art=art, sub=sub, t=ds[0] if ds else b['o'], mot='texto', link=None, lart=None, cand=[], revisada='ítem de lista separado a mano'))
    for l in open(W/'remisiones_post.jsonl'):   # posteriores al corte: siempre al final de la numeración
        b = json.loads(l); q = next((q for q in MAPA_POST if q[:4] == (b['o'], b['oa'], b['p'], nk(b['art']))), None)
        if q: b.update(t=q[4], mot='texto', cand=[], revisada=q[5])
        elif b['mot'] == 'propia' and b['t'] == b['o'] and b['ctx'] and b['p'] > 0 and b['ctx'] != 'estatuto_tributario' and (b['oa'], nk(b['art'])) not in PROPIAS_46: b.update(t=b['ctx'], cand=[b['ctx'], b['o']], revisada='«de esta ley» en texto que se inserta en otra ley')
        b['art'] = NUM_POST.get((b['oa'], nk(b['art']), b['t']), b['art'])
        B.append(dict(b, id=len(B), posterior=True))
    for r in B:
        if r['id'] in FUERA: continue   # texto del compilador, no de la norma
        for f in ARREGLOS: f(r)
        r['art'] = nk(r['art'])
        if r['id'] in SUB: o, oa, r['sub'] = SUB[r['id']]; assert (r['o'], r['oa']) == (o, oa), r['id']
        if 'inciso' in r['frag'] and re.search(r'incisos? [^,;]{0,25}?(?:del?|al) par[áa]grafo', r['frag']):
            ps = [u[4:] for u in r['sub'] if u.startswith('par:')] or ['?']; r['sub'] = [('par:%s/%s' % (ps[0], u) if u.startswith('inc:') else u) for u in r['sub']]
        mp = MAPA.get(r['id'])
        if mp:
            assert (r['o'], r['oa'], r['art']) == mp[1:4], (r['id'], r['o'], r['oa'], r['art']); r.update(t=mp[4], art=mp[5], mot='texto', link=None, cand=[], revisada=mp[6])
        def ex(s): return s in C and r['art'] in C[s]['arts'] and (r['o'] in POST or not C[s]['arts'][r['art']].get('creado'))
        amb = False
        if '.' in r['art'] or '-' in r['art']:   # notación numeral: "artículo 24.1 de la Ley 142"
            t0 = r['t'] or r['dest'] if 'dest' in r else r['t']; m = re.match(r'(\d+)[.\-](\d+)$', r['art'])
            if m and t0 in C and r['art'] not in C[t0]['arts'] and m[1] in C[t0]['arts'] and any(q in C[t0]['arts'][m[1]]['sub'] for q in ('num:'+m[1]+'.'+m[2],)):
                r['sub'] = r['sub']+['num:'+m[1]+'.'+m[2]]; r['notacion'] = r['art']; r['art'] = m[1]
        if r['mot'] in ('texto','propia'):
            d = r['t']; r['conflicto'] = bool(r['link'] and r['link'] != d)
        else:
            c = r['cand']; pref = ([r['link']] if r['link'] else [])+c; viv = [s for s in dict.fromkeys(pref) if ex(s)]
            d = (r['link'] if r['link'] and (ex(r['link']) or r['link'] not in C) else viv[0] if viv else pref[0]); r['conflicto'] = False
            amb = len(set(viv)) > 1 or r['mot'] != 'implicita'
        r['dest'] = d; r['ambigua'] = amb; r['viables'] = [s for s in r['cand'] if ex(s)]
        if d not in C: r['cls'] = 'pendiente'
        elif not ex(d): r['cls'] = 'inexistente'
        else:
            a = C[d]['arts'][r['art']]; s = a['st']
            r['cls'] = s if s in MUERTO or s in ('sustituido','reubicado','parcial','creado') else 'vigente'
            r['subfalta'] = [u for u in r['sub'] if u not in a['sub']]; r['submuerta'] = [u for u in r['sub'] if a['sub'].get(u)]
        r['uso'] = uso(r)
        T[r['cls']] += 1; T['uso_'+r['uso']] += 1; T['ambigua'] += amb; T['conflicto'] += r['conflicto']; T['subfalta'] += bool(r.get('subfalta')); T['submuerta'] += bool(r.get('submuerta'))
        out.write(json.dumps(r, ensure_ascii=False)+'\n')
    print(dict(T))
if __name__ == '__main__': main()
