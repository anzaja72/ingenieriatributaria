#!/usr/bin/env python3
"""Correcciones de la segunda revisión. Corre después de integrar.py, que vuelve a escribir data/hallazgos.json.
Cada cambio exige hallar el texto que corrige: si integrar.py cambia, la corrida se detiene en vez de saltárselo."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parent.parent/"data/hallazgos.json"; D = json.loads(F.read_text()); P = {p["clave"]: p for p in D["problemas"]}
def cambia(c, campo, a, b):
    assert P[c][campo].count(a) == 1, (c, campo, a); P[c][campo] = P[c][campo].replace(a, b)
def cita(c, ini, **kw):
    L = [e for e in P[c]["evidencia"] if e["cita"].startswith(ini)]; assert len(L) == 1, (c, ini, len(L)); L[0].update(kw)

# Cita del concepto, que la compilación transcribe en una nota del artículo 273.
cita('capitalizaciones-36-3', 'dicha remisión no implica', mostrar=['Concepto DIAN 2769 de 2026', 'https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_2769_2026.htm'])
# La aclaración es un artículo del decreto, no solo una nota.
C = 'ley-21-de-1932'
cita(C, 'se efectúa de conformidad', articulo='1.4.2.1.2')
cambia(C, 'como_te_afecta', 'la aclaración de 2003.', 'la aclaración que trae el artículo siguiente, el 1.4.2.1.2.')
cambia(C, 'que_pasa', 'copió la versión equivocada.', 'copió la versión equivocada y dejó la aclaración aparte, en el artículo 1.4.2.1.2.')
cambia(C, 'vigencia_y_transicion', 'La nota oficial de vigencia del propio artículo recoge la aclaración, así que hay solución interpretativa.', 'El artículo 1.4.2.1.2 del mismo decreto aclara la cita de forma expresa, así que el error ya tiene solución en la norma; el problema es que quien lee solo el 1.4.2.1.1 no se entera.')
# «Esa fecha» no tenía antecedente y se leía como 2019.
cambia('altex-428', 'vigencia_y_transicion', 'Quien importó antes de esa fecha', 'Quien importó hasta el 22 de marzo de 2020')
F.write_text(json.dumps(D, ensure_ascii=False, indent=1)); print('ajustes aplicados')
