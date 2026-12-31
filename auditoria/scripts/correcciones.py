#!/usr/bin/env python3
"""Reasignaciones revisadas a mano: id → destino. Cada fila repite origen y artículo leído; si la extracción cambia, aborta en vez de aplicar mal."""
ET, DUR, RU = 'estatuto_tributario', 'decreto_1625_2016', 'resolucion_dian_0227_2025'
F = [  # id, origen, artículo de origen, artículo leído, destino correcto, artículo correcto, motivo
 (857,ET,'845','24','decreto_0350_1989','24','«Decreto 350 ibídem»'),(858,ET,'845','27','decreto_0350_1989','27','«Decreto 350 ibídem»'),
 (1308,DUR,'1.2.1.5.2.14','87','ley_1437_2011','87','«este Código» es el CPACA'),(1583,DUR,'1.2.1.17.2','30','decreto_2053_1974','30','decreto citado antes'),
 (1637,DUR,'1.2.1.18.17','18','decision_can_0024_1970','18','régimen andino'),(1647,DUR,'1.2.1.18.33','7','decreto_2348_1974','7','decreto citado antes'),
 (1956,DUR,'1.2.1.22.7','12','protocolo_kyoto','12','Protocolo de Kyoto'),(1959,DUR,'1.2.1.22.8','12','protocolo_kyoto','12','Protocolo de Kyoto'),
 (3209,DUR,'1.3.1.3.3','5','ley_0643_2001','5','«mencionada Ley»'),(3662,DUR,'1.4.1.5.1','14','ley_0002_1976','14','«la misma ley»'),
 (3663,DUR,'1.4.1.5.3','34','ley_0002_1976','34','«la Ley que se reglamenta»'),(3668,DUR,'1.4.1.7.2','26','ley_0002_1976','26','«la Ley que se reglamenta»'),
 (3674,DUR,'1.4.1.7.6','26','ley_0002_1976','26','«la Ley que se reglamenta»'),
 (4528,DUR,'1.6.2.2.1','36','decreto_0111_1996','36','Estatuto Orgánico del Presupuesto'),(4531,DUR,'1.6.2.2.2','36','decreto_0111_1996','36','Estatuto Orgánico del Presupuesto'),
 (4532,DUR,'1.6.2.2.3','36','decreto_0111_1996','36','Estatuto Orgánico del Presupuesto'),(4539,DUR,'1.6.2.2.4','36','decreto_0111_1996','36','Estatuto Orgánico del Presupuesto'),
 (4751,DUR,'1.6.6.4.3','6','ley_0715_2001','6','Ley Orgánica 715'),(4752,DUR,'1.6.6.4.3','7','ley_0715_2001','7','Ley Orgánica 715'),
 (4753,DUR,'1.6.6.4.3','43','ley_0715_2001','43','Ley Orgánica 715'),(4754,DUR,'1.6.6.4.3','45','ley_0715_2001','45','Ley Orgánica 715'),
 (5328,RU,'1.3.5.10.6','101','ley_0100_1993','101','norma citada antes'),(5357,RU,'1.3.5.10.7','145',ET,'145','el DUR es otra cita'),(5360,RU,'1.3.5.10.7','145',ET,'145','el DUR es otra cita'),
 (5521,RU,'1.3.5.10.8','437-4',ET,'437-4','el DUR es otra cita'),(5648,RU,'1.3.5.11.2','35','ley_0003_1991','35','Ley 3 de 1991'),
 (5893,RU,'1.3.12.7','373','codigo_sustantivo_trabajo','373','CST'),(5894,RU,'1.3.12.7','374','codigo_sustantivo_trabajo','374','CST'),
 (5902,RU,'1.3.12.8','373','codigo_sustantivo_trabajo','373','CST'),(5903,RU,'1.3.12.8','374','codigo_sustantivo_trabajo','374','CST'),
 (6860,RU,'1.8.3.1.4','1.6.1.21.15',DUR,'1.6.1.21.15','DUR'),(6863,RU,'1.8.3.1.4','1.6.1.21.15',DUR,'1.6.1.21.15','DUR'),
 (6882,RU,'1.8.3.2.5.1','1.6.1.23.5',DUR,'1.6.1.23.5','errata «20216»'),(7207,'ley_0006_1992','118','1.3.1.1.4','decreto_1730_1991','1.3.1.1.4','Decreto 1730 de 1991'),
 (9872,'ley_1819_2016','338','434','ley_0599_2000','434A','artículo 434A')]
F += [(i,RU,'1.3.5.10.6',a,'decision_can_0578_2004',a,'Decisión 578 CAN') for i,a in ((5337,'9'),(5338,'10'),(5340,'12'),(5341,'13'),(5342,'14'),(5343,'15'),(5344,'16'))]
F += [(i,'ley_0049_1990',o,'76','constitucion_politica_1886','76','Constitución de 1886') for i,o in ((6975,'25'),(6993,'29'),(7001,'35'),(7004,'37'),(7038,'61'),(7052,'79'))]
F += [(6425,RU,'1.5.4.4.1','2.2.2.53.6','decreto_1074_2015','2.2.2.53.6','artículo del DUR 1074 modificado por el Decreto 1154'),(4025,DUR,'1.6.1.2.11','5','resolucion_contaduria_0354_2007','5','resolución de la CGN'),(4026,DUR,'1.6.1.2.11','2','resolucion_contaduria_0156_2018','2','resolución de la CGN'),
 (8913,'ley_1607_2012','177','54','ley_1430_2010','54','errata oficial «Ley 1430 de 2012 <sic>»')]
F += [(i,DUR,'1.3.1.18.1',a,'resolucion_minrelaciones_3269_2016',a,'resolución de Cancillería') for i,a in ((3571,'10'),(3572,'11'),(3573,'15'))]+[(4448,DUR,'1.6.1.26.2','31','resolucion_minambiente_0019_2011','31','resolución del Ministerio de Ambiente'),(10769,'ley_2010_2019','158','2','resolucion_cne_0001_2015','2','resolución del Consejo Nacional de Estupefacientes')]
F += [(8925,'ley_1607_2012','190','3','ley_0601_2000','3','errata oficial «Ley 601 de 2001 <sic>»; la ley es de 2000')]
MAPA = {f[0]: f for f in F}
# sub-unidades que pertenecen al artículo siguiente de la lista
SUB = {730: (ET,'640',[]), 731: (ET,'640',['inc:3','num:1','num:2','num:3']), 732: (ET,'640',[])}
# ítems de una lista que el patrón cortó: (id de referencia, texto exacto, artículo, sub-unidades)
EXTRA = [(732,'numerales 1, 2 y 3 del 657','657',['num:1','num:2','num:3']),(732,'658-1','658-1',[]),(732,'658-2','658-2',[]),(732,'numeral 4 del 658-3','658-3',['num:4']),(732,'669','669',[]),
 (732,'inciso 6o del 670','670',['inc:6']),(732,'671','671',[]),(732,'672','672',[]),(732,'673','673',[])]
# estados que una copia anota y el texto oficial de la norma derogatoria no respalda
ESTADO = {('ley_0014_1983','5'): 'La copia de la CRA anota «derogado por el artículo 69 de la Ley 863 de 2003», pero ese artículo, leído en la DIAN y en la Secretaría del Senado, no menciona la Ley 14 de 1983. El artículo 336 de la Ley 1955 de 2019 derogó el artículo 4o, no el 5o.'}
# normas sin texto extraíble (imagen del Diario Oficial o copia escaneada): artículos leídos a la vista por el auditor
VISTA = {'ley_0052_1977':{'5':'Ley publicada en el Diario Oficial del 26-ene-1978; articulado continuo 1 a 14 y siguientes'},'ley_0014_1982':{'1':'Artículo 1º El artículo 8º de la Ley 24 de 1963 quedará así'},
 'ley_0077_1981':{'4':'Artículo 4? Autorizase a la Asamblea Departamental','7':'Artículo 7? Créase una Junta Especial','8':'Artículo 8? La totalidad del producto de la estampilla'},
 'ley_0030_1982':{'2':'Artículo 2º En lugar del impuesto creado en el artículo 4º de la Ley 64 de 1967','5':'Artículo 5º Con el fin de fomentar la pavimentación'},
 'ley_0021_1932':{str(k):'Ley de cinco artículos sobre la Caja de Auxilios de Correos y Telégrafos' for k in range(1,6)},
 'ley_0128_1941':{'10':'ARTICULO 10. Con el objeto de poder atender a los'},'decreto_0584_1975':{'1':'ARTICULO 1o.- Para efectos del artículo 17 del Decreto 2368 de 1974'}}

# Ley 2646 de 2026 (posterior al corte). (norma, artículo, párrafo, artículo citado, destino, motivo)
L46 = 'ley_2646_2026'
CTX = {(L46,'122'): 'estatuto_tributario'}
MAPA_POST = [(L46,'22',7,'60','ley_1676_2013','«de ese estatuto» = Ley 1676 de 2013'),(L46,'22',7,'62','ley_1676_2013','«de ese estatuto» = Ley 1676 de 2013')]+[
 (L46,a,p,n,'decreto_0111_1996','Estatuto Orgánico del Presupuesto') for a,p in (('94',42),('94',43),('96',7),('96',9)) for n in ('76','77')]
MAPA_POST += [(L46,'91',p,n,'estatuto_tributario','El Estatuto se nombra al final de la lista') for p in range(40) for n in ('298','298-1','298-2')]
MAPA_POST += [(L46,'159',p,'477','estatuto_tributario','El Estatuto se nombra después de la lista') for p in range(30)]
MAPA_POST += [(L46,'166',p,n,'estatuto_tributario','El Estatuto se nombra al final del numeral') for p in range(30) for n in ('424','428','465','468-1')]
MAPA_POST += [(L46,'166',p,'222','ley_1819_2016','Lectura del escaneo') for p in range(30)]
MAPA_POST += [(L46,'33',p,'260','codigo_comercio','Artículos 260 y 261 del Código de Comercio') for p in range(40)]
MAPA_POST += [(L46,'37',p,'15','ley_2486_2025','«su artículo 15» = Ley 2486 de 2025') for p in range(20)]
# «de esta ley» dentro del texto que se inserta en otra ley es esa otra ley; estas tres sí hablan de la Ley 2646
MAPA_POST += [(L46,'157',p,'10','ley_0004_1992','El artículo 157 inserta un texto en la Ley 4 de 1992') for p in range(10)]
PROPIAS_46 = {('33','34'),('40','45'),('68','67')}
NUM_POST = {('138','20','ley_0039_1987'): '2', ('138','60','ley_0610_2000'): '6'}   # «2o» y «6o» leídos como 20 y 60; verificado en la imagen de la página 174
MAPA_POST += [(L46,a,p,n,d,'Leído en el contexto y en la imagen') for a,n,d in (('11','18','ley_1675_2013'),('35','21','ley_2010_2019'),('33','261','codigo_comercio'),('44','30',L46),('67','29','decreto_0111_1996'),
  ('147','29','ley_2586_2026'),('149','74','ley_1437_2011')) for p in range(60)]+[(L46,'166',p,'31','ley_1762_2015','Lectura del escaneo') for p in range(30)]
