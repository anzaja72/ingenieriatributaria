#!/usr/bin/env python3
"""Comprueba que cada cita de evidencia es copia exacta del artículo oficial (texto o notas) y calcula cobertura."""
import json, re, pathlib, sys, html
from resolve import nk
W = pathlib.Path(__file__).resolve().parent.parent/'data/work'; N = {}
def k(s): return re.sub(r'[^0-9a-záéíóúüñ]', '', s.lower())
def texto(s, a):
    if s not in N: N[s] = json.loads((W/'normas'/(s+'.json')).read_text())
    return ' '.join(' '.join(p['x'] for p in x['p'])+' '.join(n[1] for n in x['n'])+' '+x['t'] for x in N[s]['arts'] if nk(x['k']) == nk(a))
def fuera(e):
    """La cita sale solo de una nota o de un texto anterior y el informe no lo dice. Las notas de derogatoria o modificación se explican solas."""
    if e.get('rotulo') or e.get('mostrar') or re.match(r'<?(artículo|ley|código)?\s*(derogad|modificad)', e['cita'].lower()): return False
    return not any(k(e['cita']) in k(' '.join(p['x'] for p in x['p'])+' '+x['t']) for x in N[e['norma']]['arts'] if nk(x['k']) == nk(e['articulo']))
def main(fs):
    mal = 0; tot = 0
    for f in fs:
        for p in json.loads(pathlib.Path(f).read_text())['problemas']:
            for e in p['evidencia']:
                tot += 1
                try: ok = k(e['cita']) in k(texto(e['norma'], e['articulo']))
                except FileNotFoundError: ok = None
                if not ok: mal += 1; print('NO', pathlib.Path(f).name, p['clave'], e, '(sin norma local)' if ok is None else '')
                elif fuera(e): mal += 1; print('SIN ROTULAR', pathlib.Path(f).name, p['clave'], e)
    print('citas', tot, 'sin confirmar', mal)
    return mal
if __name__ == '__main__': raise SystemExit(bool(main(sys.argv[1:])))
