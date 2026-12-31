#!/usr/bin/env python3
"""Une los hallazgos de los revisores, quita repetidos y fija impacto y orden. Salida: data/hallazgos.json, data/tramites.json, data/work/veredictos.json"""
import json, re, pathlib
from collections import Counter
ROOT = pathlib.Path(__file__).resolve().parent.parent; A = ROOT/'data/work/agentes'
def ev(n, a, c): return dict(norma=n, articulo=a, cita=c)
RV = [json.loads((A/f'r{i}.json').read_text()) for i in range(5)]; H = {p['clave']: p for d in RV for p in d['problemas']}
UNIR = {'convalidacion-termino-574-inexistente': ['convalidacion-termino-574'], 'convalidacion-solo-no-comerciante': ['convalidacion-encabezado-28'], 'liquidacion-paragrafo-segundo-565': ['restitucion-paragrafo-segundo-565'],
 'liquidacion-publicacion-prensa-o-registro': ['plazo-acreedores-prensa-registro'], 'competencia-insolvencia-17-vs-534': ['competencia-insolvencia-17-534'], 'liquidacion-directa-539a-paragrafo': ['liquidacion-directa-paragrafo-539a'],
 'ley-2213-art-13-apelacion-laboral': ['apelacion-laboral-2213-art13'], 'presente-ley-apoyos-en-cgp': ['apoyos-presente-ley-ambigua', 'apoyos-presente-ley-586']}
for k, v in UNIR.items():
    for q in v:
        o = H.pop(q); H[k]['ids'] = sorted(set(H[k]['ids']+o['ids'])); ya = {(e['norma'], e['articulo']) for e in H[k]['evidencia']}
        H[k]['evidencia'] += [e for e in o['evidencia'] if (e['norma'], e['articulo']) not in ya]
CSJ = 'https://consultajurisprudencial.ramajudicial.gov.co/WebRelatoria/FileReferenceServlet?corp=csj&ext=html&file='; CE = 'https://samai.consejodeestado.gov.co/Vistas/Casos/list_procesos.aspx?guid='
MAS = {   # cambios del auditor tras cotejar con el texto y con la jurisprudencia
 'suspension-prescripcion-prorroga-conciliacion': dict(enlaces=[['Corte Suprema, sentencia STC146-2026 (transcribe la regla; su caso no trata de la prórroga)', CSJ+'949600']],
  mas='La Corte Suprema transcribió esta regla en la sentencia STC146-2026, pero el caso no trataba de la prórroga. No hallamos una decisión que la resuelva.'),
 'conciliacion-cautelares-590-contencioso': dict(impacto='alto', titulo='El Código dice que pedir una medida cautelar te libra de conciliar en cualquier proceso; contra el Estado no siempre es así'),
 'herencia-aceptar-20-o-40-dias': dict(impacto='alto', que_pasa='El art. 1289 del Código Civil todavía dice que tenés 40 días para declarar si aceptás una herencia, prorrogables hasta por un año. El art. 492 del CGP invoca ese mismo artículo, pero fija otro plazo: 20 días, prorrogables por otros 20.',
  como_te_afecta='Se abre la sucesión de tu mamá y el juez te requiere para que digas si aceptás la herencia. Buscás el plazo en el Código Civil y contás 40 días. Al día 21 sin responder ni pedir prórroga ya venció el plazo del Código General del Proceso, y la ley presume que renunciaste a tu parte.',
  vigencia_y_transicion='En el proceso de sucesión se aplica el art. 492, por ser posterior y especial. Un tribunal lo leyó así: el 492 modificó el 1289 «en algunos aspectos» (citado en la sentencia STC18422-2025). La presunción exige que te hayan notificado personalmente o por aviso, y no opera si demostrás que ya habías aceptado. El art. 1289 no tiene nota que advierta el cambio.',
  enlaces=[['Corte Suprema, sentencia STC18422-2025 (recoge la decisión del Tribunal de Manizales)', CSJ+'944660']]),
 'convalidacion-termino-574-inexistente': dict(impacto='alto'), 'convalidacion-numerales-545-corridos': dict(impacto='alto'),
 'cpaca209-frutos-60-a-30-dias': dict(impacto='alto', mas='No hallamos una decisión del Consejo de Estado que aclare cuál de los dos plazos rige.'),
 'cpaca203-edicto-inexistente': dict(impacto='bajo', confianza='alta', mas='El Consejo de Estado ya lo aclaró: el edicto desapareció y la remisión debe entenderse hecha a la notificación por estado (Sección Cuarta, autos del 29 de noviembre de 2022 y del 30 de septiembre de 2024).', enlaces=[['Consejo de Estado, Sección Cuarta, auto del 30 de septiembre de 2024', CE+'110010327000201800052001100103']]),
 'casacion-causal-cuarta-por-quinta': dict(mas='La Corte Suprema estudia la nulidad como causal quinta (sentencia SC328-2023), así que en la práctica el número del 349 se lee corregido.', enlaces=[['Corte Suprema, sentencia SC328-2023', CSJ+'826477']]),
}
for k, m in MAS.items():
    m = dict(m); x = m.pop('mas', None); H[k].update(m)
    if x: H[k]['vigencia_y_transicion'] = H[k]['vigencia_y_transicion'].rstrip()+' '+x
N = [dict(clave='erratas-anio-ley', titulo='Dos leyes procesales citan el año equivocado de otra ley', impacto='bajo', origen='CGP art. 623; Ley 1676 de 2013 art. 91', destino='Ley 1437 de 2011 (escrita «de 2010») y Ley 685 de 2001 (escrita «de 2000»)',
  que_pasa='El CGP modifica «el artículo 247 de la Ley 1437 de 2010» y la Ley 1676 deroga «el artículo 247 de la Ley 685 de 2000». Las leyes son de 2011 y de 2001.', como_te_afecta='Copiás la cita en una demanda y el buscador oficial no encuentra la norma. No cambia tu derecho.',
  vigencia_y_transicion='La compilación oficial ya marca los dos errores con «sic». El artículo 247 del CPACA se reescribió después.', correccion='Corregir los años a 2011 y 2001.', confianza='alta', ids=[340, 850],
  evidencia=[ev('ley_1564_2012','623','numeral 4 del artículo 247 de la Ley 1437 de 2010'), ev('ley_1676_2013','91','el artículo 247 de la Ley 685 de 2000')]),
 dict(clave='apoyos-servidores-publicos-17', titulo='La ley de apoyos menciona unos servidores públicos que el artículo citado no nombra', impacto='bajo', origen='Ley 1996 de 2019 art. 20', destino='Ley 1996 de 2019 art. 17',
  que_pasa='El art. 20 permite modificar un acuerdo de apoyo «ante los servidores públicos a los que se refiere el artículo 17». El art. 17 solo habla de conciliadores extrajudiciales en derecho y de sus centros.', como_te_afecta='Querés cambiar un acuerdo de apoyo y buscás qué oficina pública puede atenderte. El artículo citado no nombra ninguna: te quedan la notaría o el centro de conciliación.',
  vigencia_y_transicion='Vigente. Las otras dos vías están claras en el mismo artículo.', correccion='Quitar la mención a los servidores públicos o decir cuáles son.', confianza='alta', ids=[754],
  evidencia=[ev('ley_1996_2019','20','ante los servidores públicos a los que se refiere el artículo 17 de la presente ley'), ev('ley_1996_2019','17','Los acuerdos de apoyo podrán realizarse ante los conciliadores extrajudiciales en derecho')]),
 dict(clave='notificacion-acceso-o-entrega', titulo='Para notificar por correo, una ley mira si abriste el mensaje y el nuevo código laboral si te lo entregaron', impacto='bajo', origen='Ley 2213 de 2022 art. 8', destino='Ley 2452 de 2025 art. 209',
  que_pasa='La Ley 2213 cuenta los términos con el acuse de recibo o cuando se constata «el acceso del destinatario al mensaje». El código laboral de 2025 copia la regla, pero habla de «la entrega del mensaje». No es una cita rota: son dos textos casi iguales con una diferencia.', como_te_afecta='Te demandan ante un juez laboral y el correo llega, pero no lo abrís. Con la regla laboral puede bastar la entrega; no cuentes con que el plazo empieza cuando lo leas.',
  vigencia_y_transicion='El código laboral se aplica a los procesos iniciados desde el 2 de abril de 2026. A los demás se les aplica la Ley 2213.', correccion='Usar la misma palabra en las dos leyes.', confianza='media', ids=[],
  evidencia=[ev('ley_2213_2022','8','constatar el acceso del destinatario al mensaje'), ev('ley_2452_2025','209','constatar la entrega del mensaje al destinario')])]
P = list(H.values())+N
ORDEN = ['suspension-prescripcion-prorroga-conciliacion','conciliacion-cautelares-590-contencioso','herencia-aceptar-20-o-40-dias','convalidacion-termino-574-inexistente','convalidacion-numerales-545-corridos','cpaca209-frutos-60-a-30-dias',
 'ley472-perjuicios-60-a-30-dias','liquidacion-paragrafo-segundo-565','ley-2213-art-13-apelacion-laboral','notificacion-entidades-publicas-612-derogado','ley2540-remisiones-corridas','ley2540-retracto-consumo-plazo','conciliacion-laboral-administrativa','competencia-insolvencia-17-vs-534','comerciante-grande-juez-o-supersociedades']
NI = dict(alto=0, medio=1, bajo=2); P.sort(key=lambda p: (NI[p['impacto']], ORDEN.index(p['clave']) if p['clave'] in ORDEN else 99))
assert len({p['clave'] for p in P}) == len(P) and all(k in H for k in ORDEN)
for p in P:
    for c in ('origen','destino','que_pasa','vigencia_y_transicion','correccion'):
        p[c] = re.sub(r'\bpars?\. ', 'parágrafo ', re.sub(r'\bnums?\. ', 'numeral ', re.sub(r'\bincs?\. ', 'inciso ', p[c])))
T = json.loads((A/'tramites.json').read_text()); (ROOT/'data').mkdir(exist_ok=True)
(ROOT/'data/hallazgos.json').write_text(json.dumps(dict(problemas=P), ensure_ascii=False, indent=1)); (ROOT/'data/tramites.json').write_text(json.dumps(dict(problemas=sorted(T['problemas'], key=lambda p: NI[p['impacto']]), revisadas=len(T['revisadas'])), ensure_ascii=False, indent=1))
R = [json.loads(l) for l in open(ROOT/'data/work/resueltas.jsonl')]; pr = {i for p in P for i in p['ids']}; ex = {e['id'] for d in RV for e in d['errores_extractor']}; ok = {i for d in RV for s in d['sin_problema'] for i in s['ids']}
V = {r['id']: 'problema' if r['id'] in pr else 'extractor' if r['id'] in ex else 'sin_problema' if r['id'] in ok else 'leida' for r in R}; (ROOT/'data/work/veredictos.json').write_text(json.dumps(V))
mal = [r['id'] for r in R if (r['cls'] not in ('vigente','parcial') or r.get('subfalta')) and r['uso'] == 'normativa' and V[r['id']] == 'leida']
print(len(P), Counter(p['impacto'] for p in P), len(T['problemas']), 'páginas;', Counter(V.values()), 'marcadas sin veredicto:', mal)
