#!/usr/bin/env python3
"""Lee un artículo del corpus: leer.py <norma> <articulo> [--notas]. Muestra texto con notas editoriales y, con --notas, vigencia y legislación anterior."""
import sys, json, pathlib, importlib.util
R=pathlib.Path(__file__).resolve().parent.parent; f=R/'data/work/normas'/(sys.argv[1]+'.json')
sp=importlib.util.spec_from_file_location('r',R/'scripts/resolve.py'); r=importlib.util.module_from_spec(sp); sp.loader.exec_module(r)
d=json.loads(f.read_text()); print(d['titulo'][:200],'|',d['url'])
for a in d['arts']:
    if r.nk(a['k'])==r.nk(sys.argv[2]):
        print('ESTADO',a['st'])
        for p in a['p']: print('-',p['x'])
        if '--notas' in sys.argv:
            for n in a['n']: print('##',n[0],':',n[1][:3000])
