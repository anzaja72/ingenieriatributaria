#!/usr/bin/env python3
"""Correcciones revisadas a mano: (norma, artículo de origen, artículo leído) -> (destino, artículo, motivo)."""
MAPA, SUB, EXTRA, ESTADO, CTX, MAPA_POST, PROPIAS_46, NUM_POST = {}, {}, [], {}, {}, [], set(), {}
VISTA = {'ley_1563_2012': {'2': 'ARTÍCULO 2o. CLASES DE ARBITRAJE. La copia del Senado omite este encabezado; el texto completo está en Función Pública'}}
P = 'ley_1564_2012'; CC = 'codigo_comercio'; CP = 'constitucion_politica_1991'
T = {(P,'374','1944'): ('codigo_civil','1944','«del citado código» = Código Civil'), (P,'623','247'): ('ley_1437_2011','247','errata oficial «Ley 1437 de 2010 <sic>»; la ley es de 2011'),
 }
T[(P,'612','197')] = ('ley_1437_2011','197','texto transcrito: «este código» es el CPACA'); T[(P,'616','102')] = ('ley_1437_2011','102','texto transcrito: «este código» es el CPACA')
T[('ley_2445_2025','34','571')] = (P,'571','texto que se inserta en el CGP: «la presente ley» es la Ley 1564')
T[(P,'626','58')] = ('ley_0675_2001','58','la Ley 675 de 2001 se nombra al final de la lista')
T[('ley_1676_2013','91','247')] = ('ley_0685_2001','247','errata: la ley dice «Ley 685 de 2000»; es de 2001')
for a in ('127','1061','1068'): T[('ley_1996_2019','61',a)] = ('codigo_civil',a,'son artículos del Código Civil, adoptado por la Ley 57 de 1887')
for a in '6 8 9 68 74 804 805 816 1006'.split(): T[(P,'626',a)] = (CC,a,'el Código de Comercio se nombra al final de la lista')
for a in ('166','168'): T[('ley_2540_2025','40',a)] = (CP,a,'transcripción de la Constitución en la constancia de sanción')
for a in ('2.2.4.2.13.1.6','2.2.4.2.13.2.3'): T[('ley_2220_2022','141',a)] = ('decreto_1069_2015',a,'Decreto 1069 de 2015')
_N = {}
def parrafo(r):
    import json, pathlib
    if r['o'] not in _N: _N[r['o']] = json.loads((pathlib.Path(__file__).resolve().parent.parent/'data/work/normas'/(r['o']+'.json')).read_text())['arts']
    return _N[r['o']][r['ai']]['p'][r['p']]['x']
def arreglo(r):
    from resolve import nk
    q = T.get((r['o'], r['oa'], nk(r['art'])))
    if q and q[0] == CC:   # el mismo número aparece en otras listas del artículo 626
        x = parrafo(r); i = x.find('artículos 6o, 8o, 9o, 68 a 74'); j = x.find('2027 al 2032 del Código de Comercio')
        if not i <= r['ini'] <= j or i < 0: q = ('ley_0270_1996','8','Ley 270 de 1996') if r['frag'].startswith('artículos 8o inciso 2o') else None
    if q and r['t'] != q[0] and not (r['t'] == 'ley_1480_2011') and not (r['mot'] == 'texto' and r['o'] == P and r['oa'] == '626'): r.update(t=q[0], art=q[1], mot='texto', link=None, cand=[], revisada=q[2])
def subs(r):
    if (r['o'], r['oa'], r['frag']) == ('ley_1563_2012','68','artículos 71, 73 numerales 5 y 6, 76') and r['art'] == '73': r['sub'] = ['num:5','num:6']   # el 76 es otro artículo
ARREGLOS = [arreglo, subs]
for a in ('11','34'):
    for oa in ('396','586'): T[(P,oa,a)] = ('ley_1996_2019',a,'«la presente ley» es la Ley 1996 de 2019, que redactó este artículo')
A = 'ley_1563_2012'; FUERA = {71: 'jurisprudencia pegada por el compilador en el art. 365', 640: 'concordancia del editor en la Ley 2220, art. 141'}
SUB.update({27: (P,'137',['num:4','num:8']), 67: (P,'359',['num:%d' % i for i in (1,2,3,4,5,6,9)]), 173: (P,'468',['num:7']), 632: ('ley_2220_2022','118',['par:2']), 708: (A,'110',['num:1','lit:a']), 709: (A,'110',['num:1','lit:b','lit:c','lit:d']),
 748: ('ley_1561_2012','19',['num:%d' % i for i in (1,3,4,5,6,7,8)]), 877: ('ley_1116_2006','71',['par:?'])})
EXTRA += [(692,'76 numeral 2','76',['num:2']), (692,'77 numeral 1','77',['num:1']), (692,'88 inciso 1 y 3','88',['inc:1','inc:3'])]+[(692,a,a,[]) for a in ('89','90','100','111','116')]+[(698,'77','77',[]), (755,'17 de la presente ley','17',[]),
 (872,'6o de la Ley 222 de 1995','6',[],'ley_0222_1995'), (276,'539A, excepto su parágrafo','539A',['par:?']), (160,'numerales 3, 4 y 5 del mismo artículo','463',['num:3','num:4','num:5'])]
SUB.update({842: ('ley_1676_2013','91',[]), 843: ('ley_1676_2013','91',['inc:2'])}); EXTRA += [(844,'2427 del Código Civil','2427',[],'codigo_civil')]   # el inciso 2o es del 2422
