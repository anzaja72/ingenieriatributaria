#!/usr/bin/env python3
"""HTML del normograma -> data/work/normas/<slug>.json
Cada norma: artículos (clave, título, estado, notas) y párrafos con rangos de nota editorial <...> y texto tachado."""
import re, json, html, pathlib, sys
from concurrent.futures import ProcessPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW, OUT = ROOT/'data/raw', ROOT/'data/work/normas'
def manifest():
    d = {}
    for l in (ROOT/'data/manifiesto.jsonl').read_text().splitlines():
        r = json.loads(l); d[r['slug']] = r
    return d
def plano(h): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()
def notas_js(p):
    if not p: return {}
    s = p.read_text('latin1'); d = {}
    for m in re.finditer(r'function insRow(\d+)\(\)\s*\{\s*var description = new Array\(\);\s*description\[0\] = "(.*?)";\s*var z=', s, re.S): d[m[1]] = m[2]
    return d
TOK = re.compile(r'<!--.*?-->|<[^>]+>|[^<]+', re.S)
def parrafo(h):
    """texto normalizado, rangos tachados, enlaces [(ini,fin,href)], anclas [(pos,name)]"""
    out = []; n = 0; S = []; links = []; anc = []; sd = None; a = None; sp = True
    for t in TOK.findall(h):
        if t.startswith('<!--'): continue
        if t[0] == '<' and len(t) > 1:
            l = t.lower()
            if re.match(r'<(s|strike|del)\b', l): sd = n if sd is None else sd
            elif re.match(r'</(s|strike|del)>', l):
                if sd is not None: S.append([sd, n]); sd = None
            elif re.match(r'<a\b', l):
                m = re.search(r'name="([^"]*)"', t, re.I)
                if m: anc.append([n, html.unescape(m[1])])
                m = re.search(r'href="([^"]*)"', t, re.I)
                a = (n, html.unescape(m[1])) if m else None
            elif l.startswith('</a'):
                if a: links.append([a[0], n, a[1]]); a = None
            elif re.match(r'</?(td|tr|br|li)\b', l) and not sp: out.append(' '); n += 1; sp = True
            continue
        for ch in html.unescape(t).replace('\u00ad', ''):
            if ch.isspace() or ch == '\xa0':
                if not sp: out.append(' '); n += 1; sp = True
            else: out.append(ch); n += 1; sp = False
    if sd is not None: S.append([sd, n])
    return ''.join(out), S, links, anc
def editorial(t):
    R = []; d = 0; st = 0
    for i, c in enumerate(t):
        if c == '<':
            if d == 0: st = i
            d += 1
        elif c == '>' and d:
            d -= 1
            if d == 0: R.append([st, i+1])
    if d: R = sorted(R+[[st+m.start(), st+m.end()] for m in re.finditer(r'<[^<>]*>', t[st:])])  # '<' sin cierre
    return R
def estado(txt, eds, art=True):
    """estado de un artículo o parágrafo según las notas editoriales iniciales"""
    head = ' '.join(txt[a:b] for a, b in eds[:4])
    k = None; U = r'(?:Art[íi]culo|Par[áa]grafo(?: transitorio)?(?: \d+o?\.?)?|Decreto|Ley|Cap[íi]tulo|T[íi]tulo|Resoluci[óo]n|Numeral|Literal|Inciso|Secci[óo]n|Libro)'
    parcial = re.search(r'<[^<>]{0,12}(?:Aparte|Expresi|Texto subrayado|Inciso|Literal|Numeral)', head[:40])
    if art and re.search(r'<[^<>]{0,14}(?:Inciso|Numeral|Literal|Par[áa]grafo|Ordinal)[^<>]{0,60}(?:[Dd]erogad|INEXEQ|NUL|[Mm]odificad)|INEXEQUIBLE,? salvo|parcialmente (?:NUL|INEX)', head) and not re.search(r'<\*?\s*(?:Art[íi]culo|Ley|Decreto|C[óo]digo|T[íi]tulo|Cap[íi]tulo)[^<>]{0,60}(?:[Dd]erogad|INEXEQUIBLE(?!,? salvo))', head): return 'parcial', head[:600]
    if re.search(r'<\*?\s*(?:%s )?[^<>]{0,60}INEXEQUIBLE' % U, head) and not re.search(r'CONDICIONAL|[Aa]partes?|expresi', head): k = 'inexequible'
    elif re.search(r'<\*?\s*%s[^<>]{0,60}(?:\bNUL[OA]\b|ANULAD)' % U, head) and not re.search(r'[Aa]partes?|expresi', head): k = 'nulo'
    elif re.search(r'<\*?\s*(?:%s )?[^<>]{0,70}\b(?:[Dd]erogad[oa]\b|DEROGAD|[Ee]liminad[oa]\b|[Dd]erogatoria org)' % U, head) and not re.search(r'[Aa]partes?\s|revivid|antes de la derogatoria', head[:140]): k = 'derogado'
    elif re.search(r'<[^<>]{0,40}(?:[Dd]ecaimiento|[Pp][ée]rdida de fuerza|[Cc]umplimiento del t[ée]rmino)', head): k = 'decaido'
    elif re.search(r'<[^<>]{0,40}(?:[Rr]eubicad|[Tt]rasladad|[Rr]enumerad|[Rr]enombrad)', head): k = 'reubicado'
    elif re.search(r'<[^<>]{0,60}(?:[Ss]ustituid|[Ss]ubrogad)', head) and '<*Texto' not in head: k = 'sustituido'
    elif re.search(r'<[^<>]{0,60}[Mm]odificad', head): k = 'modificado'
    return k, head[:600]
def cuerpo(t):
    i = max(t.find('name="documento_top"'), 0)
    ends = [x for x in (t.find('<footer', i), t.find('class="ir-arriba-general"', i)) if x > 0]
    return t[i:min(ends) if ends else len(t)]
CODIF = re.compile(r'^(estatuto_tributario|decreto_1625_2016|resolucion_dian_0227_2025|codigo_|constitucion|decreto_0663|decreto_0410|decreto_1333_1986|decreto_1222_1986|decreto_1400|decreto_0001_1984|ley_0599|ley_1437|ley_1564|decreto_1165_2019|decreto_2555_2010|decreto_1068_2015|decreto_1074_2015)')
def generico(slug):
    """Textos sin anclas (Función Pública, otras sedes .gov.co)."""
    man = manifest(); r = man[slug]; b = (RAW/r['archivo']).read_bytes()
    if r['archivo'].endswith('.pdf'):
        import subprocess; t = subprocess.run(['pdftotext','-layout',str(RAW/r['archivo']),'-'], capture_output=True, text=True).stdout; ls = re.split(r'\n\s*\n|\n(?=\s*ART)', t)
    else:
        try: t = b.decode('utf-8')
        except UnicodeDecodeError: t = b.decode('latin1')
        t = re.sub(r'(?is)<(script|style|head)\b.*?</\1>', ' ', t); t = re.sub(r'(?i)</?(p|div|br|tr|td|li|h\d|table)\b[^>]*>', '\n', t); ls = html.unescape(re.sub(r'<[^>]+>', '', t)).split('\n')
    ls = [re.sub(r'\s+', ' ', x).strip() for x in ls]; ls = [x for x in ls if x]
    ls = [x+' '+ls[i+1] if re.fullmatch(r'ART[ÍI]CULO', x) and i+1 < len(ls) else x for i, x in enumerate(ls)]
    arts = [dict(k='_pre', t='', p=[], n=[], st=None, ev='')]
    for x in ls:
        m = re.match(r'["“]?ART[ÍIíi]CULO\s*(\d+(?:\.\d+)*(?:-\d+)?)\s*[oº°ª]?\s*[\.\-:º°]?|Art[íi]culo\s+(\d+(?:\.\d+)*(?:-\d+)?)\s*[oº°ª]?\s*[\.\-:]', x, re.I)
        if m: arts.append(dict(k=m[1] or m[2], t=x[:200], p=[], n=[], st=None, ev=''))
        arts[-1]['p'].append(dict(x=x, s=[], l=[], e=[], tb=0))
    for a in arts:
        h = ' '.join(p['x'] for p in a['p'])[:500]
        if a['k'] != '_pre' and re.search(r'\((?:Art[íi]culo )?(?:Derogad|DEROGAD)[^)]*\)|^ART\S+ \S+ (?:Derogad|DEROGAD)', h): a['st'] = 'derogado'; a['ev'] = h[:300]
    out = re.sub(r'^\w+:', '', slug); tit = next((x for x in ls if re.search(r'(?i)^(ley|decreto|resoluci)\w*\s+(n\w*\.?\s*)?\d+', x)), ls[0] if ls else '')
    d = dict(slug=out, via=slug, titulo=tit[:200], sha=r['sha256'], url=r['url'], partes=1, arts=arts)
    (OUT/(out+'.json')).write_text(json.dumps(d, ensure_ascii=False)); return slug, len(arts)-1, len(ls), tit[:80]
def parse(slug):
    if slug.startswith(('fp:','x:','bog:','sidn:','mincit:')) or (slug.startswith('alt:') and 'bookmarkaj' not in (RAW/manifest()[slug]['archivo']).read_text('latin1')): return generico(slug)
    man = manifest(); r = man[slug]; out = re.sub(r'^\w+:', '', slug)
    if slug.startswith('senado:'): partes = [slug]+sorted(s for s in man if re.match(re.escape(slug)+r'[:_]pr\d+$', s))
    else: partes = [slug]+sorted(s for s in man if s.startswith(slug+':pr') and not s.endswith('.js'))
    t = '\n'.join((RAW/man[s]['archivo']).read_text('latin1') for s in partes)
    js = notas_js(RAW/man[slug+'.js']['archivo'] if slug+'.js' in man else None)
    tit = plano((re.search(r'name="description" content="([^"]*)', t) or [0, ''])[1])
    body = '\n'.join(cuerpo((RAW/man[q]['archivo']).read_text('latin1')) for q in partes)
    arts = []; cur = dict(k='_pre', t='', p=[], n=[]); arts.append(cur)
    for m in re.finditer(r'<div><a class="caja_vja_encabezado" href="javascript:insRow(\d+)\(\)">([^<]*)</a></div>|<table id="Table\d+"[^>]*>\s*</table>|<p\b[^>]*>(.*?)</p>|<table\b(?! id="Table)[^>]*>(.*?)</table>', body, re.S | re.I):
        if m[1]:
            if re.search('igencia|Editor|Anterior', html.unescape(m[2])):
                q = plano(js.get(m[1], '')); cur['n'].append([html.unescape(m[2]), q[:6000]])
                if 'Anterior' in html.unescape(m[2]): cur.setdefault('leg', []).extend(re.findall(r'ART[IÍ]CULO (\d+(?:\.\d+)*(?:-\d+)?)(?=[\.:])', q))
            continue
        h = m[3] if m[3] is not None else m[4]
        if h is None: continue
        x, S, L, A = parrafo(h)
        if not x.strip(): continue
        for pos, nm in A:
            if re.match(r'(?:<[^>]*>\s*)*ART[IÍ]CULO', x[pos:pos+400]):
                tk = re.match(r'(?:<[^>]*>\s*)*ART[IÍ]CULO\s+(\d+(?:\.\d+)*(?:-\d+)?)', x[pos:pos+400]); nm = nm.strip()
                if tk and not nm.upper().startswith('ET_') and not re.match(re.escape(tk[1])+r'(?![\d.]*\d)(?!-\d)', nm):
                    nm = tk[1]
                cur = dict(k=nm, t='', p=[], n=[]); arts.append(cur)
                hm = re.match(r'(ART[IÍ]CULO\s+[^<]{0,260})', x[pos:]); cur['t'] = hm[1] if hm else ''
                break
            elif re.match(r'\s*(LIBRO|T[IÍ]TULO|CAP[IÍ]TULO|PARTE|SECCI|ANEXO)', x[pos:]) :
                cur = dict(k='#'+nm.strip(), t=x[:120], p=[], n=[]); arts.append(cur); break
        else:  # encabezado sin ancla (norma codificada) o ancla ausente
            hm = re.match(r'\s*ART[IÍ]CULO\s+(\d+(?:\.\d+)*(?:-\d+)?)\s*[oº°]?\.', x)
            if hm and (CODIF.search(out)) and hm[1] != cur['k'] and m[4] is None:
                cur = dict(k=hm[1], t=x[:260], p=[], n=[], sinancla=1); arts.append(cur)
        cur['p'].append(dict(x=x, s=S, l=L, e=editorial(x), tb=int(m[4] is not None)))
    for a in arts:
        a['st'], a['ev'] = (None, '')
        if a['p'] and a['k'][0] not in '_#':
            p = a['p'][0]; a['st'], a['ev'] = estado(p['x'], p['e'])
            if not a['st'] and len(a['p']) > 1 and re.match(r'\s*<', a['p'][1]['x']): a['st'], a['ev'] = estado(a['p'][1]['x'], a['p'][1]['e'][:2])
    d = dict(slug=out, via=slug, titulo=tit, sha=r['sha256'], url=r['url'], partes=len(partes), arts=arts)
    OUT.mkdir(parents=True, exist_ok=True); (OUT/(out+'.json')).write_text(json.dumps(d, ensure_ascii=False))
    na = [a for a in arts if a['k'][0] not in '_#']
    from collections import Counter
    return slug, len(na), sum(len(a['p']) for a in arts), dict(Counter(a['st'] for a in na))
RANGO = ['', 'alt:', 'senado:', 'sen:', 'fp:']   # copia preferida cuando una norma tiene varias; tr:/ev: son solo evidencia
def grupo(v):
    """Procesa las copias de una misma norma en orden fijo y se queda con la primera que tiene artículos."""
    for s in v:
        r = parse(s)
        if r[1]: return r
    return r
if __name__ == '__main__':
    if sys.argv[1:]: G = [[s] for s in sys.argv[1:]]
    else:
        g = {}
        for s, r0 in manifest().items():
            if s.endswith('.js') or re.search(r'[:_]pr\d+$', s) or r0.get('bytes') == 0: continue   # respuestas vacías: quedan en el manifiesto, no son textos
            g.setdefault(re.sub(r'^\w+:', '', s), []).append(s)
        def orden(s):
            p = s[:s.index(':')+1] if ':' in s else ''
            return (90 if p in ('tr:', 'ev:') else RANGO.index(p) if p in RANGO else 50, s)
        G = [sorted(v, key=orden) for v in g.values()]
    with ProcessPoolExecutor(8) as ex:
        for r in ex.map(grupo, G): print(*r)
