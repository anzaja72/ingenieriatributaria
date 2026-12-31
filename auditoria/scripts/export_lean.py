#!/usr/bin/env python3
"""Instantánea a Lean 4: catálogo (árboles), remisiones por bloques y resumen. Salida: lean/Auditoria/*.lean, data/work/lean_indice.json"""
import json, pathlib, re
from collections import Counter, OrderedDict
from resolve import nk
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'; L = ROOT/'lean/Auditoria'
COD = {'vigente':1,'parcial':2,'sustituido':3,'reubicado':4,'derogado':5,'inexequible':6,'nulo':7,'decaido':8,'creado':9}
BL = 200; CB = 6000
def num(s): return int.from_bytes(s.encode(), 'big')
def cod(st): return COD.get(st, 1)
def main():
    for f in list(L.glob('Cat*.lean'))+list(L.glob('Ref*.lean')): f.unlink()   # solo archivos generados por este mismo script
    C = json.loads((W/'catalogo.json').read_text()); R = [json.loads(l) for l in open(W/'resueltas.jsonl')]
    citados = {}
    def dests(r):
        out = [(r['dest'], r['art'], r['sub'])] if r['dest'] in C else []
        if r['ambigua']: out += [(c, r['art'], []) for c in r['cand'] if c in C and c != r['dest']]
        return out
    for r in R:
        for n, a, s in dests(r): citados.setdefault(n, set()).add(a)
    # catálogo: todos los artículos de cada norma citada + sub-unidades de los artículos citados
    norms = sorted(citados); idx = {n: i for i, n in enumerate(norms)}; files = []; cur = []; size = 0; ent = {}
    for n in norms:
        E = {}
        for k, a in C[n]['arts'].items():
            E[num(k)] = cod(a['st'])
            if k in citados[n]:
                for u, d in a['sub'].items(): E[num(k+'|'+u)] = cod(d)
        ent[n] = E; cur.append(n); size += len(E)
        if size > CB: files.append(cur); cur = []; size = 0
    if cur: files.append(cur)
    where = {}
    for fi, ns in enumerate(files):
        o = ['import Auditoria.Nucleo', 'set_option maxRecDepth 100000', 'namespace Auditoria.Cat', 'open Arbol']
        for n in ns:
            where[n] = fi; ks = sorted(ent[n].items()); c = [0]; i = idx[n]
            def build(a, b, depth):
                if a >= b: return 'hoja'
                m = (a+b)//2; t = '(nodo %s %d %d %s)' % (build(a, m, depth+1), ks[m][0], ks[m][1], build(m+1, b, depth+1))
                if b-a > 24 and b-a <= 60 or (b-a > 60 and depth % 3 == 0 and depth):
                    c[0] += 1; o.append('def a%d_%d : Arbol := %s' % (i, c[0], t)); return 'a%d_%d' % (i, c[0])
                return t
            root = build(0, len(ks), 0)
            o.append('/-- %s — %s -/' % (n, re.sub(r'[-/]{2,}', ' ', C[n]['titulo'])[:120])); o.append('def r%d : Arbol := %s' % (i, root))
            o.append('def n%d : Norma := ⟨r%d, %d, by decide +kernel, %d⟩' % (i, i, ks[-1][0]+1, i))
        o.append('end Auditoria.Cat'); (L/('Cat%02d.lean' % fi)).write_text('\n'.join(o)+'\n')
    N = {}; blocks = []; resumen = []
    for b in range(0, len(R), BL):
        rs = R[b:b+BL]; bi = b//BL; used = set(); body = []; P = OrderedDict(); T = Counter()
        for r in rs:
            if r['o'] not in N: N[r['o']] = json.loads((W/'normas'/(r['o']+'.json')).read_text())
            x = N[r['o']]['arts'][r['ai']]['p'][r['p']]['x']; key = (r['o'], r['ai'], r['p'])
            if key not in P: P[key] = 'p%d' % len(P); body.append('def %s : Nat := 0x%s' % (P[key], x.encode().hex()))
            fr = x[r['ini']:r['fin']]; assert fr == r['frag']
            ds = []
            for n, a, s in dests(r):
                A = C[n]['arts'].get(a); used.add(where[n]); ds.append((n, a, cod(A['st']) if A else 0))
                for u in s: ds.append((n, a+'|'+u, cod(A['sub'][u]) if A and u in A['sub'] else 0))
            pend = r['dest'] not in C; T['pend' if pend else ds[0][2]] += 1
            body.append('def r%d : Remision := ⟨%d, %s, 0x%s, %d, %d, [%s], %s⟩' % (r['id'], r['id'], P[key], fr.encode().hex(), len(x[r['fin']:].encode()), len(fr.encode()), ', '.join('⟨Cat.n%d, %d, %d⟩' % (idx[n], num(k), c) for n, k, c in ds), 'true' if pend else 'false'))
        nom = 'Ref%02d' % bi
        o = ['import Auditoria.Nucleo']+['import Auditoria.Cat%02d' % u for u in sorted(used)]+['set_option maxRecDepth 100000', 'namespace Auditoria.'+nom]+body
        o.append('def bloque : List Remision := [%s]' % ', '.join('r%d' % r['id'] for r in rs))
        o.append('theorem comprobado : bloque.all Remision.ok = true := by decide +kernel')
        o.append('theorem validas : ∀ r ∈ bloque, r.Valida := bloque_valido _ comprobado')
        o.append('end Auditoria.'+nom); (L/(nom+'.lean')).write_text('\n'.join(o)+'\n'); blocks.append(nom)
    o = ['import Auditoria.'+b for b in blocks]+['set_option maxRecDepth 100000', 'namespace Auditoria',
      '/-- Todas las remisiones de la instantánea. -/', 'def todas : List Remision := List.flatten [%s]' % ', '.join(b+'.bloque' for b in blocks),
      '/-- Primer destino de la remisión: el artículo citado (99 = norma sin texto oficial recuperado). -/',
      'def Remision.veredicto (r : Remision) : Nat := bif r.pendiente then 99 else match r.destinos with | [] => 99 | d :: _ => d.codigo',
      '/-- Teorema principal: cada fragmento aparece en su párrafo de origen y cada destino tiene el estado declarado. -/',
      'theorem auditoria : ∀ r ∈ todas, r.Valida := by', '  intro r hr', '  simp only [todas, List.mem_flatten, List.mem_cons, List.not_mem_nil, or_false] at hr',
      '  obtain ⟨l, hl, hr⟩ := hr', '  rcases hl with '+' | '.join(['h']*len(blocks))]
    o += ['  · subst h; exact %s.validas r hr' % b for b in blocks]
    from efecto_2646 import DER, main as efecto
    dk = [(idx[n], num(a+('|'+u if u else ''))) for n, a, u, d in DER if n in idx and a in citados[n]]; ds_ = set(dk)
    toca = [r['id'] for r in R if any((idx[n], num(k)) in ds_ for n, a, s in dests(r) for k in [a]+[a+'|'+u for u in s])]
    ef = {x['id'] for x in efecto()}; assert ef <= set(toca), sorted(ef-set(toca)); print('afectadas en Lean', len(toca), 'directas', len(ef), 'solo como candidato', sorted(set(toca)-ef))
    o += ['/-- Partes que deroga el artículo 166 de la Ley 2646 de 2026: (norma, clave). -/', 'def derogadas : List (Nat × Nat) := [%s]' % ', '.join('(%d, %d)' % x for x in dk),
      'def Remision.toca (r : Remision) : Bool := r.destinos.any (fun d => derogadas.any (fun x => Nat.beq x.1 d.norma.indice && Nat.beq x.2 d.clave))',
      '/-- Estas, y ninguna otra, son las remisiones que apuntan a algo derogado por la Ley 2646. -/',
      'theorem afectadas : (todas.filter Remision.toca).map Remision.id = [%s] := by decide +kernel' % ', '.join(map(str, toca))]
    cnt = Counter(99 if r['dest'] not in C else (cod(C[r['dest']]['arts'][r['art']]['st']) if r['art'] in C[r['dest']]['arts'] else 0) for r in R)
    o += ['def cuenta (c : Nat) : Nat := (todas.filter (fun r => Nat.beq r.veredicto c)).length', 'theorem total : todas.length = %d := by decide +kernel' % len(R)]
    nm = {0:'inexistentes',99:'pendientes',**{v:k+'s' for k, v in COD.items()}}
    for c, k in sorted(cnt.items()): o.append('theorem cuenta_%s : cuenta %d = %d := by decide +kernel' % (nm[c], c, k))
    inex = [r['id'] for r in R if r['dest'] in C and r['art'] not in C[r['dest']]['arts']]; pen = [r['id'] for r in R if r['dest'] not in C]
    o += ['def marcadas : List Nat := [%s]' % ', '.join(map(str, inex)), 'def pendientes : List Nat := [%s]' % ', '.join(map(str, pen)),
      '/-- Fuera de las listas de marcadas y pendientes, todo artículo citado existe en el texto oficial recuperado. -/',
      'theorem existencia : todas.all (fun r => Nat.beq r.veredicto 99 && pendientes.contains r.id || Nat.beq r.veredicto 0 && marcadas.contains r.id || Nat.blt 0 r.veredicto && !Nat.beq r.veredicto 99) = true := by decide +kernel',
      '#print axioms auditoria', '#print axioms total', '#print axioms existencia', '#print axioms afectadas', '#eval IO.println s!"remisiones: {todas.length}"', 'end Auditoria']
    (ROOT/'lean/Auditoria/Todo.lean').write_text('\n'.join(o)+'\n')
    (W/'lean_indice.json').write_text(json.dumps(dict(normas={n: 'Cat%02d.n%d' % (where[n], idx[n]) for n in norms}, bloques=len(blocks), entradas=sum(map(len, ent.values())), cuenta={nm[k]: v for k, v in cnt.items()})))
    print(len(norms), 'normas;', sum(map(len, ent.values())), 'entradas;', len(files), 'cat;', len(blocks), 'bloques;', dict(cnt))
if __name__ == '__main__': main()
