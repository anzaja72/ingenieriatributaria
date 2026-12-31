"""Lista normas destino (texto o enlace) aún sin descargar."""
import json, pathlib
from collections import Counter
R=pathlib.Path(__file__).resolve().parent.parent; m={json.loads(l)['slug'] for l in open(R/'data/manifiesto.jsonl')}
c=Counter()
for l in open(R/'data/work/remisiones.jsonl'):
    r=json.loads(l)
    for s in {r['t'],r['link']}-{None}:
        if s not in m: c[s]+=1
print('\n'.join('%s %d'%x for x in c.most_common()))
