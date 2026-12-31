#!/usr/bin/env python3
"""Problemas del Estatuto Tributario revisados a mano. Los ids se localizan por (origen, artículo, destino, artículo destino)."""
import json, pathlib
W = pathlib.Path(__file__).resolve().parent.parent/'data/work'; ET, DUR = 'estatuto_tributario', 'decreto_1625_2016'
P = []
def p(clave, titulo, impacto, origen, destino, que, afecta, vig, corr, ev, refs, conf='alta'):
    P.append(dict(clave=clave, titulo=titulo, impacto=impacto, origen=origen, destino=destino, que_pasa=que, como_te_afecta=afecta, vigencia_y_transicion=vig, correccion=corr, confianza=conf, casos=[], refs=refs, evidencia=[dict(norma=n, articulo=a, cita=c) for n, a, c in ev]))
p('renare-155-175', 'La exclusión de IVA para proyectos de reducción de emisiones cita el artículo del Fondo Adaptación', 'alto',
  'Estatuto Tributario, art. 424, numeral 16', 'Ley 1753 de 2015, art. 155 (debía ser 175)',
  'El numeral 16 excluye de IVA la maquinaria para proyectos inscritos en el Registro Nacional de Reducción de Emisiones «definido en el artículo 155 de la Ley 1753 de 2015». El artículo 155 trata del Fondo Adaptación. El registro lo crea el artículo 175.',
  'Compras equipos para un proyecto inscrito en el registro de emisiones y pides la factura sin IVA. El proveedor abre el artículo citado, encuentra el Fondo Adaptación y puede cobrarte el IVA por precaución.',
  'El numeral está vigente. El artículo 175 fue modificado por la Ley 2294 de 2023 y conserva el registro. La compilación de la DIAN ya advierte que la cita debe leerse como artículo 175, pero la ley no se ha corregido.',
  'Cambiar «artículo 155» por «artículo 175» en el numeral 16 del artículo 424.',
  [(ET,'424','definido en el artículo 155 de la Ley 1753 de 2015'),('ley_1753_2015','155','DEL FONDO ADAPTACIÓN'),('ley_1753_2015','175','Créese el Registro Nacional de Reducción de las Emisiones')], [(ET,'424','ley_1753_2015','155')])
p('iva-476-renumerado', 'El reglamento del IVA y el propio Estatuto citan numerales del artículo 476 que hoy tratan de otra cosa', 'alto',
  'Decreto 1625 de 2016, arts. 1.3.1.7.7, 1.3.1.13.1, 1.3.1.13.2, 1.3.1.13.3, 1.3.1.13.7, 1.3.1.13.8, 1.3.1.13.9, 1.3.1.13.11, 1.3.1.13.12 y 1.3.1.13.16; Estatuto Tributario, arts. 431, 432, 433, 442 y 461', 'Estatuto Tributario, art. 476',
  'La lista de servicios excluidos de IVA se reescribió con las Leyes 1943 de 2018 y 2010 de 2019 y cambió de numeración. Diez artículos del reglamento y cinco del Estatuto conservan los números viejos. Los numerales existen, pero el contenido no corresponde: el numeral 3, citado para intereses y comisiones de bolsa, hoy trata de planes de salud; el 2, citado para transporte, trata de seguridad social; el 20, citado para tiquetes aéreos, trata de licencias de software.',
  'Vendes tiquetes aéreos a una ruta sin transporte terrestre y buscas el soporte para no cobrar IVA. El reglamento te manda al numeral 20 del artículo 476, que habla de licencias de software. La exclusión aérea está en el numeral 10. Si copias el numeral del decreto en tu soporte, quedará mal sustentado.',
  'Las exclusiones que siguen en el artículo 476 se aplican por la ley, no por el número que cite el decreto. Algunas reglas perdieron su base: la DIAN anota derogatoria tácita para comisiones de seguros y títulos de capitalización.',
  'Actualizar los números: 3→16 (intereses), 17→28 (tarjetas), 3→23 (comisionistas y fondos), 2→9 (transporte), 6→5 (educación), 4→24 literal a) (distritos de riego, según la nota de la DIAN) y 20→10 (transporte aéreo). Revisar los arts. 431, 432, 433, 442 y 461 del Estatuto.',
  [(DUR,'1.3.1.13.16','numeral 20 del artículo 476 del Estatuto Tributario, no causan el impuesto sobre las ventas los tiquetes'),(ET,'476','20. Adquisición de licencias de software'),(ET,'476','10. El transporte aéreo nacional de pasajeros'),(DUR,'1.3.1.7.7','numeral 3 del artículo 476 del Estatuto Tributario, dentro del concepto de intereses'),(ET,'476','16. Los intereses y rendimientos financieros por operaciones de crédito'),(ET,'432','artículo 476 numerales 10 y 11')],
  [(DUR,k,ET,'476') for k in '1.3.1.7.7 1.3.1.13.1 1.3.1.13.2 1.3.1.13.3 1.3.1.13.7 1.3.1.13.8 1.3.1.13.9 1.3.1.13.11 1.3.1.13.12 1.3.1.13.16'.split()]+[(ET,k,ET,'476') for k in '431 432 433 442 461'.split()])
p('capitalizaciones-36-3', 'El Estatuto y el reglamento aún ofrecen como no gravada una capitalización cuyo beneficio se derogó', 'alto',
  'Estatuto Tributario, art. 273; Decreto 1625 de 2016, arts. 1.2.1.12.1 y 1.2.1.22.27', 'Estatuto Tributario, arts. 36-3 y 130',
  'El artículo 273 dice que la revalorización del patrimonio se distribuye como ingreso no gravado si se capitaliza según el artículo 36-3. El reglamento repite la regla y la extiende a otras utilidades. El artículo 36-3 está derogado desde el 1 de enero de 2023 y el 130 desde la Ley 1819 de 2016.',
  'Eres socio y en 2026 tu empresa te entrega acciones al capitalizar la revalorización del patrimonio. El artículo 273 dice que no pagas. La DIAN sostiene lo contrario desde febrero de 2026, porque la norma que daba el beneficio ya no existe. Si no lo declaras, te expones a una corrección con sanción.',
  'Las capitalizaciones hechas hasta el 31 de diciembre de 2022 se rigen por el artículo 36-3 entonces vigente. El Concepto DIAN 2769 de 2026, citado en la compilación oficial, concluye que la mención del artículo 273 no mantiene vivo el beneficio.',
  'Suprimir en el artículo 273 la frase que remite al 36-3 o decir de forma expresa cómo tributa la capitalización. Derogar el art. 1.2.1.12.1 o limitarlo a operaciones anteriores a 2023.',
  [(ET,'273','de conformidad con lo previsto en el artículo 36-3 de este Estatuto, en cuyo caso se distribuirá como un ingreso no gravado'),(ET,'36-3','derogado a partir del 1 de enero de 2023 por el artículo 96 de la Ley 2277 de 2022'),(ET,'273','dicha remisión no implica la subsistencia del tratamiento fiscal especial allí previsto'),(DUR,'1.2.1.22.27','de conformidad con lo establecido en el artículo 36-3 del Estatuto Tributario')],
  [(ET,'273',ET,'36-3'),(DUR,'1.2.1.12.1',ET,'36-3'),(DUR,'1.2.1.12.1',ET,'130'),(DUR,'1.2.1.22.27',ET,'36-3')])
p('sanciones-107-1', 'La regla sobre multas e indemnizaciones no deducibles remite a un numeral que nunca existió', 'medio',
  'Estatuto Tributario, art. 105, numeral 2, literal c)', 'Estatuto Tributario, art. 107-1, numeral 3',
  'El literal niega la deducción de multas y condenas «diferentes a las laborales con sujeción a lo prevista en el numeral 3 del artículo 107-1». El artículo 107-1 solo tiene dos numerales. Los pagos por litigios laborales están en el numeral 2. La Ley 1819 de 2016 creó ambos textos ya con el error.',
  'Tu empresa paga una condena laboral y quiere deducirla. El artículo 105 te envía a un numeral 3 inexistente. Debes sustentar que la regla aplicable es la del numeral 2, que exige cumplir los requisitos para deducir salarios.',
  'El artículo 105 está vigente y la Corte Constitucional declaró exequible el aparte de condenas (C-324 de 2022). El texto original de la Ley 1819 confirma que nunca hubo numeral 3.',
  'Cambiar «numeral 3» por «numeral 2» en el literal c).',
  [(ET,'105','con sujeción a lo prevista en el numeral 3 del artículo 107-1'),('ley_1819_2016','63','2. Los pagos salariales y prestacionales, cuando provengan de litigios laborales'),('ley_1819_2016','61','numeral 3 del artículo 107-1')], [(ET,'105',ET,'107-1')])
p('navieras-240-par8', 'La excepción de aportes para empresas navieras apunta a un parágrafo que desapareció', 'medio',
  'Estatuto Tributario, art. 114-1, parágrafo 6', 'Estatuto Tributario, art. 240, parágrafo 8',
  'El parágrafo 6 obliga a pagar todos los aportes a quienes liquiden la tarifa del parágrafo 8 del artículo 240. La Ley 2277 de 2022 reescribió el artículo 240, que hoy termina en el parágrafo 7. No queda una tarifa a la cual aplicar la excepción.',
  'Tienes una empresa naviera y calculas la nómina de 2026. Lees que no puedes usar la exoneración de aportes, pero la tarifa que te excluía ya no está en la ley. Debes decidir si la exoneración general te cubre, y conviene pedir concepto a la DIAN.',
  'La nota del editor en la compilación oficial señala la posible pérdida de efecto del parágrafo. Quien consolidó la tarifa anterior debe revisar el régimen de transición del artículo 96 de la Ley 2277.',
  'Derogar el parágrafo 6 del artículo 114-1 o limitarlo a quienes conservan la tarifa anterior.',
  [(ET,'114-1','que liquiden la tarifa prevista en el parágrafo 8o del artículo 240 del Estatuto Tributario'),(ET,'240','PARÁGRAFO 7o')], [(ET,'114-1',ET,'240')])
p('donaciones-125-num2', 'Las reglas de donaciones a partidos remiten a un numeral que ya no existe', 'medio',
  'Estatuto Tributario, art. 125-4', 'Estatuto Tributario, art. 125, numeral 2',
  'El artículo 125-4 extiende el beneficio del «numeral 2 del artículo 125» a otras donaciones y envía a «las condiciones previstas en el artículo 125». Desde la Ley 1819 de 2016 el artículo 125 solo regula donaciones a bibliotecas públicas y no tiene numerales.',
  'Haces una donación cubierta por una norma especial y buscas qué requisitos debes cumplir. El artículo 125-4 te lleva a una regla sobre bibliotecas. No sabes si puedes restar la donación ni con qué límite.',
  'El cambio rige desde 2017. Las donaciones a entidades del régimen especial tienen hoy su propio descuento en el artículo 257.',
  'Derogar el artículo 125-4 o remitirlo al artículo 257 con el beneficio que el legislador quiera conservar.',
  [(ET,'125-4','Para los fines previstos en el numeral 2 del artículo 125 de este Estatuto'),(ET,'125','INCENTIVO A LA DONACIÓN DEL SECTOR PRIVADO EN LA RED NACIONAL DE BIBLIOTECAS')], [(ET,'125-4',ET,'125')])
p('seguro-vida-223', 'La retención sobre indemnizaciones excluye los seguros de vida citando un artículo derogado', 'medio',
  'Estatuto Tributario, art. 401-2', 'Estatuto Tributario, art. 223 (hoy art. 303-1)',
  'El artículo 401-2 deja por fuera de su retención las indemnizaciones de los artículos 45 y 223. El 223, sobre seguros de vida, fue derogado. Las indemnizaciones por seguro de vida pasaron al artículo 303-1, que las grava como ganancia ocasional en lo que supere 3.250 UVT.',
  'Cobras un seguro de vida y la aseguradora debe decidir si te retiene. La ley que excluía ese pago cita un artículo sin texto. El reglamento, en el artículo 1.2.4.9.1, sigue nombrando las indemnizaciones por seguros de vida. La aseguradora puede aplicar criterios distintos y tú tendrías que reclamar.',
  'El artículo 223 fue derogado por las Leyes 1943 de 2018 y 2010 de 2019. El artículo 303-1 vigente es el de la Ley 2277 de 2022.',
  'Cambiar «223» por «303-1» y precisar si la parte gravada tiene retención.',
  [(ET,'401-2','contempladas en los artículos 45 y 223 del Estatuto Tributario'),(ET,'223','derogado por el artículo 122 de la Ley 1943 de 2018 y el artículo 160 de la Ley 2010 de 2019'),(ET,'303-1','Las indemnizaciones por seguros de vida están gravadas con la tarifa aplicable a las ganancias ocasionales'),(DUR,'1.2.4.9.1','Las indemnizaciones por seguros de vida')], [(ET,'401-2',ET,'223')])
p('clausura-658', 'El recurso contra la sanción por romper sellos cita un artículo derogado', 'medio',
  'Estatuto Tributario, arts. 652-1 y 735', 'Estatuto Tributario, art. 658 (hoy art. 657, parágrafo 3)',
  'El artículo 735 da diez días para recurrir la sanción por incumplir la clausura «de que trata el artículo 658». Ese artículo se derogó con la Ley 1819 de 2016. La sanción pasó al parágrafo 3 del artículo 657, que duplica el cierre y no dice qué recurso procede.',
  'La DIAN duplica el cierre de tu local porque considera que abriste antes de tiempo. Quieres recurrir y el artículo que fija el plazo de diez días menciona una sanción derogada. Presenta el recurso dentro de los diez días para no arriesgar tu defensa.',
  'La sanción sigue viva en el artículo 657. La lectura razonable es que el recurso del artículo 735 también la cubre.',
  'Cambiar «artículo 658» por «parágrafo 3 del artículo 657» en ambos artículos.',
  [(ET,'735','sanción por incumplir la clausura de que trata el artículo 658, procede el recurso de reposición'),(ET,'658','derogado por el artículo 376 de la Ley 1819 de 2016'),(ET,'657','se incrementará el término de clausura al doble del inicialmente impuesto')], [(ET,'652-1',ET,'658'),(ET,'735',ET,'658')])
p('devolucion-650-1', 'El rechazo de devoluciones y una corrección con sanción reducida dependen de artículos derogados', 'medio',
  'Estatuto Tributario, art. 588, parágrafo 2, y art. 857', 'Estatuto Tributario, arts. 650-1 y 650-2',
  'El artículo 857 permite inadmitir una devolución cuando la declaración se tiene por no presentada según los artículos 580 y 650-1. El 588 permite corregir con sanción del 2 % las fallas de los artículos 580, 650-1 y 650-2. Los dos últimos se derogaron con la Ley 1819 de 2016.',
  'Pides la devolución de un saldo a favor y tu dirección en el RUT está desactualizada. El artículo 857 aún menciona esa causal, pero la norma que la definía no existe. Si te inadmiten solo por eso, puedes discutirlo.',
  'La parte que remite al artículo 580 sigue vigente. Solo queda sin objeto la mención de los artículos 650-1 y 650-2.',
  'Suprimir «650-1» y «650-2» de los artículos 588 y 857.',
  [(ET,'857','por las causales de que tratan los artículos 580 y 650-1'),(ET,'650-1','derogado por el artículo 376 de la Ley 1819 de 2016'),(ET,'588','a), b) y d) del artículo 580, 650-1 y 650-2')], [(ET,'588',ET,'650-1'),(ET,'588',ET,'650-2'),(ET,'857',ET,'650-1')])
p('reteiva-376-1', 'La retención de IVA en pagos con tarjeta y las devoluciones citan un sistema derogado', 'bajo',
  'Estatuto Tributario, arts. 437-2 y 857', 'Estatuto Tributario, art. 376-1',
  'Dos reglas remiten a la retención «a través de entidades financieras» del artículo 376-1. Ese artículo se derogó con la Ley 1819 de 2016.',
  'Pides una devolución de IVA y el artículo 857 habla de retenciones consignadas por los bancos según el 376-1. Ese sistema ya no tiene norma: tu soporte es el certificado de retención ordinario.',
  'La retención de IVA en tarjetas sigue en el artículo 437-2. Solo queda sin objeto la referencia al 376-1.',
  'Suprimir la mención del artículo 376-1 en ambos artículos.',
  [(ET,'437-2','a través de entidades financieras en los términos del artículo 376-1 de este Estatuto'),(ET,'376-1','derogado por el artículo 376 de la Ley 1819 de 2016'),(ET,'857','conforme lo prevé el artículo 376-1 de este Estatuto')], [(ET,'437-2',ET,'376-1'),(ET,'857',ET,'376-1')])
p('consumo-506', 'Las obligaciones del pequeño restaurante frente al impuesto al consumo están en un artículo derogado', 'medio',
  'Estatuto Tributario, art. 512-14', 'Estatuto Tributario, art. 506',
  'El artículo 512-14 ordena al antiguo régimen simplificado del impuesto al consumo cumplir las obligaciones del artículo 506. Ese artículo fue derogado cuando desapareció el régimen simplificado del IVA.',
  'Tienes un restaurante pequeño que no es responsable del impuesto al consumo. Buscas qué debes tener al día y la ley te envía a un artículo sin texto. La regla cercana, para el IVA, es registrar tu condición de no responsable en el RUT.',
  'El artículo 506 fue derogado por las Leyes 1943 de 2018 y 2010 de 2019. La nota de vigencia oficial remite a esos cambios.',
  'Escribir las obligaciones en el propio artículo 512-14 o remitir al parágrafo 3 del artículo 437.',
  [(ET,'512-14','deberán cumplir con las obligaciones señaladas en el artículo 506 de este Estatuto'),(ET,'506','derogado por el artículo 122 de la Ley 1943 de 2018 y el artículo 160 de la Ley 2010 de 2019'),(ET,'437','deberán registrar en el Registro Único Tributario (RUT) su condición de tales')], [(ET,'512-14',ET,'506')])
p('patrimonio-649', 'La explicación por activos omitidos exige pagar una sanción que ya no existe', 'medio',
  'Estatuto Tributario, art. 709-1', 'Estatuto Tributario, art. 649 (ver art. 239-1)',
  'Si la DIAN cuestiona un aumento de patrimonio, el artículo 709-1 solo acepta la explicación de que el bien venía de antes cuando se acredita el pago de la sanción del artículo 649. Esa sanción se derogó con la Ley 1819 de 2016. Hoy los activos omitidos se tratan en el artículo 239-1.',
  'Recibes un requerimiento porque tu patrimonio subió y respondes que el lote era tuyo desde hace años. La ley te pide el recibo de una sanción que nadie puede liquidar. Tendrás que usar la vía del artículo 239-1.',
  'El artículo 709-1 no figura derogado, pero su condición es hoy imposible de cumplir de forma literal.',
  'Derogar el artículo 709-1 o remitirlo al artículo 239-1.',
  [(ET,'709-1','acredite el pago o acuerdo de pago de la sanción de que trata el artículo 649'),(ET,'649','derogado por el artículo 376 de la Ley 1819 de 2016'),(ET,'239-1','podrán incluir como renta líquida gravable en la declaración')], [(ET,'709-1',ET,'649')])
p('activos-fijos-258-2', 'La prohibición de sumar beneficios por IVA de activos fijos cita un artículo derogado', 'bajo',
  'Estatuto Tributario, art. 491, parágrafo', 'Estatuto Tributario, art. 258-2',
  'El parágrafo prohíbe usar el beneficio del artículo 491 junto con el del 258-2, sobre maquinaria pesada. Ese artículo fue derogado por las Leyes 1943 de 2018 y 2010 de 2019.',
  'Compras maquinaria y revisas si puedes combinar beneficios. La prohibición que lees no aplica a ninguna norma vigente; las reglas actuales están en el artículo 258-1.',
  'No hay consecuencia para compras actuales, salvo la confusión sobre qué beneficio está prohibido acumular.',
  'Suprimir el parágrafo o referirlo al artículo 258-1 si esa es la intención.',
  [(ET,'491','con el que consagra el artículo 258-2 del Estatuto Tributario'),(ET,'258-2','derogado por el artículo 122 de la Ley 1943 de 2018')], [(ET,'491',ET,'258-2')])
p('codigo-procedimiento-civil', 'Embargos y pruebas de la DIAN siguen citando el Código de Procedimiento Civil derogado', 'bajo',
  'Estatuto Tributario, arts. 771-1 y 839-1', 'Código de Procedimiento Civil, arts. 251 y 681 (hoy Código General del Proceso)',
  'El artículo 839-1 envía al artículo 681 del Código de Procedimiento Civil para los embargos que no regula. El 771-1 cita el 251 para el valor de los documentos. Ese código fue derogado por la Ley 1564 de 2012.',
  'La DIAN embarga un bien que el Estatuto no regula y quieres verificar el trámite. La cita te lleva a un código derogado. La regla actual sobre embargos está en el artículo 593 del Código General del Proceso.',
  'El Código General del Proceso reemplazó al anterior y conserva reglas equivalentes, por lo que el efecto es de búsqueda.',
  'Cambiar las citas por los artículos 593 y 243 del Código General del Proceso.',
  [(ET,'839-1','de acuerdo con lo dispuesto en el artículo 681 del Código de Procedimiento Civil'),(ET,'771-1','señalados en el artículo 251 del Código de Procedimiento Civil'),('ley_1564_2012','593','EMBARGOS'),('ley_1564_2012','243','CLASES DE DOCUMENTOS')], [(ET,'771-1','decreto_1400_1970','251'),(ET,'839-1','decreto_1400_1970','681')])
p('doble-contabilidad-74', 'Un requisito para que la contabilidad sirva de prueba remite a un artículo derogado', 'bajo',
  'Estatuto Tributario, art. 774, numeral 5', 'Código de Comercio, art. 74',
  'La contabilidad vale como prueba si no está en las circunstancias del artículo 74 del Código de Comercio, sobre doble contabilidad. El Código General del Proceso derogó ese artículo desde el 1 de enero de 2014.',
  'La DIAN cuestiona tus libros en una visita. Uno de los cinco requisitos legales te manda a un artículo sin texto, y no queda claro qué conducta debe probar la DIAN.',
  'La doble contabilidad sigue siendo una irregularidad sancionable en el artículo 654 del Estatuto. Los otros cuatro requisitos no cambian.',
  'Cambiar la remisión por una prohibición expresa de llevar doble contabilidad.',
  [(ET,'774','No encontrarse en las circunstancias del artículo 74 del Código de Comercio'),('codigo_comercio','74','derogado por el literal c) del artículo 626 de la Ley 1564 de 2012'),(ET,'654','doble contabilidad')], [(ET,'774','codigo_comercio','74')])
p('no-residentes-411', 'La excepción para no declarar de los no residentes incluye un artículo derogado', 'bajo',
  'Estatuto Tributario, art. 592, numeral 2', 'Estatuto Tributario, art. 411',
  'El extranjero sin residencia no declara si todos sus ingresos tuvieron la retención de los artículos 407 a 411. El 411, sobre programas de computador, fue derogado por las Leyes 1943 de 2018 y 2010 de 2019.',
  'Eres un desarrollador extranjero y licencias software a una empresa colombiana. Buscas si la retención te libera de declarar y uno de los artículos del rango está vacío. Debes ubicar tu pago en los artículos 407 a 410.',
  'Los artículos 407 a 410 siguen vigentes, de modo que la excepción opera para los pagos que cubren.',
  'Cambiar «407 a 411» por «407 a 410».',
  [(ET,'592','de que tratan los artículos 407 a 411, inclusive'),(ET,'411','derogado por el artículo 122 de la Ley 1943 de 2018')], [(ET,'592',ET,'411')])
p('fiducia-90-1', 'La fiducia gratuita remite a una regla de inmuebles derogada en 2003', 'bajo',
  'Estatuto Tributario, art. 102', 'Estatuto Tributario, art. 90-1',
  'Para transferencias gratuitas por fiducia, el artículo 102 aplica los artículos 90 y 90-1. El 90-1, sobre el valor de venta de inmuebles, fue derogado por la Ley 863 de 2003.',
  'Recibes un apartamento por una fiducia familiar y buscas con qué valor calcular el impuesto. Una de las dos normas citadas no existe. La regla vigente está en el artículo 90.',
  'El artículo 90 regula hoy el precio de enajenación, también de inmuebles.',
  'Suprimir «y 90-1».',
  [(ET,'102','previstas en los artículos 90 y 90-1 de este Estatuto'),(ET,'90-1','derogado por el artículo 69 de la Ley 863 de 2003')], [(ET,'102',ET,'90-1')])
p('dividendo-30-num3', 'La liquidación de sociedades cita un numeral que el concepto de dividendo ya no tiene', 'bajo',
  'Estatuto Tributario, art. 301', 'Estatuto Tributario, art. 30, numeral 3',
  'El artículo 301 se apoya en el numeral 3 del artículo 30 para tratar como dividendo lo que se reparte al liquidar una sociedad. Desde la Ley 1819 de 2016 el artículo 30 tiene dos numerales.',
  'Liquidas tu sociedad y repartes utilidades acumuladas. Quieres saber qué parte es dividendo y qué parte ganancia ocasional, y el numeral citado no existe. Debes apoyarte en el numeral 1, que cubre toda distribución de beneficios.',
  'La definición amplia del numeral 1 permite llegar al mismo resultado desde 2017.',
  'Cambiar «artículo 30 numeral 3o.» por «artículo 30, numeral 1».',
  [(ET,'301','según lo previsto en el artículo 30 numeral 3o.'),(ET,'30','1. Toda distribución de beneficios, en dinero o en especie')], [(ET,'301',ET,'30')])
p('altex-428', 'La exclusión de IVA para importar maquinaria industrial usa una calificación aduanera derogada', 'medio',
  'Estatuto Tributario, art. 428', 'Decreto 2685 de 1999, art. 36, literal b); Decreto 390 de 2016, art. 675',
  'La exclusión del literal g) es para «usuarios altamente exportadores» y remite al artículo 36 del Decreto 2685 de 1999. El régimen aduanero de 1999 fue reemplazado. Los parágrafos transitorios trasladan el beneficio al operador económico autorizado con citas del Decreto 390 de 2016, también derogado.',
  'Importas una máquina que no se fabrica en Colombia y pides no pagar IVA por tu volumen de exportaciones. La norma mide ese requisito con un decreto derogado. La vía segura es verificar si necesitas la autorización de operador económico autorizado antes de importar.',
  'La Ley 1819 de 2016 ordenó que, vencido el plazo aduanero, el beneficio opere para los operadores económicos autorizados. Por eso el beneficio subsiste, pero con otra condición.',
  'Reescribir el literal g) con el operador económico autorizado como único requisito y eliminar las citas de los decretos derogados.',
  [(ET,'428','requisito previsto en el literal b) del artículo 36 del Decreto 2685 de 1999'),(ET,'428','operará para los operadores económicos autorizados'),(ET,'428','numeral 1 del artículo 675 del Decreto 390 de 2016')], [(ET,'428','decreto_2685_1999','36'),(ET,'428','decreto_0390_2016','675')])
p('residuos-et', 'Citas residuales del Estatuto a artículos derogados o cambiados, sin efecto en la liquidación actual', 'bajo',
  'Estatuto Tributario, arts. 74-1, 89, 169, 191, 239, 437 (literal e), 551 y 562', 'Estatuto Tributario, arts. 158-1, 57, 171, 207-2, 42, 485-1 y 548; Ley 1819 de 2016, art. 333',
  'Ocho artículos conservan citas a normas derogadas o que hoy tratan de otro tema. Cada una tiene su propia derogatoria, pero comparten el efecto: la regla que citaban ya se agotó. Se cuentan como un solo hallazgo de depuración.',
  'Estudias la composición de la renta bruta y el artículo 89 te envía a los artículos 36 a 57. El 57 ya no existe y otros del rango están derogados. Pierdes tiempo comprobando si te aplican; ninguno de estos casos cambia el impuesto que pagas.',
  'Las derogatorias son de 1998 a 2022. No se encontró un contribuyente actual al que la cita rota le cambie el resultado.',
  'Incluir estos ocho artículos en la próxima ley de depuración normativa.',
  [(ET,'89','exceptuados expresamente en los artículos 36 a 57, y 300 a 305'),(ET,'57','derogado a partir del 1 de enero de 2023'),(ET,'239','deuda pública externa de que trata el artículo 42'),(ET,'42','RECOMPENSAS'),(ET,'551','previsto en los artículos 548 y 549')],
  [(ET,'74-1',ET,'158-1'),(ET,'89',ET,'57'),(ET,'169',ET,'171'),(ET,'191',ET,'207-2'),(ET,'239',ET,'42'),(ET,'437',ET,'485-1'),(ET,'551',ET,'548'),(ET,'562','ley_1819_2016','333')])
p('alimentos-424-10', 'El IVA de los alimentos donados cita el numeral de los taxis', 'bajo',
  'Decreto 1625 de 2016, art. 1.3.1.12.13', 'Estatuto Tributario, art. 424, numeral 10 (hoy numeral 9)',
  'El reglamento excluye de IVA los alimentos donados a bancos de alimentos con base en el numeral 10 del artículo 424. Ese numeral hoy trata de vehículos de transporte público. La regla de los alimentos está en el numeral 9.',
  'Tu empresa dona mercado a un banco de alimentos y anota el soporte legal que indica el decreto. Quien revise la factura encontrará una norma sobre vehículos.',
  'La exclusión sigue vigente en el numeral 9, que además incluye bienes de higiene y aseo. La DIAN lo advierte en una nota.',
  'Cambiar «numeral 10» por «numeral 9».',
  [(DUR,'1.3.1.12.13','De conformidad con el numeral 10 del artículo 424 del Estatuto se encuentra excluida'),(ET,'424','10. Los vehículos, automotores, destinados al transporte público de pasajeros'),(ET,'424','Los alimentos aptos para el consumo humano, así como bienes de higiene y aseo, donados')], [(DUR,'1.3.1.12.13',ET,'424')])
p('carbono-221-par3', 'Las reglas de carbono neutro citan el parágrafo del gas licuado', 'medio',
  'Decreto 1625 de 2016, arts. 1.5.5.1 y 1.5.5.8', 'Ley 1819 de 2016, art. 221, parágrafo 3 (hoy parágrafo 1)',
  'El reglamento de la no causación del impuesto al carbono remite al parágrafo 3 del artículo 221. La Ley 2277 de 2022 lo reescribió: el parágrafo 3 trata del gas licuado y la no causación está en el parágrafo 1, con un tope del 50 % del impuesto.',
  'Compras combustible con certificado de carbono neutro y esperas no pagar el impuesto. El reglamento cita una regla que cambió. La ley actual solo te permite dejar de pagar hasta la mitad.',
  'El tope del 50 % rige con la Ley 2277 de 2022. La DIAN anota que la cita debe leerse como parágrafo 1.',
  'Cambiar «parágrafo 3o» por «parágrafo 1» e incorporar el tope del 50 % en el reglamento.',
  [(DUR,'1.5.5.1','lo establecido en el parágrafo 3o del artículo 221 de la Ley 1819 de 2016'),('ley_1819_2016','221','En el caso del gas licuado de petróleo, el impuesto solo se causa en la venta a usuarios industriales'),('ley_1819_2016','221','no podrá exceder en ningún caso el cincuenta por ciento (50%) del impuesto causado')], [(DUR,'1.5.5.1','ley_1819_2016','221'),(DUR,'1.5.5.8','ley_1819_2016','221')])
if __name__ == '__main__':
    R = [json.loads(l) for l in open(W/'resueltas.jsonl')]
    for q in P:
        q['ids'] = []
        for o, oa, d, a in q.pop('refs'):
            h = [r['id'] for r in R if (r['o'], r['oa'], r['dest'], r['art']) == (o, oa, d, a)]
            if not h: print('SIN REMISIÓN', q['clave'], o, oa, d, a)
            q['ids'] += h
    (W/'rev_et.json').write_text(json.dumps(dict(casos=[], tema=[], problemas=P), ensure_ascii=False, indent=1)); print(len(P))
