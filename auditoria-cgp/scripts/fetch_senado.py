#!/usr/bin/env python3
"""Vía 2: Secretaría del Senado (basedoc). Baja la norma y sus partes _prNNN. Uso: fetch_senado.py slug[=pagina] ..."""
import sys, re, pathlib
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); import fetch as F
B='http://www.secretariasenado.gov.co/senado/basedoc/'
def job(a):
    s, pg = (a.split('=')+[a])[:2] if '=' in a else (a, a)
    m = F.manifest(); n = 1
    if 'senado:'+s not in m:
        r = F.get('senado:'+s, B+pg+'.html')
        if r[1] != 200: return s, r[1]
    while 'senado:%s:pr%03d' % (s, n) in m: n += 1
    while n < 160:
        prev = (F.RAW/F.manifest()['senado:'+s+('' if n == 1 else ':pr%03d' % (n-1))]['archivo']).read_text('latin1')
        if '%s_pr%03d.html' % (pg, n) not in prev: break
        if F.get('senado:%s:pr%03d' % (s, n), B+'%s_pr%03d.html' % (pg, n))[1] != 200: return s, 'parte %d falló' % n
        n += 1
    return s, 'ok %d partes' % n
with ThreadPoolExecutor(5) as ex:
    for r in ex.map(job, sys.argv[1:]): print(*r)
