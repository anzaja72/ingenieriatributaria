#!/usr/bin/env python3
"""Extrae remisiones de las normas centrales. Salida: data/work/remisiones.jsonl
Campos: origen (norma, artículo, párrafo, ini, fin), fragmento, sub-unidades, artículo, norma por texto, norma por enlace, candidatos."""
import re, json, pathlib, sys, bisect
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'
ET, DUR, RU = 'estatuto_tributario', '-', '-'
CGP, CPC = 'ley_1564_2012', 'decreto_1400_1970'
CODIGOS = {CGP, CPC, 'ley_1437_2011', 'ley_2452_2025', 'codigo_comercio', 'codigo_civil', 'ley_1098_2006', 'ley_0599_2000'}
MES = 'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre'
FECHA = r'(?:del?|,)\s*(?:(?:el\s+)?(?:\d{1,2}|1o\.?)\s+de\s+(?:%s)\s+del?\s+)?(?:año\s+)?(?P<y%%s>1[89]\d\d|20\d\d)' % MES
NUMN = r'(?:n[úu]mero\s+|N[oº°]\.?\s*|Nro\.?\s*|No\.\s*)?'
COD = [(r'Estatuto Tributario(?: Nacional)?|\bE\.\s?T\.(?:\s?N\.)?|\bET\b', ET),
 (r'Constituci[óo]n (?:Pol[íi]tica|Nacional)(?: de Colombia)?|\bConstituci[óo]n\b|Carta Pol[íi]tica', 'constitucion_politica_1991'),
 (r'C[óo]digo (?:de |del )?Comercio', 'codigo_comercio'), (r'C[óo]digo Civil|\bC\.\s?C\.(?!\s?[AoO])', 'codigo_civil'), (r'C[óo]digo Penal', 'ley_0599_2000'),
 (r'C[óo]digo Sustantivo del Trabajo', 'codigo_sustantivo_trabajo'), (r'C[óo]digo General del Proceso|\bC\.?\s?G\.?\s?(?:del\s)?P\b\.?', CGP),
 (r'C[óo]digo de Procedimiento Administrativo y de lo Contencioso Administrativo', 'ley_1437_2011'),
 (r'C[óo]digo Contencioso Administrativo', 'decreto_0001_1984'), (r'C[óo]digo de Procedimiento Civil|\bC\.\s?P\.\s?C\.', CPC),
 (r'C[óo]digo (?:de )?Procesal del Trabajo y de (?:la|las) Seguridad Social|C[óo]digo (?:de )?Proce(?:sal|dimiento) (?:del Trabajo|Laboral)', 'codigo_procesal_trabajo'),
 (r'C[óo]digo de (?:la )?Infancia y (?:la )?Adolescencia', 'ley_1098_2006'), (r'Estatuto del Consumidor', 'ley_1480_2011'),
 (r'[Ll]ey [Ee]statutaria de (?:la )?[Aa]dministraci[óo]n de [Jj]usticia', 'ley_0270_1996'),
 (r'C[óo]digo de Procedimiento Penal', 'ley_0906_2004'), (r'[Ee]statuto [Oo]rg[áa]nico del [Ss]istema [Ff]inanciero', 'decreto_0663_1993'),
 (r'C[óo]digo de R[ée]gimen Municipal', 'decreto_1333_1986'), (r'C[óo]digo de Minas', 'ley_0685_2001')]
P_COD = '|'.join('(?P<c%d>%s)' % (i, p) for i, (p, _) in enumerate(COD))
P_NUM = (r'(?P<tipo>Ley|ley|DUR|Decreto|decreto|Resoluci[óo]n|resoluci[óo]n)(?:[\s-]+(?:[Ll]ey|[ÚU]nico\s+[Rr]eglamentario\s+DUR|[Ll]egislativo|[Ee]xtraordinario|[Rr]eglamentario|DUR|[ÚU]nico(?:\s+[Rr]eglamentario)?))*\s+(?:DIAN\s+)?' + NUMN +
         r'(?P<n>\d{1,3}\.\d{3}|\d{1,6})\s?(?:[aª]\.?|[o°º]\.?)?\s*' + FECHA % '1')
P_ABR = r'(?P<ab>\b(?:Ley|L|DUR|DR|Dto|Decreto|D|d))\.?\s?(?P<abn>\d{1,4})\s?/\s?(?P<aby>(?:19|20)\d\d)'
P_IBI = r'(?P<ibi>(?:Ley|Decreto|Resoluci[óo]n)\s+(?P<ibn>\d+)\s+ib[íi]dem)'
P_SELF = r'(?P<self>(?:(?:de\s+)?(?:la|el)?\s*(?:presente|misma|mismo|citad[ao]|mencionad[ao]|dich[ao]|referid[ao]|est[ae])\s+(?P<st>[Ll]ey|[Ee]statuto|[Dd]ecreto|[Rr]esoluci[óo]n|[Cc][óo]digo|[Oo]rdenamiento)))'
NORM = re.compile('(?:%s|%s|%s|%s|%s)' % (P_NUM, P_IBI, P_ABR, P_SELF, P_COD))
N1 = r'\d+(?:\.\d+)*(?:\s?-\s?\d+)?(?:\s?[oº°](?![a-záéíóú])\.?)?(?:-[A-Z]\b|[A-Z]\b)?'
PAL = {'primero':1,'segundo':2,'tercero':3,'cuarto':4,'quinto':5,'sexto':6,'séptimo':7,'octavo':8,'noveno':9,'décimo':10}
ORD = dict(PAL, **{'primer':1,'tercer':3})
SUBT = {'par':r'par[áa]grafos?','num':r'numeral(?:es)?|ordinal(?:es)?','lit':r'literal(?:es)?','inc':r'incisos?'}
VAL = {'par':r'(?:transitorios?\s+)?(?:\d+(?:\s?[oº°]\.?)?|%s)(?:\s+transitorio)?|transitorios?' % '|'.join(PAL),
 'num':r'\d+(?:\.\d+)*(?:\s?[oº°]\.?)?\)?', 'lit':r'[a-zñ]{1,2}\)?(?![a-záéíóúñ])', 'inc':r'\d+(?:\s?[oº°]\.?)?|%s|final' % '|'.join(PAL)}
SEPS = r'\.?\s*(?:,\s*(?:y|e|o)?|\by\b|\be\b|\bo\b|\ba\b|\bal\b|\bhasta\b)\s*(?:el\s+|los\s+|la\s+|las\s+)?'
def lst(v): return r'(?:%s)(?:%s(?:%s))*' % (v, SEPS, v)
PLUR = {'par':r'par[áa]grafos','num':r'numerales|ordinales','lit':r'literales','inc':r'incisos'}
SING = {'par':r'par[áa]grafo','num':r'numeral|ordinal','lit':r'literal','inc':r'inciso'}
SUBU = r'(?:(?:%s))' % '|'.join([r'(?:%s)\s+%s' % (PLUR[k], lst(VAL[k])) for k in SUBT] + [r'(?:%s)\s+(?:%s)' % (SING[k], VAL[k]) for k in SUBT] + [r'(?:%s)\s+inciso' % '|'.join(ORD)] + [r'(?:%s)' % SUBT['par']])
PREF = r'(?:%s(?:\s*,)?\s+(?:y\s+(?:el\s+|los\s+)?)?(?:del?|de los|en el|de)\s+(?:l[oa]s?\s+)?(?:citado\s+|mismo\s+|presente\s+)?)*' % SUBU
# sub-unidades intercaladas en la lista: "29, 30 inciso 2 y 31"
MID = r'(?:\s*,?\s*(?:%s))?' % SUBU
ART = re.compile(r'(?P<pref>%s)(?P<a>\b[Aa]rt[íi]culos?|\b[Aa]rts?\.)\s+(?:n[úu]meros?\s+)?(?P<l>(?:%s)%s(?:%s(?:%s)%s)*|(?:%s)\b)' % (PREF, N1, MID, SEPS, N1, MID, '|'.join(PAL)))
COORD = re.compile(r'^(?:\s|\.(?=\s*,|\s+(?:y|e|o|del|de|a|al)\b)|,|\by\b|\be\b|\bo\b|\ba\b|\bal\b|\bdel?\b|\bl[oa]s?\b|\bel\b|\ben\b|\bas[íi] como\b|\bcon\b|\bconcordancia\b|\bsiguientes\b|\bss\b|\btodos\b|\b[Aa]rt[íi]culos?\b|%s|%s|transitorios?)*$' % (SUBU, N1))
DEIC = re.compile(r'\b(?:(?:el|del|al|este|presente|los|dos|citado|mismo)\s+)(?:presente\s+)?(?:art[íi]culos?\s+(?:anterior(?:es)?|siguientes?|precedentes?)|presente\s+art[íi]culo|art[íi]culo)\b(?!\s+\d)')
def slug(m, me, amend):
    """norma por texto -> (slug, motivo, candidatos)"""
    if m.group('tipo'):
        n = int(m['n'].replace('.', '')); y = int(m['y1']); t = m['tipo'].lower().replace('dur','dec')[:3]
        if t == 'dec' and (n, y) == (624, 1989): return ET, 'texto', [ET]
        s = ('ley' if t == 'ley' else 'decreto' if t == 'dec' else 'resolucion_dian')+'_%04d_%d' % (n, y); return s, 'texto', [s]
    if m.group('ab'):
        s = ('ley' if m['ab'][0] == 'L' else 'decreto')+'_%04d_%d' % (int(m['abn']), int(m['aby'])); s = ET if s == 'decreto_0624_1989' else s
        return s, 'texto', [s]
    if m.group('ibi'): return None, 'anafora', []
    if m.group('self'):
        st = m['st'].lower(); s = m['self'].lower(); prop = 'presente' in s or re.search(r'\best[ae]\b', s)
        mine = 'ley' if me.startswith('ley') else 'decreto' if me.startswith('decreto') else 'resolución' if me.startswith('reso') else 'estatuto'
        if st == 'resolucion': st = 'resolución'
        if prop and st == mine: return me, 'propia', [me]
        if prop and st == 'código' and me in CODIGOS: return me, 'propia', [me]
        if prop and st == 'código' and amend: return amend[0], 'propia', amend
        if prop and st in ('estatuto','código'): return me, 'propia', [me]
        if prop and me == ET and amend: return amend[0], 'ley_modificatoria', amend+[ET]
        return None, 'anafora', []
    for i, (_, s) in enumerate(COD):
        if m.group('c%d' % i): return s, 'texto', [s]
def clave(x):
    x = x.strip().lower()
    if x in PAL: return str(PAL[x])
    return re.sub(r'\s?[oº°]\.?$', '', re.sub(r'\s*-\s*', '-', x)).rstrip('.').upper()
def subs(s):
    R = []
    for k in SUBT:
        for m in re.finditer(r'(?:(?:%s)\s+(?P<p>%s)|(?:%s)\b\s+(?P<q>%s))' % (PLUR[k], lst(VAL[k]), SING[k], VAL[k]), s, re.I):
            m = {1: m['p'] or m['q']}
            tr = 'transitorio' in m[1]
            vals = re.split(SEPS, m[1]) if k != 'lit' else (re.findall(r'(?<![a-záéíóúñ])([a-zñ]{1,2})\)', m[1]) or [m[1].strip()[:1]]); rng = re.search(r'\b(al|a|hasta)\b', re.sub(r'\ba\)', '', m[1])) and k != 'lit'
            for v in vals:
                v = v.strip(' ).').lower(); n = re.match(r'\d+(?:\.\d+)*', v)
                w = n[0] if n else str(PAL[v]) if v in PAL else None
                if k == 'par':
                    w = next((str(PAL[q]) for q in PAL if q in v), None) if w is None else w
                    w = ('t' if tr else '')+(w or ('' if tr else '?'))
                if k == 'lit': w = v
                if k == 'inc' and v == 'final': continue
                if w: R.append(k+':'+w)
        if k == 'inc':
            for m in re.finditer(r'\b(%s)\s+inciso' % '|'.join(ORD), s): R.append('inc:%d' % ORD[m[1]])
    return sorted(set(R))
def en(R, a, b): return any(s < b and a < e for s, e in R)
def amendctx(art):
    """norma cuyo texto se transcribe dentro de una ley/decreto modificatorio"""
    if art['k'].startswith('ET_'): return ET
    h = art['p'][0]['x'][:700]
    if not re.search(r'(?i)\b(modif[íi][qc]|adici[óo]n|sustit[úu]y|reempl[áa]c|subr[óo]g|incorp[óo]r|qued\w+ as[íi]|m[oó]dif)', h): return None
    m = NORM.search(re.sub(r'(?i)<[^>]*>', '', h)); s = slug(m, '-', [])[0] if m else None
    return s if s not in ('-',) else None
RP = re.compile(P_NUM)
def slug_simple(m):
    t = m['tipo'].lower().replace('dur','dec')[:3]; return ('ley' if t=='ley' else 'decreto' if t=='dec' else 'resolucion_dian')+'_%04d_%d' % (int(m['n'].replace('.','')), int(m['y1']))
def ext(me):
    d = json.loads((W/'normas'/(me+'.json')).read_text()); R = []; st = Counter()
    if re.search(r'INEXEQUIBLE', d['titulo']): st['norma_inexequible'] += 1
    for ai, a in enumerate(d['arts']):
        if a['k'] == '_pre' or not a['p']: continue
        ctx = amendctx(a) if me not in CODIGOS or (me == CGP and int(re.match(r'\d+', a['k'])[0] if re.match(r'\d', a['k']) else 0) > 600) else None
        amend = []
        for m in re.finditer(r'art[íi]culo[^<>]{0,40}de la (Ley \d+ de \d{4})', a['ev'] or ''):
            q = RP.search(m[1]); amend.append(slug_simple(q)) if q else None
        for pi, p in enumerate(a['p']):
            x = p['x']
            if re.match(r'\s*\((?:Art|Par[áa]g|Inciso|Num|Lit|El |Decreto|Primer|Segundo)', x) and re.search(r'Decreto|Ley|DR\s|Resoluci', x) and re.search(r'\)\.?\s*$', x) and me in (DUR, RU): st['nota_fuente_compilada'] += len(ART.findall(x)); continue
            norms = [(m.start(), m.end(), m) for m in NORM.finditer(x)]
            st['deicticas'] += sum(1 for m in DEIC.finditer(x) if not en(p['e'], *m.span()))
            for m in ART.finditer(x):
                s, e = m.span(); la, le = m.span('l')
                if re.fullmatch(r'\s*["“]?\s*', x[:s]) and x[s] == 'A' and re.match(r'\s*[oº°]?\.\s*["“]?(?:[A-ZÁÉÍÓÚ<]|$)', x[e:]): st['encabezado_transcrito'] += 1; continue
                if en(p['e'], s, e): st['nota_editorial'] += 1; continue
                if en(p['s'], s, e) and all(any(s2 <= q < e2 for s2, e2 in p['s']) for q in (la, le-1)): st['tachado'] += 1; continue
                # norma a la derecha
                tgt = mot = None; cand = []; fin = e
                for ns, ne, nm in norms:
                    if ns < e: continue
                    gap = x[e:ns]
                    if len(gap) < 260 and (re.fullmatch(r'\.?\s*,?\s*(?:(?:de la|del?)\s+(?:(?:Secci[óo]n|Cap[íi]tulo|T[íi]tulo|Parte|Libro)\s+[\w.]+\s*,?\s*(?:de la |del |de )?)+)?(?:(?:del?|de la|de los|de las|en la|en el)\s+)?(?:(?:citad[ao]|mencionad[ao]|mism[ao]|referid[ao]|precitad[ao]|Libro \w+ del?|T[íi]tulo \w+ del?)\s+)?(?:el\s+|la\s+)?\(?', gap) or COORD.match(gap)):
                        tgt, mot, cand = slug(nm, me, amend or ([ctx] if ctx else [])); fin = ne if len(gap) < 30 else e
                    break
                if tgt is None and mot is None:  # "Ley X de AAAA, artículo N"
                    for ns, ne, nm in reversed(norms):
                        if ne <= s and re.fullmatch(r'\s*[,(:]?\s*', x[ne:s]) and not nm.group('self'):
                            tgt, mot, cand = slug(nm, me, amend); break
                ant = None
                if mot == 'anafora' or tgt is None:
                    # "de la misma ley"/"citado decreto": última norma mencionada antes
                    if mot == 'anafora':
                        prev = [slug(nm, me, amend)[0] for ns, ne, nm in norms if ne <= s and not nm.group('self') and not nm.group('ibi')]
                        ant = prev[-1] if prev else None
                        cand = [c for c in ([ant] if ant else [])+[ctx or me] if c]; tgt = cand[0]
                    else:
                        mot = 'implicita'; tgt = ctx or me; cand = [tgt]
                # elementos de la lista
                items = []; pos = la; L = m['l']; prevk = None
                for q in re.finditer(r'(%s)|(?P<rng>\b(?:al|a|hasta)\b)|(?P<sub>%s)|(?P<pal>%s)' % (N1, SUBU, '|'.join(PAL)), L):
                    if q.group('rng'): prevk = 'rng'; continue
                    if q.group('sub'):
                        if items: items[-1]['sub'] += subs(q[0])
                        continue
                    items.append(dict(k=clave(q[0]), a=la+q.start(), b=la+q.end(), sub=[], rng=prevk == 'rng')); prevk = None
                pre = subs(m['pref'])
                if items: items[0]['sub'] += pre
                for it in items:
                    if en(p['s'], it['a'], it['b']): st['tachado'] += 1; continue
                    lk = next((h for s2, e2, h in p['l'] if s2 < it['b'] and it['a'] < e2), None); ln = la2 = None
                    if lk and '#' in lk:
                        ln, la2 = lk.split('#', 1); la2 = clave(la2); ln = re.sub(r'\.html?$', '', ln).split('/')[-1] or me
                        if ln == 'estatuto_tributario_modificaciones': ln = ET
                        ln = re.sub(r'_pr\d+$', '', ln); ln = {'codigo_procedimiento_civil': CPC, 'codigo_general_proceso': CGP, 'codigo_procedimental_laboral': 'codigo_procesal_trabajo', 'estatuto_organico_sistema_financiero': 'decreto_0663_1993', 'decreto_0410_1971': 'codigo_comercio'}.get(ln, ln)
                    c2 = list(cand)
                    if ln and ln not in c2: c2.append(ln)
                    if mot == 'implicita':
                        if me == DUR and '.' not in it['k']: c2 += [ET]
                        elif ctx: c2 += [me]
                        elif me == RU and '.' not in it['k']: c2 += [ET, DUR]
                    R.append(dict(o=me, oa=a['k'], ai=ai, p=pi, ini=s, fin=fin, frag=x[s:fin], art=it['k'], ai0=it['a'], ai1=it['b'], sub=sorted(set(it['sub'])), rng=it['rng'], t=tgt, mot=mot, link=ln, lart=la2, cand=list(dict.fromkeys(c2)), ctx=ctx, oest=a['st']))
    st['remisiones'] = len(R); return me, R, st
if __name__ == '__main__':
    A = json.loads((ROOT/'scripts/alcance.json').read_text()); C = A['centrales']+A['entrantes']; T = Counter()
    with ProcessPoolExecutor(8) as ex, open(W/'remisiones.jsonl', 'w') as f:
        n = 0
        for me, R, st in ex.map(ext, C):
            T += st; print(me, dict(st))
            if me in A['entrantes']: R = [r for r in R if r['t'] in A['blanco'] or r['link'] in A['blanco']]; print('   entrantes', len(R))
            for r in R: r['id'] = n; n += 1; f.write(json.dumps(r, ensure_ascii=False)+'\n')
    with open(W/'remisiones_post.jsonl', 'w') as f:   # normas posteriores al corte: se numeran aparte para no mover los números de las demás
        for me in A['posteriores']:
            _, R, st = ext(me); print(me, dict(st))
            for r in R: f.write(json.dumps(r, ensure_ascii=False)+'\n')
    print(dict(T)); (W/'extraccion_stats.json').write_text(json.dumps(T))
