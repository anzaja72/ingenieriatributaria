#!/usr/bin/env python3
"""Vuelve a pedir cada URL del manifiesto y compara la huella, sin tocar la instantánea. Escribe data/redescarga.json.
Uso: redescargar.py [--solo-centrales]"""
import sys, json, pathlib, hashlib, urllib.request
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); import fetch as F
M = F.manifest(); C = set(json.loads((F.ROOT/'scripts/alcance.json').read_text())['centrales'])
if '--solo-centrales' in sys.argv: M = {k: v for k, v in M.items() if k in C}
def uno(r):
    try:
        with F.opener.open(urllib.request.Request(r['url'], headers={'User-Agent': F.UA}), timeout=45) as h: s = hashlib.sha256(h.read()).hexdigest()
        return r['slug'], 'igual' if s == r['sha256'] else 'cambió'
    except Exception as e: return r['slug'], 'error: %s' % e
with ThreadPoolExecutor(6) as ex: R = dict(ex.map(uno, M.values()))
(F.ROOT/'data/redescarga.json').write_text(json.dumps(R, ensure_ascii=False, indent=1))
from collections import Counter; print(Counter(v.split(':')[0] for v in R.values())); print([k for k, v in R.items() if v != 'igual'][:20])
