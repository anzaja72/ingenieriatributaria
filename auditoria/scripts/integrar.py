#!/usr/bin/env python3
"""Integra los hallazgos: une los que comparten causa, unifica el tono y agrega los casos revisados por el auditor.
Salida: data/work/rev_extra.json, data/hallazgos.json (normas) y data/tramites.json (páginas oficiales)."""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'
ET, DUR, RU = 'estatuto_tributario', 'decreto_1625_2016', 'resolucion_dian_0227_2025'
def ev(n, a, c): return dict(norma=n, articulo=a, cita=c)
def caso(v, nota, *ids): return dict(caso=None, veredicto=v, nota=nota, ids=list(ids))
CASOS = [
 caso('salvada','El artículo 617 tiene dos parágrafos sin número; la derogatoria se entiende referida a los dos.',11853),
 caso('historica_valida','Texto sobre reforma agraria con la redacción original transcrita; la cita describe el régimen de 1988.',228,234),
 caso('error_extractor','El texto de la norma cita bien; el enlace del normograma apunta a otro artículo. Se cuenta como hallazgo de página oficial.',162,163,818,913,914,916,918,919),
 caso('historica_valida','La cita opera para inversiones o períodos anteriores a la derogatoria.',193,272,294,295),
 caso('historica_valida','La lista de formularios de transición conserva referencias a regímenes anteriores.',378,379),
 caso('historica_valida','La remisión está escrita para el año gravable 2022.',625),
 caso('salvada','El artículo 555-2 ordena leer las menciones al antiguo registro como referidas al RUT.',688,689,879),
 caso('salvada','El artículo fue incorporado en el Decreto 1333 de 1986 (arts. 196 y 259); la compilación solo muestra la nota de traslado.',4882,4883,4884,4886),
 caso('problema','titulos-globales-2555',2912), caso('problema','erratas-de-numero',3354,4922),
 caso('historica_valida','Saneamiento o derogatoria con efecto ya cumplido.',7041,7043,7246)]
NUEVOS = [
 dict(clave='ley-21-de-1932', titulo='El 4 por mil del Banco de la República cita una ley de correos de 1932', impacto='bajo', origen='Decreto 1625 de 2016, art. 1.4.2.1.1, inciso 3', destino='Ley 21 de 1932, art. 27 (no existe)',
  que_pasa='El inciso trata como una sola operación el traslado de utilidades del Banco de la República «de conformidad con el artículo 27 de la Ley 21 de 1932». Esa ley tiene cinco artículos y trata de correos y telégrafos. La cita correcta es el artículo 27 de la Ley 31 de 1992. El Decreto 522 de 2003 ya lo había aclarado, pero el decreto único de 2016 copió la versión equivocada.',
  como_te_afecta='Trabajás en una tesorería pública o en un banco que registra ese traslado y tenés que justificar por qué no cobrás el gravamen dos veces. La norma citada no te sirve de soporte: tenés que usar la aclaración de 2003.',
  vigencia_y_transicion='La regla sigue vigente. La nota oficial de vigencia del propio artículo recoge la aclaración, así que hay solución interpretativa.', correccion='Cambiar «Ley 21 de 1932» por «Ley 31 de 1992».', confianza='alta', casos=[], ids=[3690],
  evidencia=[ev(DUR,'1.4.2.1.1','de conformidad con el artículo 27 de la Ley 21 de 1932'), ev(DUR,'1.4.2.1.1','se efectúa de conformidad con el artículo 27 de la Ley 31 de 1992 y no como allí aparece')]),
 dict(clave='conciliacion-1069', titulo='Las funciones del comité de conciliación de la DIAN remiten a un artículo que salió del decreto de justicia', impacto='bajo', origen='Decreto 1625 de 2016, art. 1.6.4.1.1', destino='Decreto 1069 de 2015, art. 2.2.4.3.1.2.5 (ya no está)',
  que_pasa='El reglamento define las funciones del comité «además de» las del artículo 2.2.4.3.1.2.5 del Decreto 1069. Ese número no aparece en el texto vigente. El Decreto 42 de 2026 reescribió la sección, que hoy solo tiene los artículos 2.2.4.3.1.1 y 2.2.4.3.1.2. Las funciones de los comités están en el artículo 120 de la Ley 2220 de 2022.',
  como_te_afecta='Pedís conciliar un pleito tributario y querés saber qué puede decidir el comité de la DIAN. La cita no te lleva a ninguna lista de funciones; tenés que ir a la Ley 2220 de 2022.',
  vigencia_y_transicion='El comité conserva sus funciones por la ley. El artículo reglamentario además desarrolla la Ley 2155 de 2021, cuyas conciliaciones tuvieron plazo.', correccion='Remitir al artículo 120 de la Ley 2220 de 2022.', confianza='alta', casos=[], ids=[4634],
  evidencia=[ev(DUR,'1.6.4.1.1','y el artículo 2.2.4.3.1.2.5. del Decreto 1069 de 2015'), ev('decreto_1069_2015','2.2.4.3.1.2','Artículo modificado por el artículo 8 del Decreto 42 de 2026'), ev('ley_2220_2022','120','El Comité de Conciliación ejercerá las siguientes funciones')]),
 dict(clave='licores-ley14-61', titulo='El monopolio de licores se apoya en un artículo derogado en 2016', impacto='bajo', origen='Decreto 1625 de 2016, art. 2.2.1.8.4', destino='Ley 14 de 1983, art. 61',
  que_pasa='El reglamento dice que los departamentos ejercen el monopolio «en desarrollo del artículo 61 de la Ley 14 de 1983». La Ley 1816 de 2016 derogó ese artículo y fijó el régimen actual.',
  como_te_afecta='Vendés licores en un departamento y revisás si hay monopolio o impuesto al consumo. El decreto te manda a una ley derogada; las reglas que te aplican están en la Ley 1816 de 2016.',
  vigencia_y_transicion='La derogatoria rige desde el 1 de enero de 2017. El monopolio subsiste con la ley nueva.', correccion='Citar la Ley 1816 de 2016 o derogar el artículo reglamentario.', confianza='alta', casos=[], ids=[4960],
  evidencia=[ev(DUR,'2.2.1.8.4','En desarrollo del artículo 61 de la Ley 14 de 1983'), ev('ley_1816_2016','42','deroga los artículos 61, 62, 63, 65, 66, 69 y 70 de la Ley 14 de 1983')])]
UNIR = {'altex-428': ['maquinaria-altex'], 'alimentos-424-10': ['alimentos-donados-424-num10'], 'iva-476-renumerado': ['comisionistas-476-num3'], 'cooperativas-19-4': ['cooperativas-19-num4'],
        'becas-158-1-256': ['cnbt-158-1'], 'no-residentes-411': ['software-411']}
CAMBIOS = {
 'altex-428': dict(origen='Estatuto Tributario, art. 428, literal g); Decreto 1625 de 2016, arts. 1.3.1.14.11 a 1.3.1.14.14 y 1.3.1.14.17',
  que_pasa='La exclusión del literal g) es para «usuarios altamente exportadores» y remite al artículo 36 del Decreto 2685 de 1999, derogado. Cinco artículos del reglamento repiten esa condición. Los parágrafos transitorios pasan el beneficio al operador económico autorizado con citas del Decreto 390 de 2016, también derogado.',
  como_te_afecta='Exportás buena parte de tu producción y querés importar una máquina sin IVA. La ley y el reglamento te piden inscribirte como usuario altamente exportador, una calidad que desapareció. Según la DIAN, desde el 22 de marzo de 2020 solo accedés si sos operador económico autorizado, tipo exportador.',
  vigencia_y_transicion='El beneficio subsiste con otra condición: la DIAN lo confirmó en el Oficio 23306 de 2019. Quien importó antes de esa fecha como altamente exportador conserva el beneficio si mantiene los requisitos.',
  correccion='Reescribir el literal g) y los artículos reglamentarios con el operador económico autorizado como único destinatario y escribir allí el porcentaje de exportaciones exigido.'),
 'cooperativas-19-4': dict(que_pasa='Cinco artículos definen a sus destinatarios como las cooperativas del numeral 4 del artículo 19. Desde la Ley 1819 de 2016 ese numeral no existe y las cooperativas están en el artículo 19-4. Ese artículo 19-4 remite, a su vez, a lo que diga el reglamento sobre esta retención: ley y reglamento se citan en círculo.'),
 'becas-158-1-256': dict(origen_extra='Decreto 1625 de 2016, artículos sobre beneficios de ciencia y tecnología'),
 'no-residentes-411': dict(titulo='El Estatuto y el reglamento citan el artículo 411, derogado, para pagos al exterior por software', origen='Estatuto Tributario, art. 592, numeral 2; Decreto 1625 de 2016, arts. 1.2.4.3.1 y 1.6.1.11.7'),
 'parqueadero-ph-residencial': dict(impacto='alto', confianza='alta', titulo='El reglamento dice que tu conjunto residencial no responde por el IVA del parqueadero; la DIAN dice que sí',
  como_te_afecta='Administrás un conjunto residencial y cobrás parqueadero a visitantes. El decreto dice que no sos responsable de IVA. La DIAN sostuvo en 2018 y repitió en 2025 que esa regla no está vigente y que tenés que cobrarlo. Si seguís el decreto, te exponés a que te reclamen el impuesto con sanción.',
  vigencia_y_transicion='El artículo reglamentario no figura derogado en la compilación. La DIAN lo considera sin vigencia porque la ley que lo sustentaba se derogó en 2016. Si el parqueadero se asigna a los propietarios por turnos o sorteo, la DIAN no lo trata como servicio gravado.',
  correccion='Derogar expresamente el inciso del 1.3.1.4.6 o, si se quiere mantener la exclusión, escribirla en el artículo 462-2 del Estatuto.'),
 'aseo-discapacidad-19-num1': dict(origen='Estatuto Tributario, art. 468-3, numeral 4; Decreto 1625 de 2016, art. 1.3.1.8.2, literal a)'),
 'erratas-de-numero': dict(origen='Decreto 1625 de 2016, arts. 1.2.1.18.43, 1.2.1.20.4, 1.3.1.10.9, 2.1.4.7 y 2.2.1.1.2', destino='Artículos «12.1.18.40», «3.32», «2.2.1.77.3», «cuarto» y «2.21.1.13», que no existen con esa numeración',
  que_pasa='Cinco citas llevan a números inexistentes. «12.1.18.40» debe ser 1.2.1.18.40. «Artículo 3.32 del Estatuto» debe ser 332. «2.2.1.77.3» del Decreto 1079 debe ser 2.2.1.7.7.3. «Artículo cuarto del presente decreto» conserva la numeración del decreto compilado y corresponde al 2.1.4.4. «2.21.1.13» debe ser 2.2.1.1.13.',
  como_te_afecta='Cambiás un camión viejo por uno nuevo y querés la exención de IVA. El requisito de equivalencia te manda al artículo 2.2.1.77.3, que no existe; está en el 2.2.1.7.7.3. Lo mismo te pasa si buscás el «artículo 3.32» del Estatuto: es el 332.',
  vigencia_y_transicion='Los cinco destinos correctos existen y el contexto permite identificarlos.', correccion='Corregir a «1.2.1.18.40», «332», «2.2.1.7.7.3», «2.1.4.4» y «2.2.1.1.13».'),
 'doble-nacionalidad-ley43': dict(confianza='alta', vigencia_y_transicion='La exclusión está escrita en el propio decreto y no depende de la cita. La Ley 2332 de 2023 derogó la Ley 43 y conserva la regla de doble nacionalidad en su artículo 34.', correccion='Cambiar la cita por el artículo 34 de la Ley 2332 de 2023.'),
 'ley223-160-657-b': dict(vigencia_y_transicion='El artículo 160 no figura derogado en los textos descargados. El artículo 657 rige con el texto de las Leyes 1819 de 2016 y 2010 de 2019. Los conceptos de la DIAN que se encontraron, de 1996 y 2003, son anteriores a la renumeración y no resuelven la equivalencia.')}
EVID = {'doble-nacionalidad-ley43': [ev('ley_2332_2023','34','El nacional colombiano que posea doble nacionalidad')], 'parqueadero-ph-residencial': [ev('oficio_7653_2025','_pre','no se encuentra vigente porque tiene por fundamento el artículo 186 de la Ley 1607 de 2012'), ev('oficio_16044_2018','_pre','los conjuntos residenciales son responsables del IVA')],
 'altex-428': [ev('oficio_23306_2019','_pre','Después del 22 de marzo de 2020, solo los Operadores Económicos Autorizados tipo usuario exportador')],
 'erratas-de-numero': [ev(DUR,'1.3.1.10.9','la equivalencia señalada en el artículo 2.2.1.77.3 Decreto número 1079 de 2015'), ev('decreto_1079_2015','2.2.1.7.7.3','EQUIVALENCIA PARA LA REPOSICIÓN')]}
IDS = {'erratas-de-numero': [3354, 4922], 'titulos-globales-2555': [2912]}
VOS = dict(Compras='Comprás', pides='pedís', Pides='Pedís', Vendes='Vendés', buscas='buscás', Buscas='Buscás', copias='copiás', Eres='Sos', pagas='pagás', declaras='declarás', expones='exponés', Debes='Tenés que', debes='tenés que', Tienes='Tenés', tienes='tenés',
 calculas='calculás', Lees='Leés', lees='leés', puedes='podés', Haces='Hacés', sabes='sabés', Cobras='Cobrás', Quieres='Querés', quieres='querés', Presenta='Presentá', Recibes='Recibís', respondes='respondés', revisas='revisás', licencias='licenciás',
 Liquidas='Liquidás', repartes='repartís', Importas='Importás', necesitas='necesitás', Estudias='Estudiás', Pierdes='Perdés', esperas='esperás')
def tono(t, et):
    if et: t = re.sub(r'\btú\b', 'vos', re.sub(r'\b(%s)\b' % '|'.join(VOS), lambda m: VOS[m[1]], t))
    for a, b in ((r'\ben el corpus\b','en los textos descargados'),(r'el corpus no conserva','los textos descargados no conservan'),(r'\bdel corpus\b','de la compilación'),(r'\bET\b','Estatuto')): t = re.sub(a, b, t)
    for a, b in ARREGLA.items(): t = t.replace(a, b)
    return t
FICHA = 'https://www.gov.co/ficha-tramites-y-servicios/'
ARREGLA = {'licenciás de software': 'licencias de software'}
def tr(clave, titulo, fichas, que, como, corr, evid, impacto): return dict(clave=clave, titulo=titulo, fichas=fichas, que_pasa=que, como_te_afecta=como, correccion=corr, evidencia=evid, impacto=impacto)
TRAM = [
 tr('enlaces-normograma','En la compilación en línea de la DIAN, 38 enlaces abren una norma distinta de la citada',[],
  'El texto cita bien, pero el enlace lleva a otra norma. En los artículos 125-5, 764-5, 886, 887 y 888 del Estatuto son 8 casos. En el Decreto 1625 son 21, en la Resolución 227 son 8 y en la Ley 1819 hay 1.',
  'Leés el artículo 887 del Estatuto y tocás el enlace del artículo 59. El enlace apunta a la Ley 1819 de 2016, no al Estatuto. Si no lo notás, terminás leyendo otra regla.',
  'Corregir el destino de esos enlaces según el texto de cada cita.', [ev(ET,'887','artículos 58 y 59 de este Estatuto'), ev(DUR,'1.4.1.4.4','artículo 527 del E.T.')],'bajo'),
 tr('inversion-estatal-uvt','La ficha de autorretenedores fija en pesos un tope que la norma mide en UVT, y manda a certificar una resolución compilada',['T178'],
  'Para empresas con inversión estatal, la ficha habla de un patrimonio superior a $10.000.000.000. La Resolución Única exige 290.000 UVT, que en 2026 son $15.188.460.000. Además pide certificar los requisitos del artículo 1 de la Resolución 5707 de 2019, hoy artículo 1.1.3.1.1 de la Resolución Única.',
  'Dirigís una empresa con inversión estatal y patrimonio de $12.000 millones. La ficha te hace creer que entrás por la vía especial, sin acreditar ingresos ni número de clientes. Con la norma vigente no llegás al tope y te pueden negar la solicitud.',
  'Escribir 290.000 UVT y citar el artículo 1.1.3.1.1 de la Resolución 227 de 2025.', [ev(RU,'1.1.3.1.1','cuenta con un patrimonio superior a doscientas noventa mil (290.000) Unidades de Valor Tributario (UVT)'), ev(RU,'1.1.3.1.1','(Artículo 1o, Resolución 5707 de 2019'), ev(RU,'1.2.1','Fijar en cincuenta y dos mil trescientos setenta y cuatro pesos ($52.374)')],'medio'),
 tr('rut-uvt-1943','La ficha para actualizar el RUT muestra una multa con un valor viejo y se apoya en una ley inexequible',['T5870'],
  'La ficha dice que la multa es de 1 a 2 UVT, a «$ 36.308 para 2020». La UVT de 2020 fue de $35.607 y la de 2026 es de $52.374. Entre sus fundamentos figura toda la Ley 1943 de 2018, inexequible desde el 1 de enero de 2020.',
  'Te mudaste, no actualizaste el RUT y calculás la multa con la ficha. Por diez días a 2 UVT te da $726.160; con la UVT de 2026 son $1.047.480.',
  'Mostrar la UVT del año o enlazar a la resolución que la fija, y retirar la Ley 1943 de 2018.', [ev(RU,'1.2.1','Fijar en cincuenta y dos mil trescientos setenta y cuatro pesos ($52.374)'), ev('resolucion_dian_0084_2019','_pre','treinta y cinco mil seiscientos siete pesos ($35.607)'), ev(ET,'658-3','la sanción será de dos (2) UVT por cada día de retraso'), ev('ley_1943_2018','1','Ley INEXEQUIBLE a partir del 1o. de enero de 2020')],'medio'),
 tr('iva-saldos-307','La ficha de devolución de saldos de IVA confunde dos agencias y cita un artículo mal escrito',['T307'],
  'Para proyectos costa afuera, la ficha pide la certificación de la Agencia Nacional de Hidrocarburos y a renglón seguido dice que la expide la «Agencia Nacional Minera». El decreto exige la de Hidrocarburos. También cita el «articulo 1.6.121.15», que no existe: es el 1.6.1.21.15.',
  'Explorás hidrocarburos en el mar y armás tu solicitud de devolución. Si pedís la certificación a la agencia minera, perdés tiempo y te arriesgás a que te inadmitan la solicitud.',
  'Nombrar solo a la Agencia Nacional de Hidrocarburos y escribir 1.6.1.21.15.', [ev(DUR,'1.6.1.21.15','Certificación expedida por la Agencia Nacional de Hidrocarburos o la entidad que haga sus veces')],'medio'),
 tr('devoluciones-resoluciones','Las fichas de devoluciones siguen citando tres resoluciones ya absorbidas por la Resolución Única',['T280','T281','T300','T305','T306','T307'],
  'Las fichas citan como fundamento las Resoluciones 151 de 2012, 57 de 2014 y 82 de 2020. Desde septiembre de 2025 sus reglas están en la Resolución 227 de 2025, que derogó el texto de los artículos compilados. Las seis fichas se actualizaron después, en junio de 2026.',
  'Preparás una devolución y citás la Resolución 151 porque así lo dice la ficha. La regla puede ser la misma, pero el número vigente es otro (artículos 1.8.3.1.1 y siguientes).',
  'Reemplazar las tres resoluciones por los artículos de la Resolución 227 de 2025.', [ev(RU,'1.8.3.1.1','(Artículo 1o, Resolución 151 de 2012)'), ev(RU,'8','queda derogado el texto de los artículos de las resoluciones aquí compilado')],'bajo'),
 tr('certificados-26-2019','Los certificados de residencia fiscal y situación tributaria citan una resolución ya compilada',['T284','T20133'],
  'Las dos fichas remiten a la Resolución 26 de 2019 para saber qué documentos llevar. Hoy esa lista está en el artículo 1.6.6.3 de la Resolución 227 de 2025.',
  'Necesitás el certificado para aplicar un convenio de doble tributación. La ficha te manda a la resolución de 2019; la lista vigente está en el artículo 1.6.6.3 de la Resolución Única.',
  'Citar los artículos 1.6.6.1 y siguientes de la Resolución 227 de 2025.', [ev(RU,'1.6.6.3','REQUISITOS PARA LA PRESENTACIÓN DE LA SOLICITUD DE CERTIFICADOS DE ACREDITACIÓN DE RESIDENCIA FISCAL'), ev(RU,'1.6.6.3','(Artículo 3o, Resolución 26 de 2019)')],'bajo'),
 tr('donaciones-importadas-175','La ficha de bienes donados se apoya en el Código de Procedimiento Civil derogado',['T175'],
  'La ficha cita los artículos 44 y 45 del Decreto 1400 de 1970, el antiguo Código de Procedimiento Civil. El Código General del Proceso lo derogó.',
  'Representás a una fundación que importa equipos donados y revisás cómo acreditar tu poder. La ficha te lleva a un código que ya no rige.',
  'Citar la Ley 1564 de 2012.', [ev('decreto_1400_1970','44','Artículo derogado por el literal c) del artículo 626 de la Ley 1564 de 2012'), ev('ley_1564_2012','626','queda derogado el Código de Procedimiento Civil expedido mediante los Decretos números 1400 y 2019 de 1970')],'bajo'),
 tr('enlaces-fichas','Dos fichas enlazan normas a páginas privadas o a otra resolución',['T170','T281'],
  'La ficha T170 enlaza la Resolución 62 de 2014 al archivo de la Resolución 6 de 2016, y la Resolución 12379 de 2015 a una página comercial. La T281 enlaza el Estatuto a una página que no es del Estado.',
  'Abrís el enlace para leer la norma y llegás a otra resolución o a una página privada, sin garantía de que el texto esté al día.',
  'Enlazar cada norma a la compilación oficial de la DIAN.', [], 'bajo')]
def main():
    (W/'rev_extra.json').write_text(json.dumps(dict(casos=CASOS, tema=[], problemas=NUEVOS), ensure_ascii=False, indent=1))
    P = {}
    for f in ('rev_et','rev_dur1','rev_dur2','rev_leyes_ru','rev_extra'):
        for p in json.loads((W/(f+'.json')).read_text())['problemas']:
            q = {k: (tono(v, f == 'rev_et') if isinstance(v, str) and k not in ('clave','impacto','confianza') else v) for k, v in p.items() if k != 'casos'}
            if p['clave'] in P:   # misma clave en dos paquetes: misma causa
                a = P[p['clave']]; a['ids'] = sorted(set(a['ids'])|set(p['ids'])); a['evidencia'] += [e for e in p['evidencia'] if e not in a['evidencia']]
            else: P[p['clave']] = q
    for a, bs in UNIR.items():
        for b in bs:
            q = P.pop(b); m = P[a]; m['ids'] = sorted(set(m['ids'])|set(q['ids'])); m['evidencia'] += [e for e in q['evidencia'] if e not in m['evidencia']]
            if q['origen'] not in m['origen'] and 'origen' not in CAMBIOS.get(a, {}): m['origen'] += '; '+q['origen']
    for c, d in CAMBIOS.items(): P[c].update({k: v for k, v in d.items() if k != 'origen_extra'})
    for c, e in EVID.items(): P[c]['evidencia'] += e
    for c, i in IDS.items(): P[c]['ids'] = sorted(set(P[c]['ids'])|set(i))
    o = {'alto': 0, 'medio': 1, 'bajo': 2}; L = sorted(P.values(), key=lambda p: o[p['impacto']])
    (ROOT/'data/hallazgos.json').write_text(json.dumps(dict(problemas=L), ensure_ascii=False, indent=1)); (ROOT/'data/tramites.json').write_text(json.dumps(dict(problemas=TRAM), ensure_ascii=False, indent=1))
    from collections import Counter; print(len(L), Counter(p['impacto'] for p in L), 'trámites', len(TRAM), 'ids', len({i for p in L for i in p['ids']}))
if __name__ == '__main__': main()
