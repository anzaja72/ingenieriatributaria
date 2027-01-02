#!/usr/bin/env python3
"""Correcciones de la segunda revisión. Corre después de integrar.py, que vuelve a escribir data/hallazgos.json.
Cada cambio exige hallar el texto que corrige: si integrar.py cambia, la corrida se detiene en vez de saltárselo."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parent.parent/"data/hallazgos.json"; D = json.loads(F.read_text()); P = {p["clave"]: p for p in D["problemas"]}
def cambia(c, campo, a, b):
    assert P[c][campo].count(a) == 1, (c, campo, a); P[c][campo] = P[c][campo].replace(a, b)
def cita(c, ini, **kw):
    L = [e for e in P[c]["evidencia"] if e["cita"].startswith(ini)]; assert len(L) == 1, (c, ini, len(L)); L[0].update(kw)

# Citas que no son texto vigente: el informe lo dice.
ANT, NOTA = 'texto anterior a la Ley 2445 de 2025', 'nota del editor, no es texto de la ley'
cita('convalidacion-termino-574-inexistente', 'impedirá que el deudor presente una nueva solicitud de convalidación durante el término previsto en el artículo 544', rotulo=ANT)
cita('convalidacion-numerales-545-corridos', '5. Se interrumpirá', rotulo=ANT)
cita('liquidacion-directa-539a-paragrafo', 'excepto su numeral 2, y 539A , excepto', rotulo='texto de la Ley 2445 antes del Decreto 1136 de 2025')
cita('cpaca203-edicto-inexistente', 'La notificación por edicto a que hacía', rotulo=NOTA)
cita('ley1116-art10-sin-paragrafo', 'El último inciso de la modificación', rotulo=NOTA)
# Las dos copias oficiales de la Ley 2220 no coinciden.
C = 'ley-2220-art-70-cita-cgp-37'
P[C].update(
 titulo='La copia del Senado de la ley de conciliación cita el artículo 37 del CGP y no el 372',
 destino='CGP art. 37 en la copia del Senado; art. 372 en la de Función Pública',
 que_pasa='En la copia del Senado, el art. 70 dice que, si ya hubo audiencia de conciliación sin acuerdo, se prescinde de la conciliación «prevista en el artículo 37» del CGP. Ese artículo trata de los encargos de un juez a otro. La conciliación dentro del proceso civil está en la audiencia inicial del art. 372. La copia de Función Pública sí dice «artículo 372». Las dos copias oficiales no coinciden, así que el error puede ser solo de transcripción y no de la ley. Falta comprobarlo en el Diario Oficial.',
 correccion='Comprobar el texto en el Diario Oficial. Si la ley dice 372, corregir la copia del Senado; si dice 37, corregir la ley.',
 confianza='media',
 duda='las copias oficiales se contradicen',
 otras_fuentes=[['Ley 2220 de 2022, art. 70 (copia de Función Pública)', 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=188766', 'se prescindirá de la conciliación prevista en el artículo 372 del Código General del Proceso']])
cita(C, 'se prescindirá de la conciliación', rotulo='copia del Senado')
F.write_text(json.dumps(D, ensure_ascii=False, indent=1)); print('ajustes aplicados')
