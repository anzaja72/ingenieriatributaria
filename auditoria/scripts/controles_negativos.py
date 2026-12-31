#!/usr/bin/env python3
"""Adultera una remisión real de cinco maneras; Lean debe rechazar cada una y aceptar la original."""
import os, re, pathlib, subprocess, json, tempfile
from concurrent.futures import ThreadPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent; L = ROOT/'lean'; LEAN = os.environ.get('LEAN', 'lean')
src = (L/'Auditoria/Ref00.lean').read_text(); imps = '\n'.join(re.findall(r'^import .*$', src, re.M))
m = next(m for m in re.finditer(r'def r(\d+) : Remision := ⟨(\d+), (p\d+), 0x(\w+), (\d+), (\d+), \[⟨(Cat\.n\d+), (\d+), (\d+)⟩\], false⟩', src) if m[9] == '1')
par = re.search(r'def %s : Nat := (0x\w+)' % m[3], src)[1]; frag, cola, largo, norma, clave = m[4], int(m[5]), int(m[6]), m[7], int(m[8])
def t(f=frag, c=cola, l=largo, k=clave, code=1, pend='false', ds=None):
    return '⟨0, %s, 0x%s, %d, %d, %s, %s⟩' % (par, f, c, l, ds if ds is not None else '[⟨%s, %d, %d⟩]' % (norma, k, code), pend)
alt = frag[:-2]+('%02x' % ((int(frag[-2:], 16)+1) % 256))
casos = {'original (debe pasar)': t(), 'fragmento alterado': t(f=alt), 'posición corrida un byte': t(c=cola+1), 'artículo inexistente declarado vigente': t(k=int.from_bytes(b'99999', 'big')),
         'vigente declarado derogado': t(code=5), 'existente declarado inexistente': t(code=0), 'sin destino y sin marcar pendiente': t(ds='[]')}
def corre(kv):
    n, x = kv; f = L/('Control%d.lean' % list(casos).index(n))
    f.write_text('%s\nset_option maxRecDepth 100000\nnamespace Auditoria\ntheorem c : (Remision.ok %s) = true := by decide +kernel\nend Auditoria\n' % (imps, x))
    p = subprocess.run([LEAN, '-R', '.', f.name], cwd=L, env={**os.environ, 'LEAN_PATH': '.'}, capture_output=True, text=True); f.unlink(); return n, p.returncode == 0, p.stdout[:160]
desorden = 'import Auditoria.Nucleo\nnamespace Auditoria\nopen Arbol\ndef n : Norma := ⟨nodo (nodo hoja 9 1 hoja) 5 1 hoja, 10, by decide +kernel, 0⟩\nend Auditoria\n'
def d():
    f = L/'Control9.lean'; f.write_text(desorden); p = subprocess.run([LEAN, '-R', '.', f.name], cwd=L, env={**os.environ, 'LEAN_PATH': '.'}, capture_output=True, text=True); f.unlink(); return 'catálogo desordenado', p.returncode == 0, p.stdout[:160]
def a():
    ids = re.search(r'theorem afectadas : .*? = \[([\d, ]+)\]', (L/'Auditoria/Todo.lean').read_text())[1].split(', ')
    f = L/'Control10.lean'; f.write_text('import Auditoria.Todo\nset_option maxRecDepth 100000\nnamespace Auditoria\ntheorem c : (todas.filter Remision.toca).map Remision.id = [%s] := by decide +kernel\nend Auditoria\n' % ', '.join(ids[:-1]))
    p = subprocess.run([LEAN, '-R', '.', f.name], cwd=L, env={**os.environ, 'LEAN_PATH': '.'}, capture_output=True, text=True); f.unlink(); return 'lista de afectadas por la Ley 2646 con una menos', p.returncode == 0, p.stdout[:160]
with ThreadPoolExecutor(4) as ex: x, y = ex.submit(d), ex.submit(a); res = list(ex.map(corre, casos.items()))+[x.result(), y.result()]
ok = all(p == n.startswith('original') for n, p, _ in res)
for n, p, e in res: print('ACEPTA ' if p else 'RECHAZA', n, '' if p else '— '+e.split('\n')[0][:110])
(ROOT/'data/work/controles.json').write_text(json.dumps([dict(caso=n, acepta=p) for n, p, _ in res], ensure_ascii=False)); print('CONTROLES', 'OK' if ok else 'FALLAN'); raise SystemExit(not ok)
