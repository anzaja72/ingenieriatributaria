#!/usr/bin/env python3
"""Capa posterior al corte: Ley 2646 de 2026. Salida: data/ley_2646.json {problemas, tabla, cambios, otras}.
Las páginas citadas se leyeron en la imagen del PDF, no solo en el OCR."""
import json, pathlib
from efecto_2646 import main as efecto
from subs_2646 import T
from resolve import subunidades
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'
L, ET, DUR, RU = 'ley_2646_2026', 'estatuto_tributario', 'decreto_1625_2016', 'resolucion_dian_0227_2025'
def ev(n, a, c, pg=None): return dict(norma=n, articulo=a, cita=c, **(dict(pagina=pg) if pg else {}))
P = [
 dict(clave='l2646-nube-476', titulo='La ley da dos fechas para quitar la exclusión de IVA al software y la nube: 2027 y 2028', impacto='alto', origen='Ley 2646 de 2026, art. 42, parágrafo transitorio, y art. 166, numeral 4, literal a)', destino='Estatuto Tributario, art. 476, numerales 20 y 21',
  que_pasa='El artículo 166 deroga los numerales 20 y 21 del artículo 476 desde el 1 de enero de 2027. El parágrafo transitorio del artículo 42 dice que esa misma derogatoria surte efectos desde el 1 de enero de 2028. La tarifa nueva del 5 % también empieza en 2028.',
  como_te_afecta='Vendés alojamiento web o servicios en la nube y facturás en marzo de 2027. Con el artículo 42 seguís sin cobrar IVA. Con el artículo 166 tendrías que cobrarlo, y a la tarifa general, porque la del 5 % arranca en 2028.',
  vigencia_y_transicion='El parágrafo del artículo 42 es la regla específica y nombra la derogatoria del artículo 166. Eso favorece leer 2028, y así no queda un año intermedio a tarifa general. Es nuestra lectura: no hallamos una posición oficial.',
  correccion='Sacar los numerales 20 y 21 del literal a) del artículo 166 y ponerlos en el literal b), que empieza en 2028.', confianza='alta', ids=[11403, 11859],
  evidencia=[ev(L,'42','surtirá efectos a partir del 1 de enero de 2028',53), ev(L,'166','los numerales 20 y 21 del artículo 476',206), ev(L,'42','servidores (hosting), computación en',53), ev(ET,'476','Suministro de páginas web, servidores (hosting), computación en la nube (cloud computing)')]),
 dict(clave='l2646-ambiental-424', titulo='La exclusión de IVA para equipos ambientales queda escrita dos veces, con un número ya ocupado y fechas que no cuadran', impacto='medio', origen='Ley 2646 de 2026, arts. 37, 162 y 166, numeral 4, literal a)', destino='Estatuto Tributario, art. 424, numerales 7, 12 y 20',
  que_pasa='El artículo 166 deroga el numeral 7 desde el 1 de enero de 2027. El artículo 37 repite la exclusión como numeral 20 y el artículo 162 la repite como numeral 12. Ese numeral 12 ya existe y excluye la venta de inmuebles. Los dos parágrafos transitorios mandan leer las citas al numeral 7 como hechas al 12, pero hablan del numeral 7 «vigente al 31 de diciembre de 2027», cuando ya llevaría un año derogado.',
  como_te_afecta='Comprás en 2027 un equipo de control de vertidos con tu certificación ambiental. El reglamento, la certificación y la ley citan tres numerales distintos. El proveedor busca el 12 y puede encontrar «la venta de bienes inmuebles». Podés perder tiempo probando que la exclusión sigue.',
  vigencia_y_transicion='La exclusión no desaparece: los artículos 37 y 162 no fijan una fecha posterior para el texto nuevo. Las certificaciones y solicitudes anteriores al 1 de enero de 2028 valen para bienes comprados o importados hasta el 31 de diciembre de 2028. La ley dice «adiciónese» el numeral 12, no que reemplace el de inmuebles.',
  correccion='Dejar un solo numeral, el 20, cambiar la cita de los parágrafos transitorios y alinear la fecha con la derogatoria. Después, actualizar los cinco artículos del Decreto 1625 que citan el numeral 7.', confianza='alta', ids=[3490, 3492, 3500, 3502, 3538, 11384, 11832, 11855],
  evidencia=[ev(L,'37','del Estatuto Tributario vigente al 31 de diciembre de 2027',49), ev(L,'162','Adiciónese un numeral 12 y un parágrafo transitorio al artículo 424',203), ev(L,'166','A partir del 1 de enero de 2027 los numerales 5, 6, 7 y 16 del artículo 424',206), ev(ET,'424','La venta de bienes inmuebles'), ev(DUR,'1.3.1.14.4','424 numeral 7 y 428 literal f)')]),
 dict(clave='l2646-simple-905-908', titulo='Régimen Simple: el Estatuto y el reglamento citan requisitos y parágrafos que la ley eliminó o cambió de número', impacto='medio', origen='Estatuto Tributario, art. 910, parágrafo 2; Decreto 1625 de 2016, arts. 1.5.8.1.4, 1.5.8.3.7 a 1.5.8.3.13, 1.5.8.4.1, 1.5.8.4.2, 2.1.1.11, 2.1.1.20 y 2.1.1.21; Resolución DIAN 227 de 2025, arts. 1.4.4.7 y 1.5.1.1.3.3', destino='Estatuto Tributario, arts. 905 y 908, con el texto de la Ley 2646',
  que_pasa='La ley reescribe los artículos 905 y 908. El 905 baja de seis numerales a tres. En el 908 desaparece el parágrafo 6 y los demás suben un puesto: las tarifas municipales pasan del 3 al 2, el anticipo del 4 al 3 y las ganancias ocasionales del 6 al 5. Veintiuna remisiones conservan los números anteriores. El reglamento también mantiene el tope de 100.000 UVT, que la ley sube a 130.000.',
  como_te_afecta='Tu empresa factura 110.000 UVT y querés entrar al Régimen Simple en 2027. La ley te lo permite. El artículo 1.5.8.4.1 del reglamento todavía exige menos de 100.000 UVT. Si buscás cómo pagar el anticipo en el parágrafo 4, encontrás la regla para quien tiene varias actividades.',
  vigencia_y_transicion='Los cambios del Régimen Simple rigen desde el 1 de enero de 2027. Para el año gravable 2026 las citas siguen llevando al texto anterior. Entre el tope de la ley y el del decreto, prima el de la ley.',
  correccion='Actualizar los números en el artículo 910 y en el reglamento, y cambiar 100.000 por 130.000 UVT.', confianza='alta', ids=[941, 3888, 3918, 3920, 3925, 3926, 3927, 3934, 3946, 3952, 3959, 3969, 3970, 3975, 3986, 4889, 4895, 4897, 4899, 6009, 6060],
  evidencia=[ev(L,'72','inferiores a 130.000 UVT',86), ev(L,'75','Parágrafo 5. En el año gravable en el que el contribuyente',92), ev(L,'75','Parágrafo 3. Los contribuyentes del impuesto unificado',90), ev(L,'166','regirán a partir del 1 de enero de 2027',206), ev(ET,'910','en los términos del parágrafo 4 del Artículo 908'), ev(DUR,'1.5.8.4.1','inferiores a 100.000 UVT')]),
 dict(clave='l2646-clausura-640', titulo='Cierre de locales: la lista de sanciones sin rebaja pasa a incluir a quien está en mora', impacto='medio', origen='Estatuto Tributario, art. 640, parágrafo 3', destino='Estatuto Tributario, art. 657, numerales 1, 2 y 3, con el texto de la Ley 2646',
  que_pasa='El artículo 640 impide graduar el cierre por los numerales 1, 2 y 3 del artículo 657. La ley quita el antiguo numeral 1, sobre no facturar, y los demás suben un puesto. El numeral 3 ahora trata de quien no declaró o está en mora de más de tres meses, que antes era el 4 y no estaba en esa lista.',
  como_te_afecta='Tenés un restaurante y debés el impuesto al consumo hace cuatro meses. Hasta ahora podías pedir que la sanción de cierre se graduara. Con los números nuevos, el artículo 640 te lo niega, aunque ese artículo no se tocó.',
  vigencia_y_transicion='El artículo 131 no fija fecha propia, así que rige desde la promulgación. El cierre por mora no se aplica si declarás y pagás. Se puede discutir si el cambio fue deliberado; la ley no lo dice.',
  correccion='Cambiar en el artículo 640 «numerales 1, 2 y 3 del 657» por «numerales 1 y 2 del 657», si no se quiso endurecer la sanción por mora.', confianza='media', ids=[11248],
  evidencia=[ev(ET,'640','numerales 1, 2 y 3 del 657'), ev(ET,'657','se encuentre en omisión de la presentación de la declaración o en mora'), ev(L,'131','2. Por un término de treinta (30) días, cuando las materias primas',163), ev(L,'131','4. Por un término de tres (3) días, cuando se establezca la no adopción',163)])]
E27, PR = '1 de enero de 2027', 'Promulgación'
TABLA = [  # tema, qué se deroga, desde, quién lo cita, qué pasa, ids
 ('Neveras de reemplazo con IVA del 5 %','Estatuto, art. 468-1, num. 3',E27,'Decreto 1625, arts. 1.3.1.8.1.2, 1.3.1.8.1.3 y 1.3.1.8.1.6','El reglamento queda sin la tarifa que desarrolla.',[3272,3273,3276]),
 ('Servicios turísticos a residentes en el exterior','Estatuto, art. 481, lit. d)',E27,'Decreto 1625, arts. 1.3.1.11.1 y 1.6.1.21.15','Dejan de ser exentos. En 2027 y 2028 pagan 5 % (art. 41 de la ley).',[3398,4360]),
 ('Celulares y tabletas de hasta 22 UVT','Estatuto, art. 424, num. 6',E27,'Decreto 1625, art. 1.3.1.12.10','Se acaba la exclusión de IVA.',[3414,3415]),
 ('Computadores de hasta 50 UVT','Estatuto, art. 424, num. 5',E27,'Decreto 1625, art. 1.3.1.12.21','Se acaba la exclusión de IVA.',[3434]),
 ('Envíos urgentes que no pagaban IVA','Estatuto, art. 428, lit. j)',E27,'Decreto 1625, art. 1.3.1.14.21','Se acaba la exclusión.',[3536]),
 ('Precios de refinados para liquidar IVA','Estatuto, art. 465',E27,'Decreto 1625, art. 1.3.1.16.1','La fijación de precios pierde el artículo citado.',[3545]),
 ('Impuesto a plásticos de un solo uso','Ley 2277 de 2022, arts. 50 a 53',PR,'Decreto 1625, arts. 1.5.6.4.1, 1.5.6.4.2, 1.5.6.4.6 y 1.6.1.13.2.54','El reglamento queda sin impuesto. Puede servir para períodos anteriores.',[3857,3858,3865,4296]),
 ('Tiquetes de máquina registradora POS','Estatuto, art. 616-1, par. 2',PR,'Decreto 1625, art. 1.6.1.4.26; Resolución DIAN 227, art. 1.5.3.6.2','La regla que niega costos y descuentos al comprador pierde esta base legal.',[4122,4123,6371]),
 ('Ajuste anual del impuesto al carbono','Ley 1819 de 2016, art. 222, par. 1',PR,'Resolución DIAN 227, art. 1.2.1.1.2','La ley fija tarifas en UVT desde 2027.',[5126]),
 ('Impuesto al patrimonio','Estatuto, arts. 292-3 a 298-8',E27,'Decreto 1625, art. 1.6.1.13.2.53; Resolución DIAN 227, art. 1.3.5.10.4; Decreto 173 de 2026, arts. 4 y 5','Las citas valen para lo causado antes de 2027.',[4290,4292,4294,5287,11196,11199,11201])]
YA = {3479: 'ya estaba rota (hallazgo iva-476-renumerado)', 7815: 'lista derogatoria de 1998, sin efecto actual'}
CAMBIOS = {  # clave del hallazgo → (estado, nota, cita que lo respalda)
 'navieras-240-par8': ('Se corrige', 'Desde el 1 de enero de 2027 el artículo 114-1 tiene otro texto y ya no cita el parágrafo 8 del artículo 240.', ev(L,'23','tarifas de que tratan los parágrafos 1, 2, 3 y 4 del artículo 240',32)),
 'renare-155-175': ('Pierde objeto', 'La ley deroga el numeral 16 desde el 1 de enero de 2027. Hasta ese día la cita equivocada sigue ahí; después se acaba la exclusión que contenía.', ev(L,'166','los numerales 5, 6, 7 y 16 del artículo 424',206)),
 'clausura-658': ('Se corrige en parte', 'El artículo 652-1 tiene otro texto y ya no cita el 658. El artículo 735 sigue igual, así que el recurso contra la clausura todavía apunta a un artículo derogado.', ev(L,'129','incurrirán en una sanción que será la mayor entre',161)),
 'simple-908-num4': ('Cambia', 'Desde el 1 de enero de 2027 el numeral 4 vuelve a ser el de comidas y bebidas, pero la tabla del anticipo pasa al parágrafo 3. La cita al parágrafo 4 sigue equivocada.', ev(L,'75','Actividades de expendio de comidas y bebidas',89)),
 'carbono-221-par3': ('Cambia', 'El parágrafo 1 tiene texto nuevo, que ya no menciona el tope del 50 %. El reglamento sigue citando el parágrafo 3.', ev(L,'55','El impuesto nacional al carbono no se causa para los sujetos pasivos que certifiquen ser carbono neutro',61)),
 'plasticos-cec-errata': ('Cambia', 'La ley deroga el impuesto. El error importa solo para corregir declaraciones de períodos anteriores.', ev(L,'166','los artículos 50, 51, 52 y 53 de la Ley 2277 de 2022',205)),
 'ley223-160-657-b': ('Sigue igual', 'El artículo 657 tiene otro texto y tampoco trae el literal b).', ev(L,'131','Se entiende por doble facturación la expedición de dos o más facturas',163))}
def main():
    RS = {r['id']: r for r in map(json.loads, open(W/'resueltas.jsonl'))}; assert all(RS[i]['art'] in ('476', '424') for i in (11403, 11859, 11384, 11832, 11855))
    A = efecto(); viva = {x['id'] for x in A if x['uso'] == 'normativa' and not x['posterior'] and x['oest'] not in ('derogado','inexequible','nulo','decaido') and not x['origen_derogado']}
    tab = {i for t in TABLA for i in t[5]}; assert tab | {3490,3492,3500,3502,3538} | set(YA) == viva, viva ^ tab
    H = {p['clave'] for p in json.loads((ROOT/'data/hallazgos.json').read_text())['problemas']}; assert set(CAMBIOS) <= H
    S5, S8 = subunidades(T[ET,'905']), subunidades(T[ET,'908']); assert 'num:3' in S5 and 'num:4' not in S5 and 'num:6' not in S5 and 'par:5' in S8 and 'par:6' not in S8
    (ROOT/'data/ley_2646.json').write_text(json.dumps(dict(problemas=P+[dict(clave=k, evidencia=[v[2]], cambio=v[0], nota=v[1]) for k, v in CAMBIOS.items()], tabla=TABLA, ya=YA), ensure_ascii=False, indent=1))
    print(len(P), 'hallazgos de la ley;', len(TABLA), 'filas;', len(tab), 'remisiones en la tabla;', len(CAMBIOS), 'problemas previos afectados')
if __name__ == '__main__': main()
