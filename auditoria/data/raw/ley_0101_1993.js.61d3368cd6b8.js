function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span> </p><p>- Modificado por el Decreto Ley 2371 de 2015, 'por el cual se crean y modifican unas funciones de la Comisi&oacute;n Nacional de Cr&eacute;dito Agropecuario y se modifica el objeto y las competencias del Fondo para el Financiamiento del Sector Agropecuario (Finagro)', publicado en el Diario Oficial No. 49.719 de 7 de diciembre de 2015.</p><p>- Modificada por la Ley <a href='ley_1450_2011.htm#inicio' title='Ley 1450 de 2011 - Por la cual se expide el Plan Nacional de Desarrollo, 2010-2014; Arts. 35, 36, 37, 38, 82, 276 Incs. 6o. y 7o.' >1450</a> de 2011, publicada en el Diario Oficial No. 48.102 de 16 de junio de 2011, 'Por la cual se expide el Plan Nacional de Desarrollo, 2010-2014'</p><p>11. Modificada por la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007, 'Por la cual se dicta el Estatuto de Desarrollo Rural, se reforma el Instituto Colombiano de Desarrollo Rural, Incoder, y se dictan otras disposiciones'. INEXEQUIBLE</p><p>Ley 1152 de 2007 declarada INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-175-09 de 18 de marzo de 2009, Magistrado Ponente Dr. Luis Ernesto Vargas Silva. </p><p>10. Modificada por la Ley <a href='ley_1151_2007.htm#inicio' >1151</a> de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007, 'Por la cual se expide el Plan Nacional de Desarrollo 2006-2010'.</p><p>9. En criterio del editor para la interpretaci&oacute;n del Art&iacute;culo <a href='ley_0101_1993.htm#21' >21</a> de esta Ley debe tenerse en cuenta lo dispuesto por el Art&iacute;culo <a href='ley_0812_2003.htm#30' title='Ley 812 de 2003 - Por la cual se aprueba el Plan Nacional de Desarrollo 2003-2006, hacia un Estado comunitario; Art. 126 (INEXEQUIBLE), 30' >30</a> de la Ley 812 de 2003, 'Por la cual se aprueba el Plan Nacional de Desarrollo 2003-2006, hacia un Estado comunitario', publicada en el Diario Oficial No. 45.231 de 27 de junio de 2003.</p><p>8. Modificada por la Ley <a href='ley_0811_2003.htm#inicio' >811</a> de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003, 'Por medio de la cual se modifica la Ley <a href='ley_0101_1993.htm#1' >101</a> de 1993, se crean las organizaciones de cadenas en el sector agropecuario, pesquero, forestal, acu&iacute;cola, las Sociedades Agrarias de Transformaci&oacute;n, sat, y se dictan otras disposiciones'</p><p>7. Modificada por la Ley <a href='ley_0789_2002.htm#inicio' >789</a> de 2002, publicada en el Diario Oficial No 45.046 de 27 de diciembre de 2002, 'por la cual se dictan normas para apoyar el empleo y ampliar la protecci&oacute;n social y se modifican algunos art&iacute;culos del C&oacute;digo Sustantivo de Trabajo'</p><p>6. Modificada por la Ley 617 del a&ntilde;o de 2000, publicada en el Diario Oficial No. 44.188 de 9 de octubre del a&ntilde;o 2000, 'Por el cual se reforma parcialmente la Ley 136 de 1994, el Decreto 1222 de 1986, se adiciona la Ley Org&aacute;nica de Presupuesto, el Decreto 1421 de 1993, se dictan otras normas tendientes a fortalecer la descentralizaci&oacute;n,y se dictan normas para la racionalizaci&oacute;n del gasto p&uacute;blico nacional.' </p><p>5. Modificada por la Ley 607 de 2000, publicada en el Diario Oficial No. 44.113, de 3 de agosto de 2000, 'Por medio de la cual se modifica la creaci&oacute;n, funcionamiento y operaci&oacute;n de las Unidades Municipales de Asistencia T&eacute;cnica Agropecuaria, UMATA, y se reglamenta la asistencia t&eacute;cnica directa rural en consonancia con el Sistema Nacional de Ciencia y Tecnolog&iacute;a'. </p><p>4. Modificada por la Ley <a href='ley_0488_1998.htm#1' title='Ley 488 de 1998 - Por la cual se expiden normas en materia tributaria y se dictan otras disposiciones fiscales de las Entidades Territoriales, 1' >488</a> de 1998, publicada en el Diario Oficial No. 43.460, del 28 de diciembre de 1998, 'Por la cual se expiden normas en materia Tributaria y se dictan otras disposiciones fiscales de las EntidadesTerritoriales.' </p><p>3. Modificada por la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 de 2 de agosto de 1996. 'Por la cual se crea el Consejo Nacional Agropecuario y Agroindustrial.'</p><p>2. Modificada por el Decreto <a href='decreto_2150_1995.htm#1' >2150</a> de 1995, publicado en el Diario Oficial No. 42.137, del 6 de diciembre de 1995, 'Por el cual se suprimen y reforman regulaciones, procedimientos o tr&aacute;mites innecesarios existentes en la Administraci&oacute;n P&uacute;blica'</p><p>1. Modificada por la Ley <a href='ley_0174_1994.htm#1' title='Ley 174 de 1994 - Por el cual se expiden normas en materia de saneamiento aduanero y se dictan otras disposiciones en materia tributaria, 1' >174</a> de 1994, publicada en el Diario Oficial No. 41.643, de 22 de diciembre de 1994, 'Por la cual se expiden normas en materia de saneamiento aduanero y se dictan otras disposiciones en materia tributaria'. </p> </td></tr></tbody>";
var z=document.getElementById('Table1').rows[0];
if (z==null) {
	var x=document.getElementById('Table1').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table1').style.display = "block";
	}
else {
	document.getElementById('Table1').deleteRow(0);
	document.getElementById('Table1').style.display = "none";
	}
}
function insRow2()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- La referencia a la Comisi&oacute;n Nacional Agropecuaria debe entenderse actualmente hecha al Consejo Nacional Agropecuario y Agroindustrial, en virtud de lo dispuesto por el art&iacute;culo 4 literal f) de la Ley 301 de 1996; reglamentado, entre otras disposiciones, por el art&iacute;culo 2.12.6.2 del Decreto &Uacute;nico 1071 de 2015. </p> </td></tr></tbody>";
var z=document.getElementById('Table2').rows[0];
if (z==null) {
	var x=document.getElementById('Table2').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table2').style.display = "block";
	}
else {
	document.getElementById('Table2').deleteRow(0);
	document.getElementById('Table2').style.display = "none";
	}
}
function insRow3()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto Tributario DIAN <a href='concepto_dian_0043109_2014.htm#inicio' >43109</a> de 2014 </p> </td></tr></tbody>";
var z=document.getElementById('Table3').rows[0];
if (z==null) {
	var x=document.getElementById('Table3').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table3').style.display = "block";
	}
else {
	document.getElementById('Table3').deleteRow(0);
	document.getElementById('Table3').style.display = "none";
	}
}
function insRow4()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 44 de 1990; Art. <a href='ley_0044_1990.htm#8' >8</a> </p> </td></tr></tbody>";
var z=document.getElementById('Table4').rows[0];
if (z==null) {
	var x=document.getElementById('Table4').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table4').style.display = "block";
	}
else {
	document.getElementById('Table4').deleteRow(0);
	document.getElementById('Table4').style.display = "none";
	}
}
function insRow5()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <a href='25000-23-27-000-2002-00665-01(15122).htm#1' title='CE SIV E 25000-23-27-000-2002-00665-01(15122) de 2009 - Para el ajuste anual de los avalúos catastrales de predios agropecuarios se debe aplicar el ..., 1' >15122</a> de 27 de agosto de 2009, C.P. Dr. Hector J. Romero D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table5').rows[0];
if (z==null) {
	var x=document.getElementById('Table5').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table5').style.display = "block";
	}
else {
	document.getElementById('Table5').deleteRow(0);
	document.getElementById('Table5').style.display = "none";
	}
}
function insRow6()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Par&aacute;grafo declarado INEXEQUIBLE por la Corte Constitucional, mediante Sentencia C-489-94 del 3 de noviembre de 1994, Magistrado Ponente, Dr. Jos&eacute; Gregorio Hern&aacute;ndez Galindo. La mencionada Sentencia, surte efectos &uacute;nicamente hacia el futuro, seg&uacute;n las consideraciones consignadas en su parte motiva. </p> </td></tr></tbody>";
var z=document.getElementById('Table6').rows[0];
if (z==null) {
	var x=document.getElementById('Table6').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table6').style.display = "block";
	}
else {
	document.getElementById('Table6').deleteRow(0);
	document.getElementById('Table6').style.display = "none";
	}
}
function insRow7()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>PAR&Aacute;GRAFO. En la expedici&oacute;n de las normas que regulan la actividad crediticia, el Gobierno Nacional y el Banco de la Rep&uacute;blica deber&aacute;n garantizar que, durante 1994 y 1995, las tasas de inter&eacute;s del cr&eacute;dito de fomento agropecuario y de los t&iacute;tulos de FINAGRO no superen las vigentes el 31 de octubre de 1993. Para a&ntilde;os posteriores, deber&aacute;n garantizar un suministro adecuado de cr&eacute;dito al sector, a tasas de inter&eacute;s inferiores a las del cr&eacute;dito comercial ordinario. </p> </td></tr></tbody>";
var z=document.getElementById('Table7').rows[0];
if (z==null) {
	var x=document.getElementById('Table7').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table7').style.display = "block";
	}
else {
	document.getElementById('Table7').deleteRow(0);
	document.getElementById('Table7').style.display = "none";
	}
}
function insRow8()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1753 de 2015, Art. <a href='ley_1753_2015.htm#249' title='Ley 1753 de 2015 - Por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &quot;Todos por un nuevo país&quot;, 249' >249</a> Inc. Final </p><p>Ley 1607 de 2012; Art. <a href='ley_1607_2012.htm#24' title='Ley 1607 de 2012 - Por la cual se expiden normas en materia tributaria y se dictan otras disposiciones, 24' >24</a> Par. Trans. </p><p>Ley 812 de 2003; Art. <a href='ley_0812_2003.htm#30' title='Ley 812 de 2003 - Por la cual se aprueba el Plan Nacional de Desarrollo 2003-2006, hacia un Estado comunitario; Art. 126 (INEXEQUIBLE), 30' >30</a> </p><p>Ley 788 de 2002; Art. <a href='ley_0788_2002.htm#20' title='Ley 788 de 2002 - Por la cual se expiden normas en materia tributaria y penal del orden nacional y territorial; y se dictan otras disposiciones, 20' >20</a> </p> </td></tr></tbody>";
var z=document.getElementById('Table8').rows[0];
if (z==null) {
	var x=document.getElementById('Table8').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table8').style.display = "block";
	}
else {
	document.getElementById('Table8').deleteRow(0);
	document.getElementById('Table8').style.display = "none";
	}
}
function insRow9()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Destaca el editor que el texto cantenido en las leyes de presupuesto de los a&ntilde;os 2014 y 2015 no fue incorporado en la Ley <a href='ley_1769_2015.htm#inicio' >1769</a> de 2015, 'por la cual se decreta el presupuesto de rentas y recursos de capital y Ley de Apropiaciones para la vigencia fiscal del 1o de enero al 31 de diciembre de 2016', publicada en el Diario Oficial No. 49.706 de 24 de noviembre de 2015. Surte efectos fiscales a partir del 1o de enero de 2016.</p> </td></tr></tbody>";
var z=document.getElementById('Table9').rows[0];
if (z==null) {
	var x=document.getElementById('Table9').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table9').style.display = "block";
	}
else {
	document.getElementById('Table9').deleteRow(0);
	document.getElementById('Table9').style.display = "none";
	}
}
function insRow10()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Este art&iacute;culo modificado por la Ley 1151 de 2007 continuar&aacute; vigente, hasta que sea derogado o modificado por norma posterior, seg&uacute;n lo dispuesto por el art&iacute;culo <a href='ley_1753_2015.htm#267' title='Ley 1753 de 2015 - Por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &quot;Todos por un nuevo país&quot;, 267' >267</a> de la Ley 1753 de 2015, 'por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &#8220;Todos por un nuevo pa&iacute;s&#8221;', publicada en el Diario Oficial No. 49.538 de 9 de junio de 2015. </p><p>- En criterio del editor para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto en el art&iacute;culo 104 de la Ley 1737 de 2014, 'por la cual se decreta el Presupuesto de Rentas y Recursos de Capital y Ley de Apropiaciones para la vigencia fiscal del 1o de enero al 31 de diciembre de 2015', publicada en el Diario Oficial No. 49.353 de 2 de diciembre de 2014.</p><p>(Por favor remitirse a la norma original para comprobar la vigencia del texto que se transcribe a continuaci&oacute;n:) </p><p><span class='i_aj'>'ART&Iacute;CULO <a href='ley_1737_2014.htm#104' >104</a>. La inscripci&oacute;n-registro en espera ante Finagro del cr&eacute;dito para financiar un proyecto elegible al Incentivo a la Capitalizaci&oacute;n Rural (ICR), de que trata la Ley <a href='ley_0101_1993.htm#INICIO' >101</a> de 1993, el registro o redescuento de un cr&eacute;dito con tasa subsidiada del programa de qu&eacute; trata la Ley 1133 de 2007, as&iacute; como la suscripci&oacute;n del contrato para acceder al Certificado de Incentivo Forestal (CIF), previsto en la Ley <a href='ley_0139_1994.htm#INICIO' >139</a> de 1994, para todos los efectos presupuestales implicar&aacute; que el recurso quede obligado, y su pago, en la misma o posterior vigencia, quedar&aacute; sujeto a que el beneficiario acredite los requisitos previstos en la normatividad expedida por el Ministerio de Agricultura y Desarrollo Rural o la Comisi&oacute;n Nacional de Cr&eacute;dito Agropecuario, seg&uacute;n corresponda. En caso que el beneficiario no acredite los requisitos para el pago, se reversar&aacute; la obligaci&oacute;n.</span></p><p><span class='i_aj'>Lo aqu&iacute; dispuesto aplicar&aacute; a la inscripci&oacute;n-registros en espera, registros o redescuentos y contratos suscritos, de los mencionados instrumentos, existentes a la fecha.'. </span></p><p>El editor destaca que seg&uacute;n lo dispuesto en el art&iacute;culo 11, literal c) del Decreto 111 de 1996, las disposiciones generales contenidas en el Presupuesto General de la Naci&oacute;n regir&aacute;n &uacute;nicamente para el a&ntilde;o fiscal para el cual se expidan. </p><p>- En criterio del editor para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto en el art&iacute;culo <a href='ley_1687_2013.htm#111' >111</a> de la Ley 1687 de 2013, 'por la cual se decreta el Presupuesto de Rentas y Recursos de Capital y Ley de Apropiaciones para la vigencia fiscal del 1o de enero al 31 de diciembre de 2014', publicada en el Diario Oficial No. 49.001 de 11 de diciembre de 2013.</p><p>(Por favor remitirse a la norma original para comprobar la vigencia del texto que se transcribe a continuaci&oacute;n:) </p><p><span class='i_aj'>'ART&Iacute;CULO <a href='ley_1687_2013.htm#111' >111</a>. La inscripci&oacute;n-registro en espera ante Finagro del cr&eacute;dito para financiar un proyecto elegible al Incentivo a la Capitalizaci&oacute;n Rural (ICR), de que trata la Ley <a href='ley_0101_1993.htm#Inicio' >101</a> de 1993, el registro o redescuento de un cr&eacute;dito con tasa subsidiada del programa de que trata la Ley 1133 de 2007, as&iacute; como la suscripci&oacute;n del contrato para acceder al Certificado de Incentivo Forestal (CIF), previsto en la Ley <a href='ley_0139_1994.htm#Inicio' >139</a> de 1994, para todos los efectos presupuestales implicar&aacute; que el recurso quede obligado, y su pago, en la misma o posterior vigencia, quedar&aacute; sujeto a que el beneficiario acredite los requisitos previstos en la normatividad expedida por el Ministerio de Agricultura y Desarrollo Rural o la Comisi&oacute;n Nacional de Cr&eacute;dito Agropecuario, seg&uacute;n corresponda. En caso que el beneficiario no acredite los requisitos para el pago, se reversar&aacute; la obligaci&oacute;n.</span></p><p><span class='i_aj'>Lo aqu&iacute; dispuesto aplicar&aacute; a la inscripci&oacute;n-registros en espera, registros o redescuentos y contratos suscritos, de los mencionados instrumentos, existentes a la fecha.'. </span></p><p>El editor destaca que seg&uacute;n lo dispuesto en el art&iacute;culo 11, literal c) del Decreto 111 de 1996, las disposiciones generales contenidas en el Presupuesto General de la Naci&oacute;n regir&aacute;n &uacute;nicamente para el a&ntilde;o fiscal para el cual se expidan. </p><p>- Establece el art&iacute;culo 13 de la Ley 1640 de 2013, 'por la cual se efect&uacute;an unas modificaciones al Presupuesto General de la Naci&oacute;n para la vigencia fiscal de 2013', publicada en el Diario Oficial No. 48.848 de 11 de julio de 2013.</p><p>(Por favor remitirse a la norma original para comprobar la vigencia del texto que se transcribe a continuaci&oacute;n:) </p><p><span class='i_aj'>'ART&Iacute;CULO 13. La inscripci&oacute;n - registro en espera ante Finagro del cr&eacute;dito para financiar un proyecto elegible al Incentivo a la Capitalizaci&oacute;n Rural (ICR), de que trata la Ley <a href='ley_0101_1993.htm#Inicio' >101</a> de 1993, el registro o redescuento de un cr&eacute;dito con tasa subsidiada del programa de que trata la Ley 1133 de 2007, as&iacute; como la suscripci&oacute;n del contrato para acceder al Certificado de Incentivo Forestal (CIF), previsto en la Ley <a href='ley_0139_1994.htm#Inicio' >139</a> de 1994, para todos los efectos presupuestales implicar&aacute; que el recurso quede obligado, y su pago, en la misma o posterior vigencia, quedar&aacute; sujeto a que el beneficiario acredite los requisitos previstos en la normatividad expedida por el Ministerio de Agricultura y Desarrollo Rural o la Comisi&oacute;n Nacional de Cr&eacute;dito Agropecuario, seg&uacute;n corresponda. En caso que el beneficiario no acredite los requisitos para el pago, se reversar&aacute; la obligaci&oacute;n.</span></p><p><span class='i_aj'>Lo aqu&iacute; dispuesto aplicar&aacute; a la inscripci&oacute;n-registros en espera, registros o redescuentos y contratos suscritos, de los mencionados instrumentos, existentes a la fecha'. </span></p><p>- Este art&iacute;culo contin&uacute;a vigente seg&uacute;n lo dispuesto por el art&iacute;culo <a href='ley_1450_2011.htm#276' title='Ley 1450 de 2011 - Por la cual se expide el Plan Nacional de Desarrollo, 2010-2014; Arts. 35, 36, 37, 38, 82, 276 Incs. 6o. y 7o., 276' >276</a> de la Ley 1450 de 2011, publicada en el Diario Oficial No. 48.102 de 16 de junio de 2011, 'Por la cual se expide el Plan Nacional de Desarrollo, 2010-2014'.</p><p>- Art&iacute;culo modificado por el art&iacute;culo <a href='ley_1151_2007.htm#22' >22</a> de la Ley 1151 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. </p><p>- Par&aacute;grafos 1 y 2 adicionados por el art&iacute;culo <a href='ley_0811_2003.htm#3' >3</a> - art&iacute;culo <a href='ley_0101_1993.htm#134' >134</a> - de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table10').rows[0];
if (z==null) {
	var x=document.getElementById('Table10').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table10').style.display = "block";
	}
else {
	document.getElementById('Table10').deleteRow(0);
	document.getElementById('Table10').style.display = "none";
	}
}
function insRow11()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993, con los textos adicionado por la Ley 811 de 2003:</span></p><p>ART&Iacute;CULO 24. OTORGAMIENTO Y EFECTIVIDAD DEL INCENTIVO. El incentivo a la capitalizaci&oacute;n rural ser&aacute; asignado u otorgado en cada caso por el Fondo para el Financiamiento del Sector Agropecuario, FINAGRO, a trav&eacute;s de los intermediarios financieros, instituciones fiduciarias o cooperativas. El beneficiario s&oacute;lo podr&aacute; hacer efectivo el incentivo en las condiciones previstas en el documento expedido por FINAGRO, si han sido satisfactorios la evaluaci&oacute;n, verificaci&oacute;n de campo y seguimiento de control del plan de inversi&oacute;n, realizados por FINAGRO. </p><p>PAR&Aacute;GRAFO 1o. &lt;Par&aacute;grafo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#3' >3</a> - art&iacute;culo <a href='ley_0101_1993.htm#134' >134</a> - de la Ley 811 de 2003. El nuevo texto es el siguiente:&gt; Cuando se presenten, en igualdad de condiciones, inscripciones para la elegibilidad de proyectos productivos que aspiren a recibir recursos del Incentivo a la Capitalizaci&oacute;n Rural, tendr&aacute;n prelaci&oacute;n aquellos que sean presentados por asociaciones de productores, organizadas bajo cualquiera de las modalidades reguladas por las normas de la econom&iacute;a solidaria o por alianzas estrat&eacute;gicas conforme a la definici&oacute;n del Ministerio de Agricultura y Desarrollo Rural.</p><p>PAR&Aacute;GRAFO 2o. &lt;Par&aacute;grafo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#3' >3</a> - art&iacute;culo <a href='ley_0101_1993.htm#134' >134</a> - de la Ley 811 de 2003. El nuevo texto es el siguiente:&gt; Por lo menos el cuarenta por ciento (40%) de los recursos apropiados y situados por el Gobierno Nacional para el incentivo a la capitalizaci&oacute;n rural se otorgar&aacute;n y pagar&aacute;n a proyectos inscritos por peque&ntilde;os productores.</p> </td></tr></tbody>";
var z=document.getElementById('Table11').rows[0];
if (z==null) {
	var x=document.getElementById('Table11').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table11').style.display = "block";
	}
else {
	document.getElementById('Table11').deleteRow(0);
	document.getElementById('Table11').style.display = "none";
	}
}
function insRow12()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1731 de 2014; Art. <a href='ley_1731_2014.htm#2' title='Ley 1731 de 2014 - Por medio de la cual se adoptan medidas en materia de financiamiento para la reactivación del sector agropecuario, pesquero, ..., 2' >2</a> </p><p>Ley 510 de 1999; Art. <a href='ley_0510_1999.htm#122' >122</a></p><p>Ley 139 de 1994; Art. <a href='ley_0139_1994.htm#6' >6</a>o.</p> </td></tr></tbody>";
var z=document.getElementById('Table12').rows[0];
if (z==null) {
	var x=document.getElementById('Table12').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table12').style.display = "block";
	}
else {
	document.getElementById('Table12').deleteRow(0);
	document.getElementById('Table12').style.display = "none";
	}
}
function insRow13()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <a href='decreto_0626_1994.htm#1' >626</a> de 1994</p> </td></tr></tbody>";
var z=document.getElementById('Table13').rows[0];
if (z==null) {
	var x=document.getElementById('Table13').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table13').style.display = "block";
	}
else {
	document.getElementById('Table13').deleteRow(0);
	document.getElementById('Table13').style.display = "none";
	}
}
function insRow14()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 788 de 2002; Art. <a href='ley_0788_2002.htm#63' title='Ley 788 de 2002 - Por la cual se expiden normas en materia tributaria y penal del orden nacional y territorial; y se dictan otras disposiciones, 63' >63</a></p><p>Ley <a href='ley_0272_1996.htm#1' >272</a> de 1996</p><p>Ley 223 de 1995; Art. <a href='ley_0223_1995.htm#183' title='Ley 223 de 1995 - Por la cual se expiden normas sobre racionalización tributaria y se dictan otras disposiciones, 183' >183</a></p><p>Ley <a href='ley_0219_1995.htm#1' >219</a> de 1995</p><p>Ley <a href='ley_0138_1994.htm#1' >138</a> de 1994</p><p>Ley <a href='ley_0118_1994.htm#1' >118</a> de 1994</p><p>Ley 9 de 1991; Art. <a href='ley_0009_1991.htm#19' title='Ley 9 de 1991 - Por la cual se dictan normas generales a las que deberá sujetarse el Gobierno Nacional para regular los cambios internacionales y se ..., 19' >19</a></p><p>Ley <a href='ley_0067_1983.htm#1' >67</a> de 1983</p><p>Ley <a href='ley_0051_1966.htm#inicio' >51</a> de 1966</p> </td></tr></tbody>";
var z=document.getElementById('Table14').rows[0];
if (z==null) {
	var x=document.getElementById('Table14').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table14').style.display = "block";
	}
else {
	document.getElementById('Table14').deleteRow(0);
	document.getElementById('Table14').style.display = "none";
	}
}
function insRow15()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <a href='68001-23-31-000-2008-00575-01(20948).htm#inicio' title='CE SIV E 68001-23-31-000-2008-00575-01(20948) de 2017 - El artículo 29 de la Ley 101 de 1993 determinó la creación de contribuciones parafiscales que ...' >20948</a> de 26 de julio de 2017, C.P. Dra. Stella Jeannette Carvajal Basto.</p> </td></tr></tbody>";
var z=document.getElementById('Table15').rows[0];
if (z==null) {
	var x=document.getElementById('Table15').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table15').style.display = "block";
	}
else {
	document.getElementById('Table15').deleteRow(0);
	document.getElementById('Table15').style.display = "none";
	}
}
function insRow16()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <a href='oficio_dian_16386_2018.htm#INICIO' title='Of. 16386 de 2018 DIAN - (Tributario) ¿Los servicios de traslados aéreos, terrestres y marítimos y el alojamiento de personal administrativo ...' >16601</a> de 2018 </p> </td></tr></tbody>";
var z=document.getElementById('Table16').rows[0];
if (z==null) {
	var x=document.getElementById('Table16').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table16').style.display = "block";
	}
else {
	document.getElementById('Table16').deleteRow(0);
	document.getElementById('Table16').style.display = "none";
	}
}
function insRow17()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Inciso 2o. declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia C-651-01 de 20 de junio de 2001, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra.</p> </td></tr></tbody>";
var z=document.getElementById('Table17').rows[0];
if (z==null) {
	var x=document.getElementById('Table17').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table17').style.display = "block";
	}
else {
	document.getElementById('Table17').deleteRow(0);
	document.getElementById('Table17').style.display = "none";
	}
}
function insRow18()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Par&aacute;grafo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia C-085-14 de 12 de febrero de 2014, Magistrado Ponente Dr. Alberto Rojas R&iacute;os.</p> </td></tr></tbody>";
var z=document.getElementById('Table18').rows[0];
if (z==null) {
	var x=document.getElementById('Table18').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table18').style.display = "block";
	}
else {
	document.getElementById('Table18').deleteRow(0);
	document.getElementById('Table18').style.display = "none";
	}
}
function insRow19()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <a href='68001-23-31-000-2008-00575-01(20948).htm#inicio' title='CE SIV E 68001-23-31-000-2008-00575-01(20948) de 2017 - El artículo 29 de la Ley 101 de 1993 determinó la creación de contribuciones parafiscales que ...' >20948</a> de 26 de julio de 2017, C.P. Dra. Stella Jeannette Carvajal Basto.</p> </td></tr></tbody>";
var z=document.getElementById('Table19').rows[0];
if (z==null) {
	var x=document.getElementById('Table19').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table19').style.display = "block";
	}
else {
	document.getElementById('Table19').deleteRow(0);
	document.getElementById('Table19').style.display = "none";
	}
}
function insRow20()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- En criterio del editor para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto por el art&iacute;culo <a href='ley_1753_2015.htm#106' title='Ley 1753 de 2015 - Por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &quot;Todos por un nuevo país&quot;, 106' >106</a> de la Ley 1753 de 2015, 'por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &#8220;Todos por un nuevo pa&iacute;s&#8221;, publicada en el Diario Oficial No. 49.538 de 9 de junio de 2015.</p><p>(Por favor remitirse a la norma original para comprobar la vigencia del texto que se transcribe a continuaci&oacute;n:) </p><p><span class='i_aj'>'ART&Iacute;CULO <a href='ley_1753_2015.htm#106' title='Ley 1753 de 2015 - Por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &quot;Todos por un nuevo país&quot;, 106' >106</a>. ADMINISTRACI&Oacute;N Y RECAUDO DE LAS CONTRIBUCIONES PARAFISCALES AGROPECUARIAS Y PESQUERAS. La administraci&oacute;n de todas las contribuciones parafiscales agropecuarias y pesqueras se realizar&aacute; directamente por las entidades gremiales que re&uacute;nan condiciones de representatividad nacional de una actividad agropecuaria o pesquera determinada y hayan celebrado un contrato especial con el Gobierno nacional, sujeto a los t&eacute;rminos y procedimientos de la ley que haya creado las contribuciones respectivas.</span></p><p><span class='i_aj'>Las colectividades beneficiarias de contribuciones parafiscales agropecuarias y pesqueras tambi&eacute;n podr&aacute;n administrar estos recursos a trav&eacute;s de sociedades fiduciarias, previo contrato especial con el Gobierno nacional. Este procedimiento tambi&eacute;n se aplicar&aacute; en casos de declaratoria de caducidad del respectivo contrato de administraci&oacute;n.</span></p><p><span class='i_aj'>Si la entidad administradora no est&aacute; en condiciones de garantizar el cumplimiento de las reglas y pol&iacute;ticas que debe regir la ejecuci&oacute;n de las contribuciones parafiscales, el Ministerio de Agricultura y Desarrollo Rural, por razones especiales definidas mediante reglamento, podr&aacute; asumir temporalmente, a trav&eacute;s de un encargo fiduciario, la administraci&oacute;n de dichas contribuciones y efectuar el recaudo.</span></p><p><span class='i_aj'>La fiducia ser&aacute; contratada de conformidad con las normas de contrataci&oacute;n estatal.</span></p><p><span class='i_aj'>Mientras se surte el procedimiento de contrataci&oacute;n de la fiducia, el Ministerio de Agricultura y Desarrollo Rural podr&aacute; realizar directamente el encargo fiduciario por t&eacute;rmino no mayor a 6 meses. En todo caso los rendimientos financieros de dicho encargo fiduciario no podr&aacute;n ser inferiores al promedio de mercado.</span></p><p><span class='i_aj'>Lo anterior igualmente proceder&aacute; en caso de incumplimiento de las cl&aacute;usulas del contrato especial de administraci&oacute;n.</span></p><p><span class='i_aj'>PAR&Aacute;GRAFO 1o. Las entidades administradoras de los Fondos provenientes de contribuciones parafiscales agropecuarias y pesqueras podr&aacute;n demandar por v&iacute;a ejecutiva ante la jurisdicci&oacute;n ordinaria el pago de las mismas. Para este efecto, el representante legal de cada entidad expedir&aacute;, de an	cuerdo con la informaci&oacute;n que le suministre el Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico, el certificado en el cual coste el monto de la deuda y su exigibilidad.</span></p><p><span class='i_aj'>PAR&Aacute;GRAFO 2o. El contribuyente o recaudador de la contribuci&oacute;n parafiscal que no la pague o transfiera oportunamente a la entidad administradora, cancelar&aacute; intereses de mora a la tasa se&ntilde;alada para el impuesto de renta y complementarios.</span></p><p><span class='i_aj'>PAR&Aacute;GRAFO 3o. Los miembros de las juntas directivas de los fondos que manejen recursos parafiscales, distintos a aquellos que representen a entidades p&uacute;blicas, deber&aacute;n ser elegidos por medios democr&aacute;ticos que garanticen la participaci&oacute;n de los gravados con la cuota parafiscal respectiva.'.</span></p><p>El editor destaca la temporalidad de cuatro a&ntilde;os de los planes de desarrollo, seg&uacute;n puede deducirse de lo establecido por la Constituci&oacute;n Pol&iacute;tica en sus art&iacute;culos 339, 340, 341 y 342, y por la Ley 152 de 1994 en los art&iacute;culos 13, 14 y 25. </p> </td></tr></tbody>";
var z=document.getElementById('Table20').rows[0];
if (z==null) {
	var x=document.getElementById('Table20').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table20').style.display = "block";
	}
else {
	document.getElementById('Table20').deleteRow(0);
	document.getElementById('Table20').style.display = "none";
	}
}
function insRow21()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto &Uacute;nico 1075 de 2015; T&iacute;tulo <a href='decreto_1075_2015.htm#T&Iacute;TULO 2.10.6' >2.10.6</a> </p> </td></tr></tbody>";
var z=document.getElementById('Table21').rows[0];
if (z==null) {
	var x=document.getElementById('Table21').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table21').style.display = "block";
	}
else {
	document.getElementById('Table21').deleteRow(0);
	document.getElementById('Table21').style.display = "none";
	}
}
function insRow22()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <a href='oficio_dian_57557_2014.htm#1' title='Of. 57557 de 2014 DIAN - (Tributario) Devolución del mayor valor pagado o del doble pago de la cuota parafiscal y la aplicación de las normas del ..., 1' >57557</a> de 2014 </p><p>Oficio Tributario DIAN <a href='oficio_dian_47514_2014.htm#inicio' title='Of. 47514 de 2014 DIAN - (Tributario) Cuota de Fomento Porcícola - Fondo Nacional de Porcicultura - Asociación Colombiana de Porcicultores - ACP- ...' >47514</a> de 2014 </p><p>Oficio Tributario DIAN <a href='oficio_dian_64790_2011.htm#1' title='Of. 64790 de 2011 DIAN - (Tributario) ¿Es procedente aplicar las reglas de imputación previstas en el artículo 804 del Estatuto Tributario a los ..., 1' >64790</a> de 2011 </p> </td></tr></tbody>";
var z=document.getElementById('Table22').rows[0];
if (z==null) {
	var x=document.getElementById('Table22').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table22').style.display = "block";
	}
else {
	document.getElementById('Table22').deleteRow(0);
	document.getElementById('Table22').style.display = "none";
	}
}
function insRow23()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- En criterio del editor para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto por el art&iacute;culo <a href='ley_1753_2015.htm#106' title='Ley 1753 de 2015 - Por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &quot;Todos por un nuevo país&quot;, 106' >106</a> de la Ley 1753 de 2015, 'por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &#8220;Todos por un nuevo pa&iacute;s&#8221;, publicada en el Diario Oficial No. 49.538 de 9 de junio de 2015.</p><p>(Por favor remitirse a la norma original para comprobar la vigencia del texto que se transcribe a continuaci&oacute;n:) </p><p><span class='i_aj'>'ART&Iacute;CULO <a href='ley_1753_2015.htm#106' title='Ley 1753 de 2015 - Por la cual se expide el Plan Nacional de Desarrollo 2014-2018 &quot;Todos por un nuevo país&quot;, 106' >106</a>. ADMINISTRACI&Oacute;N Y RECAUDO DE LAS CONTRIBUCIONES PARAFISCALES AGROPECUARIAS Y PESQUERAS. La administraci&oacute;n de todas las contribuciones parafiscales agropecuarias y pesqueras se realizar&aacute; directamente por las entidades gremiales que re&uacute;nan condiciones de representatividad nacional de una actividad agropecuaria o pesquera determinada y hayan celebrado un contrato especial con el Gobierno nacional, sujeto a los t&eacute;rminos y procedimientos de la ley que haya creado las contribuciones respectivas.</span></p><p><span class='i_aj'>Las colectividades beneficiarias de contribuciones parafiscales agropecuarias y pesqueras tambi&eacute;n podr&aacute;n administrar estos recursos a trav&eacute;s de sociedades fiduciarias, previo contrato especial con el Gobierno nacional. Este procedimiento tambi&eacute;n se aplicar&aacute; en casos de declaratoria de caducidad del respectivo contrato de administraci&oacute;n.</span></p><p><span class='i_aj'>Si la entidad administradora no est&aacute; en condiciones de garantizar el cumplimiento de las reglas y pol&iacute;ticas que debe regir la ejecuci&oacute;n de las contribuciones parafiscales, el Ministerio de Agricultura y Desarrollo Rural, por razones especiales definidas mediante reglamento, podr&aacute; asumir temporalmente, a trav&eacute;s de un encargo fiduciario, la administraci&oacute;n de dichas contribuciones y efectuar el recaudo.</span></p><p><span class='i_aj'>La fiducia ser&aacute; contratada de conformidad con las normas de contrataci&oacute;n estatal.</span></p><p><span class='i_aj'>Mientras se surte el procedimiento de contrataci&oacute;n de la fiducia, el Ministerio de Agricultura y Desarrollo Rural podr&aacute; realizar directamente el encargo fiduciario por t&eacute;rmino no mayor a 6 meses. En todo caso los rendimientos financieros de dicho encargo fiduciario no podr&aacute;n ser inferiores al promedio de mercado.</span></p><p><span class='i_aj'>Lo anterior igualmente proceder&aacute; en caso de incumplimiento de las cl&aacute;usulas del contrato especial de administraci&oacute;n.</span></p><p><span class='i_aj'>PAR&Aacute;GRAFO 1o. Las entidades administradoras de los Fondos provenientes de contribuciones parafiscales agropecuarias y pesqueras podr&aacute;n demandar por v&iacute;a ejecutiva ante la jurisdicci&oacute;n ordinaria el pago de las mismas. Para este efecto, el representante legal de cada entidad expedir&aacute;, de acuerdo con la informaci&oacute;n que le suministre el Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico, el certificado en el cual conste el monto de la deuda y su exigibilidad.</span></p><p><span class='i_aj'>PAR&Aacute;GRAFO 2o. El contribuyente o recaudador de la contribuci&oacute;n parafiscal que no la pague o transfiera oportunamente a la entidad administradora, cancelar&aacute; intereses de mora a la tasa se&ntilde;alada para el impuesto de renta y complementarios.</span></p><p><span class='i_aj'>PAR&Aacute;GRAFO 3o. Los miembros de las juntas directivas de los fondos que manejen recursos parafiscales, distintos a aquellos que representen a entidades p&uacute;blicas, deber&aacute;n ser elegidos por medios democr&aacute;ticos que garanticen la participaci&oacute;n de los gravados con la cuota parafiscal respectiva.'.</span></p><p>El editor destaca la temporalidad de cuatro a&ntilde;os de los planes de desarrollo, seg&uacute;n puede deducirse de lo establecido por la Constituci&oacute;n Pol&iacute;tica en sus art&iacute;culos 339, 340, 341 y 342, y por la Ley 152 de 1994 en los art&iacute;culos 13, 14 y 25. </p> </td></tr></tbody>";
var z=document.getElementById('Table23').rows[0];
if (z==null) {
	var x=document.getElementById('Table23').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table23').style.display = "block";
	}
else {
	document.getElementById('Table23').deleteRow(0);
	document.getElementById('Table23').style.display = "none";
	}
}
function insRow24()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Inciso 1o. declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia C-651-01 de 20 de junio de 2001, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra.</p> </td></tr></tbody>";
var z=document.getElementById('Table24').rows[0];
if (z==null) {
	var x=document.getElementById('Table24').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table24').style.display = "block";
	}
else {
	document.getElementById('Table24').deleteRow(0);
	document.getElementById('Table24').style.display = "none";
	}
}
function insRow25()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Par&aacute;grafo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia C-1067-02 de 3 de diciembre de 2002, Magistrado Ponente Dr. Jaime C&oacute;rdoba Trivi&ntilde;o, 'por las razones expuestas y s&oacute;lo por los cargos estudiados en esta Sentencia'.</p> </td></tr></tbody>";
var z=document.getElementById('Table25').rows[0];
if (z==null) {
	var x=document.getElementById('Table25').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table25').style.display = "block";
	}
else {
	document.getElementById('Table25').deleteRow(0);
	document.getElementById('Table25').style.display = "none";
	}
}
function insRow26()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <a href='decreto_2424_2011.htm#1' >2424</a> de 2011 </p><p>Decreto <a href='decreto_2354_1996.htm#1' >2354</a> de 1996 </p> </td></tr></tbody>";
var z=document.getElementById('Table26').rows[0];
if (z==null) {
	var x=document.getElementById('Table26').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table26').style.display = "block";
	}
else {
	document.getElementById('Table26').deleteRow(0);
	document.getElementById('Table26').style.display = "none";
	}
}
function insRow27()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <a href='oficio_dian_97366_2006.htm#1' title='Of. 97366 de 2006 DIAN - (Tributario) ¿La calidad de &quot;bien exento&quot; de que trata el E.T. en el artículo 479, hace referencia á los demás ingresos que ..., 1' >97366</a> de 2006</p><p>Concepto Tributario DIAN <a href='concepto_dian_0090997_2004.htm#1' >90997</a> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table27').rows[0];
if (z==null) {
	var x=document.getElementById('Table27').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table27').style.display = "block";
	}
else {
	document.getElementById('Table27').deleteRow(0);
	document.getElementById('Table27').style.display = "none";
	}
}
function insRow28()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Numeral declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia C-1067-02 de 3 de diciembre de 2002, Magistrado Ponente Dr. Jaime C&oacute;rdoba Trivi&ntilde;o, 'por las razones expuestas y s&oacute;lo por los cargos estudiados en esta Sentencia'.</p> </td></tr></tbody>";
var z=document.getElementById('Table28').rows[0];
if (z==null) {
	var x=document.getElementById('Table28').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table28').style.display = "block";
	}
else {
	document.getElementById('Table28').deleteRow(0);
	document.getElementById('Table28').style.display = "none";
	}
}
function insRow29()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Par&aacute;grafo 2o. declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia C-1067-02 de 3 de diciembre de 2002, Magistrado Ponente Dr. Jaime C&oacute;rdoba Trivi&ntilde;o, 'por las razones expuestas y s&oacute;lo por los cargos estudiados en esta Sentencia'.</p> </td></tr></tbody>";
var z=document.getElementById('Table29').rows[0];
if (z==null) {
	var x=document.getElementById('Table29').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table29').style.display = "block";
	}
else {
	document.getElementById('Table29').deleteRow(0);
	document.getElementById('Table29').style.display = "none";
	}
}
function insRow30()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto Tributario DIAN <a href='concepto_dian_0090997_2004.htm#1' >90997</a> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table30').rows[0];
if (z==null) {
	var x=document.getElementById('Table30').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table30').style.display = "block";
	}
else {
	document.getElementById('Table30').deleteRow(0);
	document.getElementById('Table30').style.display = "none";
	}
}
function insRow31()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia C-1067-02 de 3 de diciembre de 2002, Magistrado Ponente Dr. Jaime C&oacute;rdoba Trivi&ntilde;o, la Corte Constitucional declar&oacute; estese a lo resuelto en la Sentencia C-489-94 .</p><p>- Aparte subrayado declarado EXEQUIBLE por la Corte Constitucional, mediante Sentencia C-489-94 del 3 de noviembre de 1994, Magistrado Ponente Dr. Jos&eacute; Gregorio Hern&aacute;ndez Galindo. </p> </td></tr></tbody>";
var z=document.getElementById('Table31').rows[0];
if (z==null) {
	var x=document.getElementById('Table31').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table31').style.display = "block";
	}
else {
	document.getElementById('Table31').deleteRow(0);
	document.getElementById('Table31').style.display = "none";
	}
}
function insRow32()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Proceso Sentencia C-1067-02 de 3 de diciembre de 2002, Magistrado Ponente Dr. Jaime C&oacute;rdoba Trivi&ntilde;o, 'por las razones expuestas y s&oacute;lo por los cargos estudiados en esta Sentencia'.</p> </td></tr></tbody>";
var z=document.getElementById('Table32').rows[0];
if (z==null) {
	var x=document.getElementById('Table32').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table32').style.display = "block";
	}
else {
	document.getElementById('Table32').deleteRow(0);
	document.getElementById('Table32').style.display = "none";
	}
}
function insRow33()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 178 de la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. INEXEQUIBLE.</p><p>- Mediante el Decreto 1675 de 1997, publicado en el Diario Oficial No. 43.072, de 27 de junio de 1997, 'Por el cual se suprime el instituto de Mercadeo Agropecuario 'Idema ' y se ordena su liquidaci&oacute;n.' </p> </td></tr></tbody>";
var z=document.getElementById('Table33').rows[0];
if (z==null) {
	var x=document.getElementById('Table33').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table33').style.display = "block";
	}
else {
	document.getElementById('Table33').deleteRow(0);
	document.getElementById('Table33').style.display = "none";
	}
}
function insRow34()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Ley 1152 de 2007 declarada INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-175-09 de 18 de marzo de 2009, Magistrado Ponente Dr. Luis Ernesto Vargas Silva. </p> </td></tr></tbody>";
var z=document.getElementById('Table34').rows[0];
if (z==null) {
	var x=document.getElementById('Table34').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table34').style.display = "block";
	}
else {
	document.getElementById('Table34').deleteRow(0);
	document.getElementById('Table34').style.display = "none";
	}
}
function insRow35()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 178 de la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. INEXEQUIBLE.</p><p>- Mediante el Decreto 1675 de 1997, publicado en el Diario Oficial No. 43.072, de 27 de junio de 1997, 'Por el cual se suprime el instituto de Mercadeo Agropecuario 'Idema ' y se ordena su liquidaci&oacute;n.'</p> </td></tr></tbody>";
var z=document.getElementById('Table35').rows[0];
if (z==null) {
	var x=document.getElementById('Table35').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table35').style.display = "block";
	}
else {
	document.getElementById('Table35').deleteRow(0);
	document.getElementById('Table35').style.display = "none";
	}
}
function insRow36()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Ley 1152 de 2007 declarada INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-175-09 de 18 de marzo de 2009, Magistrado Ponente Dr. Luis Ernesto Vargas Silva. </p> </td></tr></tbody>";
var z=document.getElementById('Table36').rows[0];
if (z==null) {
	var x=document.getElementById('Table36').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table36').style.display = "block";
	}
else {
	document.getElementById('Table36').deleteRow(0);
	document.getElementById('Table36').style.display = "none";
	}
}
function insRow37()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 811 de 2003; Art. <a href='ley_0811_2003.htm#3' >3</a> </p><p>Ley 101 de 1993; Art. <a href='ley_0101_1993.htm#132' >132</a> </p> </td></tr></tbody>";
var z=document.getElementById('Table37').rows[0];
if (z==null) {
	var x=document.getElementById('Table37').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table37').style.display = "block";
	}
else {
	document.getElementById('Table37').deleteRow(0);
	document.getElementById('Table37').style.display = "none";
	}
}
function insRow38()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 178 de la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. INEXEQUIBLE.</p> </td></tr></tbody>";
var z=document.getElementById('Table38').rows[0];
if (z==null) {
	var x=document.getElementById('Table38').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table38').style.display = "block";
	}
else {
	document.getElementById('Table38').deleteRow(0);
	document.getElementById('Table38').style.display = "none";
	}
}
function insRow39()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Ley 1152 de 2007 declarada INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-175-09 de 18 de marzo de 2009, Magistrado Ponente Dr. Luis Ernesto Vargas Silva. </p> </td></tr></tbody>";
var z=document.getElementById('Table39').rows[0];
if (z==null) {
	var x=document.getElementById('Table39').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table39').style.display = "block";
	}
else {
	document.getElementById('Table39').deleteRow(0);
	document.getElementById('Table39').style.display = "none";
	}
}
function insRow40()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 178 de la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. INEXEQUIBLE.</p><p>- Mediante el Decreto 1675 de 1997, publicado en el Diario Oficial No. 43.072, de 27 de junio de 1997, 'Por el cual se suprime el instituto de Mercadeo Agropecuario 'Idema ' y se ordena su liquidaci&oacute;n.' </p> </td></tr></tbody>";
var z=document.getElementById('Table40').rows[0];
if (z==null) {
	var x=document.getElementById('Table40').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table40').style.display = "block";
	}
else {
	document.getElementById('Table40').deleteRow(0);
	document.getElementById('Table40').style.display = "none";
	}
}
function insRow41()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Ley 1152 de 2007 declarada INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-175-09 de 18 de marzo de 2009, Magistrado Ponente Dr. Luis Ernesto Vargas Silva. </p> </td></tr></tbody>";
var z=document.getElementById('Table41').rows[0];
if (z==null) {
	var x=document.getElementById('Table41').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table41').style.display = "block";
	}
else {
	document.getElementById('Table41').deleteRow(0);
	document.getElementById('Table41').style.display = "none";
	}
}
function insRow42()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 178 de la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. INEXEQUIBLE.</p> </td></tr></tbody>";
var z=document.getElementById('Table42').rows[0];
if (z==null) {
	var x=document.getElementById('Table42').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table42').style.display = "block";
	}
else {
	document.getElementById('Table42').deleteRow(0);
	document.getElementById('Table42').style.display = "none";
	}
}
function insRow43()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 22 del Decreto 2478 de 1999, publicado en el Diario Oficial No 43.819, del 17 de diciembre de 1999, 'Por el cual se modifica la estructura del Ministerio de Agricultura y Desarrollo Rural y se dictan otras disposiciones'.</p> </td></tr></tbody>";
var z=document.getElementById('Table43').rows[0];
if (z==null) {
	var x=document.getElementById('Table43').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table43').style.display = "block";
	}
else {
	document.getElementById('Table43').deleteRow(0);
	document.getElementById('Table43').style.display = "none";
	}
}
function insRow44()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 178 de la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. INEXEQUIBLE.</p> </td></tr></tbody>";
var z=document.getElementById('Table44').rows[0];
if (z==null) {
	var x=document.getElementById('Table44').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table44').style.display = "block";
	}
else {
	document.getElementById('Table44').deleteRow(0);
	document.getElementById('Table44').style.display = "none";
	}
}
function insRow45()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Ley 1152 de 2007 declarada INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-175-09 de 18 de marzo de 2009, Magistrado Ponente Dr. Luis Ernesto Vargas Silva. </p> </td></tr></tbody>";
var z=document.getElementById('Table45').rows[0];
if (z==null) {
	var x=document.getElementById('Table45').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table45').style.display = "block";
	}
else {
	document.getElementById('Table45').deleteRow(0);
	document.getElementById('Table45').style.display = "none";
	}
}
function insRow46()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <a href='decreto_1555_2017.htm#inicio' title='Decreto 1555 de 2017 - Por el cual se sustituye el artículo 1.2.4.6.10. del Decreto número 1625 de 2016 Único Reglamentario en materia tributaria ...' >1555</a> de 2017 </p><p>Decreto &Uacute;nico 1625 de 2016; Art. <a href='decreto_1625_2016.htm#1.2.4.6.10' title='Decreto 1625 de 2016 - Por medio del cual se expide el Decreto Único Reglamentario en materia tributaria, 1.2.4.6.10' >1.2.4.6.10</a> </p><p>Decreto <a href='decreto_0574_2002.htm#inicio' title='Decreto 574 de 2002 - C - Por el cual se reglamenta el artículo 56 de la Ley 101 de 1993' >574</a> de 2002 </p> </td></tr></tbody>";
var z=document.getElementById('Table46').rows[0];
if (z==null) {
	var x=document.getElementById('Table46').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table46').style.display = "block";
	}
else {
	document.getElementById('Table46').deleteRow(0);
	document.getElementById('Table46').style.display = "none";
	}
}
function insRow47()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <a href='oficio_dian_77313_2013.htm#INICIO' title='Of. 77313 de 2013 DIAN - (Tributario) ¿Cuál es la manera cómo una empresa comercializadora y exportadora de café, debe practicar la autorretención ...' >77313</a> de 2013 </p><p>Oficio Tributario DIAN <a href='oficio_dian_661761_2013.htm#INICIO' title='Of. 66176 de 2013 DIAN - (Tributario) Solicita modificación del Oficio 51519 del 29 de julio de 2005, en el sentido de considerar que la harina de ...' >661761</a> de 2013</p><p>Oficio Tributario DIAN <a href='oficio_dian_64454_2013.htm#INICIO' title='Of. 64454 de 2013 DIAN - (Tributario) ¿Los conceptos emitidos por CORPOICA son elemento de juicio&quot; para la concreción de los términos &quot;bienes o ...' >64454</a> de 2013</p><p>Oficio Tributario DIAN <a href='oficio_dian_51519_2005.htm#INICIO' title='Of. 51519 de 2005 DIAN - (Tributario) ¿Cuál es el alcance del Decreto 574 de 2002 para productos como la harina de maíz y de trigo, en especial para ...' >51519</a> de 2005 </p><p>Oficio Tributario DIAN <a href='oficio_dian_26790_2009.htm#1' title='Of. 26790 de 2009 DIAN - (Tributario) ¿Quién debe efectuar la retención en la fuente y la retención del IVA al comisionista de bolsa por concepto de ..., 1' >26790</a> de 2009 </p><p>Concepto Tributario DIAN <a href='concepto_dian_0025042_2002.htm#1' >25042</a> de 2002 </p> </td></tr></tbody>";
var z=document.getElementById('Table47').rows[0];
if (z==null) {
	var x=document.getElementById('Table47').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table47').style.display = "block";
	}
else {
	document.getElementById('Table47').deleteRow(0);
	document.getElementById('Table47').style.display = "none";
	}
}
function insRow48()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo <a href='ley_0617_2000.htm#96' >96</a> de la Ley 617 de 2000, publicada en el Diario Oficial No. 44.188 de 9 de octubre de 2000. </p><p>- Art&iacute;culo derogado por el art&iacute;culo 21 de la Ley 607 de 2000, publicada en el Diario Oficial No.44.113 de 3 de agosto de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table48').rows[0];
if (z==null) {
	var x=document.getElementById('Table48').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table48').style.display = "block";
	}
else {
	document.getElementById('Table48').deleteRow(0);
	document.getElementById('Table48').style.display = "none";
	}
}
function insRow49()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 57. OBLIGACI&Oacute;N DE CREAR LAS UMATAS Y SU FUNCION. Los municipios y los distritos especiales tendr&aacute;n la obligaci&oacute;n de crear la Unidad Municipal de Asistencia T&eacute;cnica Agropecuaria UMATA, cuya funci&oacute;n &uacute;nica ser&aacute; la de prestar la asistencia t&eacute;cnica agropecuaria directa a peque&ntilde;os productores. Los municipios podr&aacute;n asociarse para el cumplimiento de la anterior obligaci&oacute;n. </p> </td></tr></tbody>";
var z=document.getElementById('Table49').rows[0];
if (z==null) {
	var x=document.getElementById('Table49').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table49').style.display = "block";
	}
else {
	document.getElementById('Table49').deleteRow(0);
	document.getElementById('Table49').style.display = "none";
	}
}
function insRow50()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 21 de la Ley 607 de 2000, publicada en el Diario Oficial No.44.113 de 3 de agosto de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table50').rows[0];
if (z==null) {
	var x=document.getElementById('Table50').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table50').style.display = "block";
	}
else {
	document.getElementById('Table50').deleteRow(0);
	document.getElementById('Table50').style.display = "none";
	}
}
function insRow51()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 58. Los recursos de la participaci&oacute;n de los municipios en los ingresos corrientes de la Naci&oacute;n, a que hace referencia la Ley 60 de 1992, art&iacute;culo 21 Numeral 6o., se destinar&aacute;n en forma prioritaria a financiar, como m&iacute;nimo, los costos de los servicios personales de los profesionales, y t&eacute;cnicos intermedios que conformen la Unidad Municipal de Asistencia T&eacute;cnica Agropecuaria, sea &eacute;sta por contrato o por planta. </p> </td></tr></tbody>";
var z=document.getElementById('Table51').rows[0];
if (z==null) {
	var x=document.getElementById('Table51').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table51').style.display = "block";
	}
else {
	document.getElementById('Table51').deleteRow(0);
	document.getElementById('Table51').style.display = "none";
	}
}
function insRow52()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 21 de la Ley 607 de 2000, publicada en el Diario Oficial No.44.113 de 3 de agosto de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table52').rows[0];
if (z==null) {
	var x=document.getElementById('Table52').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table52').style.display = "block";
	}
else {
	document.getElementById('Table52').deleteRow(0);
	document.getElementById('Table52').style.display = "none";
	}
}
function insRow53()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 59. El Ministerio de Agricultura informar&aacute; al Ministerio de Hacienda y a las entidades cofinanciadoras cu&aacute;les municipios no est&aacute;n cumpliendo con la creaci&oacute;n de la UMATA, su financiamiento y las funciones que les compete desempe&ntilde;ar de acuerdo con las normas vigentes, para los efectos a que haya lugar. </p> </td></tr></tbody>";
var z=document.getElementById('Table53').rows[0];
if (z==null) {
	var x=document.getElementById('Table53').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table53').style.display = "block";
	}
else {
	document.getElementById('Table53').deleteRow(0);
	document.getElementById('Table53').style.display = "none";
	}
}
function insRow54()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 21 de la Ley 607 de 2000, publicada en el Diario Oficial No.44.113 de 3 de agosto de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table54').rows[0];
if (z==null) {
	var x=document.getElementById('Table54').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table54').style.display = "block";
	}
else {
	document.getElementById('Table54').deleteRow(0);
	document.getElementById('Table54').style.display = "none";
	}
}
function insRow55()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 60. Cuando se compruebe ante el Ministerio de Agricultura que un municipio o distrito no cumple con los reglamentos establecidos para la ejecuci&oacute;n de las funciones que se le han transferido en materia de asistencia t&eacute;cnica, el Gobierno Departamental al cual pertenezca, previa autorizaci&oacute;n del Ministerio, podr&aacute; convocar a los campesinos beneficiarios para que se organicen y contraten el servicio con gremios o entidades debidamente acreditadas, de acuerdo con la reglamentaci&oacute;n que para el efecto expida el Ministerio de Agricultura. </p> </td></tr></tbody>";
var z=document.getElementById('Table55').rows[0];
if (z==null) {
	var x=document.getElementById('Table55').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table55').style.display = "block";
	}
else {
	document.getElementById('Table55').deleteRow(0);
	document.getElementById('Table55').style.display = "none";
	}
}
function insRow56()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 21 de la Ley 607 de 2000, publicada en el Diario Oficial No.44.113 de 3 de agosto de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table56').rows[0];
if (z==null) {
	var x=document.getElementById('Table56').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table56').style.display = "block";
	}
else {
	document.getElementById('Table56').deleteRow(0);
	document.getElementById('Table56').style.display = "none";
	}
}
function insRow57()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 62. Los Consejos Municipales de Desarrollo Rural crear&aacute;n una Comisi&oacute;n Municipal de Tecnolog&iacute;a y Asistencia T&eacute;cnica Agropecuaria, para orientar y vigilar el funcionamiento de la UMATA. En esta comisi&oacute;n deber&aacute;n tener representaci&oacute;n mayoritaria los usuarios campesinos. Los gremios de profesionales del agro que tengan presencia en el municipio respectivo deber&aacute;n estar incluidos. </p> </td></tr></tbody>";
var z=document.getElementById('Table57').rows[0];
if (z==null) {
	var x=document.getElementById('Table57').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table57').style.display = "block";
	}
else {
	document.getElementById('Table57').deleteRow(0);
	document.getElementById('Table57').style.display = "none";
	}
}
function insRow58()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Ley 607 de 2000 derogada por el art&iacute;culo 47 de la Ley 1876 de 2017, 'por medio de la cual se crea el Sistema Nacional de Innovaci&oacute;n Agropecuaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.461 de 29 de diciembre de 2017.</p><p>- Art&iacute;culo modificado por el art&iacute;culo 20 de la Ley 607 de 2000, publicada en el Diario Oficial No.44.113 de 3 de agosto de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table58').rows[0];
if (z==null) {
	var x=document.getElementById('Table58').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table58').style.display = "block";
	}
else {
	document.getElementById('Table58').deleteRow(0);
	document.getElementById('Table58').style.display = "none";
	}
}
function insRow59()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 607 de 2000:</span> </p><p>ART&Iacute;CULO 63. Son funciones de la Comisi&oacute;n Municipal de Tecnolog&iacute;a y Asistencia T&eacute;cnica Directa Rural las siguientes: </p><p>1. Determinar las zonas, veredas y sistemas agr&iacute;colas, pecuarios y acu&iacute;colas a atender en forma prioritaria por parte de las Entidades Prestadoras de los Servicios de Asistencia T&eacute;cnica Directa Rural y velar por la efectiva prestaci&oacute;n del servicio de asistencia t&eacute;cnica a los peque&ntilde;os y medianos productores del agro. </p><p>2. Informar al Consejo Municipal de Desarrollo Rural sobre el desarrollo de sus actividades y atender a los planteamientos que all&iacute; se acuerden y que sean de su competencia. </p><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 63. Son funciones de la Comisi&oacute;n Municipal de Tecnolog&iacute;a y Asistencia T&eacute;cnica Agropecuaria, las siguientes: </p><p>1o. Determinar las zonas, veredas y especies agr&iacute;colas y pecuarias y acu&iacute;colas a atender en forma prioritaria por parte de la Unidad Municipal de Asistencia T&eacute;cnica Agropecuaria, UMATA, y velar por la efectiva prestaci&oacute;n del servicio de asistencia t&eacute;cnica gratuita a los peque&ntilde;os productores rurales. </p><p>2o. Orientar la distribuci&oacute;n de recursos municipales previamente asignados para los proyectos de tecnolog&iacute;a y/o asistencia t&eacute;cnica agropecuaria a ser ejecutados en el municipio. </p><p>3o. Informar al Consejo Municipal de Desarrollo Rural sobre el desarrollo de sus actividades y atender los planteamientos que all&iacute; se acuerden y que sean de su competencia. </p><p>4o. Las dem&aacute;s funciones que los municipios y sus respectivos Consejos Municipales de Desarrollo Rural consideren pertinentes. </p> </td></tr></tbody>";
var z=document.getElementById('Table59').rows[0];
if (z==null) {
	var x=document.getElementById('Table59').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table59').style.display = "block";
	}
else {
	document.getElementById('Table59').deleteRow(0);
	document.getElementById('Table59').style.display = "none";
	}
}
function insRow60()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n MINAGRICULTURA - MINPROTECCI&Oacute;N SOCIAL <a href='resolucion_minproteccion_3421_2011.htm#1' title='Resoluci&oacute;n 3421 de 2011 MA - (Conjunto - MPS) Por la cual se establece el reglamento técnico sobre las condiciones especiales para la ..., 1' >3421</a> de 2011 </p> </td></tr></tbody>";
var z=document.getElementById('Table60').rows[0];
if (z==null) {
	var x=document.getElementById('Table60').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table60').style.display = "block";
	}
else {
	document.getElementById('Table60').deleteRow(0);
	document.getElementById('Table60').style.display = "none";
	}
}
function insRow61()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo <a href='decreto_2150_1995.htm#112' >112</a> del decreto 2150 de 1995, publicado en el Diario Oficial No. 42.137, del 6 de diciembre de 1995.</p> </td></tr></tbody>";
var z=document.getElementById('Table61').rows[0];
if (z==null) {
	var x=document.getElementById('Table61').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table61').style.display = "block";
	}
else {
	document.getElementById('Table61').deleteRow(0);
	document.getElementById('Table61').style.display = "none";
	}
}
function insRow62()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo 112 del Decreto 2150 de 1995 declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia C-370-96 del 14 de agosto de 1996, '&uacute;nicamente en cuanto no requer&iacute;a la firma de los dem&aacute;s ministros y directores de departamentos administrativos'. </p> </td></tr></tbody>";
var z=document.getElementById('Table62').rows[0];
if (z==null) {
	var x=document.getElementById('Table62').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table62').style.display = "block";
	}
else {
	document.getElementById('Table62').deleteRow(0);
	document.getElementById('Table62').style.display = "none";
	}
}
function insRow63()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original del Decreto 1169 de 1980:</span></p><p>ART&Iacute;CULO 65. El Ministerio de Agricultura, por intermedio del Instituto Colombiano Agropecuario ICA, deber&aacute; desarrollar pol&iacute;ticas y planes tendientes a la protecci&oacute;n de la sanidad, la producci&oacute;n y la productividad agropecuarias del pa&iacute;s. Por lo tanto, ser&aacute; el responsable de ejercer acciones de sanidad agropecuaria y el control t&eacute;cnico de las importaciones, exportaciones, manufactura, comercializaci&oacute;n y uso de los insumos agropecuarios destinados a proteger la producci&oacute;n agropecuaria nacional y a minimizar los riesgos alimentarios, ambientales que provengan del empleo de los mismos y a facilitar el acceso de los productos nacionales al mercado internacional. </p><p>Para la ejecuci&oacute;n de las acciones relacionadas con la sanidad agropecuaria y el control t&eacute;cnico de los insumos agropecuarios, el ICA, podr&aacute; ejercer sus actividades directamente o por intermedio de personas jur&iacute;dicas oficiales o particulares, mediante delegaci&oacute;n, contrataci&oacute;n o convenios, y coordinar&aacute; los aspectos pertinentes con el Ministerio de Salud y con el INDERENA, o con la entidad que haga sus veces. </p><p>PAR&Aacute;GRAFO. Los funcionarios autorizados para estos prop&oacute;sitos tendr&aacute;n el car&aacute;cter y las funciones de 'Inspectores de Polic&iacute;a Sanitaria.' </p> </td></tr></tbody>";
var z=document.getElementById('Table63').rows[0];
if (z==null) {
	var x=document.getElementById('Table63').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table63').style.display = "block";
	}
else {
	document.getElementById('Table63').deleteRow(0);
	document.getElementById('Table63').style.display = "none";
	}
}
function insRow64()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Apartes subrayados declarados EXEQUIBLES por la Corte Consitucional, mediante Sentencia C-508-97 del 9 de octubre de 1997, Magistrado Ponente Dr. Vladimiro Naranjo Mesa. </p> </td></tr></tbody>";
var z=document.getElementById('Table64').rows[0];
if (z==null) {
	var x=document.getElementById('Table64').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table64').style.display = "block";
	}
else {
	document.getElementById('Table64').deleteRow(0);
	document.getElementById('Table64').style.display = "none";
	}
}
function insRow65()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Aparte subrayado declarado EXEQUIBLE por la Corte Consitucional, mediante Sentencia C-508-97 del 9 de octubre de 1997, Magistrado Ponente Dr. Vladimiro Naranjo Mesa. </p> </td></tr></tbody>";
var z=document.getElementById('Table65').rows[0];
if (z==null) {
	var x=document.getElementById('Table65').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table65').style.display = "block";
	}
else {
	document.getElementById('Table65').deleteRow(0);
	document.getElementById('Table65').style.display = "none";
	}
}
function insRow66()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Aparte subrayado declarado EXEQUIBLE por la Corte Consitucional, mediante Sentencia C-508-97 del 9 de octubre de 1997, Magistrado Ponente Dr. Vladimiro Naranjo Mesa. </p> </td></tr></tbody>";
var z=document.getElementById('Table66').rows[0];
if (z==null) {
	var x=document.getElementById('Table66').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table66').style.display = "block";
	}
else {
	document.getElementById('Table66').deleteRow(0);
	document.getElementById('Table66').style.display = "none";
	}
}
function insRow67()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo <a href='ley_0789_2002.htm#52' >52</a> de la Ley 789 de 2002, publicada en el Diario Oficial No 45.046 de 27 de diciembre de 2002.</p> </td></tr></tbody>";
var z=document.getElementById('Table67').rows[0];
if (z==null) {
	var x=document.getElementById('Table67').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table67').style.display = "block";
	}
else {
	document.getElementById('Table67').deleteRow(0);
	document.getElementById('Table67').style.display = "none";
	}
}
function insRow68()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span></p><p>ART&Iacute;CULO 77. Establ&eacute;cese el cociente nacional de recaudos provenientes del sector primario, que ser&aacute; el resultado de dividir el monto de recaudos anuales de las cajas de compensaci&oacute;n familiar en el sector primario, por el n&uacute;mero promedio anual de personas a cargo en el mismo sector, durante el a&ntilde;o inmediatamente anterior. </p><p>Las cajas cuyos cocientes de recaudos del sector primario, estimados de la misma forma, superen el cociente nacional, deber&aacute;n redistribuir los excedentes correspondientes hacia las cajas cuyos cocientes sean inferiores a dicho cociente nacional. </p><p>Los cocientes para cada caja, el cociente nacional y los mecanismos de redistribuci&oacute;n ser&aacute;n establecidos por la Superintendencia del Subsidio Familiar. </p><p><span class='b_aj'>PAR&Aacute;GRAFO. </span>Para el c&aacute;lculo de los cocientes que estipula este art&iacute;culo, se tendr&aacute; en cuenta la totalidad del personal de las empresas cuya actividad principal se desarrolle en el sector primario, a&uacute;n si parte del mismo labora en el sector urbano. </p> </td></tr></tbody>";
var z=document.getElementById('Table68').rows[0];
if (z==null) {
	var x=document.getElementById('Table68').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table68').style.display = "block";
	}
else {
	document.getElementById('Table68').deleteRow(0);
	document.getElementById('Table68').style.display = "none";
	}
}
function insRow69()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto 2555 de 2010; Art. <a href='decreto_2555_2010.htm#2.31.6.1.1' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.1' >2.31.6.1.1</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.2' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.2' >2.31.6.1.2</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.3' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.3' >2.31.6.1.3</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.4' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.4' >2.31.6.1.4</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.5' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.5' >2.31.6.1.5</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.6' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.6' >2.31.6.1.6</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.7' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.7' >2.31.6.1.7</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.8' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.8' >2.31.6.1.8</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.9' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.9' >2.31.6.1.9</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.10' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.10' >2.31.6.1.10</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.11' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.11' >2.31.6.1.11</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.12' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.12' >2.31.6.1.12</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.13' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.13' >2.31.6.1.13</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.14' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.14' >2.31.6.1.14</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.15' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.15' >2.31.6.1.15</a>; Art. <a href='decreto_2555_2010.htm#2.31.6.1.16' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.16' >2.31.6.1.16</a> </p> </td></tr></tbody>";
var z=document.getElementById('Table69').rows[0];
if (z==null) {
	var x=document.getElementById('Table69').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table69').style.display = "block";
	}
else {
	document.getElementById('Table69').deleteRow(0);
	document.getElementById('Table69').style.display = "none";
	}
}
function insRow70()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <a href='oficio_dian_0517_2010.htm#1' title='Of. 517 de 2010 DIAN - (Tributario) Solicita en su escrito la reconsideración del Oficio 31849 del 5 de mayo de 2010, porque a su juicio no consulta ..., 1' >517</a> de 2010 </p><p>Oficio Tributario DIAN <a href='oficio_dian_31849_2010.htm#1' title='Of. 31849 de 2010 DIAN - (Tributario) Tratamiento tributario del subsidio a la &quot;prima de seguro agropecuario&quot; que otorga el Estado, 1' >31849</a> de 2010 </p> </td></tr></tbody>";
var z=document.getElementById('Table70').rows[0];
if (z==null) {
	var x=document.getElementById('Table70').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table70').style.display = "block";
	}
else {
	document.getElementById('Table70').deleteRow(0);
	document.getElementById('Table70').style.display = "none";
	}
}
function insRow71()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 5 del Decreto Ley 2371 de 2015, 'por el cual se crean y modifican unas funciones de la Comisi&oacute;n Nacional de Cr&eacute;dito Agropecuario y se modifica el objeto y las competencias del Fondo para el Financiamiento del Sector Agropecuario (Finagro)', publicado en el Diario Oficial No. 49.719 de 7 de diciembre de 2015.</p> </td></tr></tbody>";
var z=document.getElementById('Table71').rows[0];
if (z==null) {
	var x=document.getElementById('Table71').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table71').style.display = "block";
	}
else {
	document.getElementById('Table71').deleteRow(0);
	document.getElementById('Table71').style.display = "none";
	}
}
function insRow72()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto 2555 de 2010; Art. <a href='decreto_2555_2010.htm#2.31.6.1.3' title='Decreto 2555 de 2010 - Por el cual se recogen y reexpiden las normas en materia del sector financiero, asegurador y del mercado de valores y se ..., 2.31.6.1.3' >2.31.6.1.3</a> </p> </td></tr></tbody>";
var z=document.getElementById('Table72').rows[0];
if (z==null) {
	var x=document.getElementById('Table72').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table72').style.display = "block";
	}
else {
	document.getElementById('Table72').deleteRow(0);
	document.getElementById('Table72').style.display = "none";
	}
}
function insRow73()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span></p><p>ART&Iacute;CULO 85. Para efectos de desarrollar el seguro agropecuario, seg&uacute;n lo ordena el art&iacute;culo 4o. de la Ley 69 de 1993, la Comisi&oacute;n Nacional de Cr&eacute;dito Agropecuario, ser&aacute; integrada, adicionalmente a los miembros que establece la Ley 16 de 1990, por el Viceministro T&eacute;cnico del Ministerio de Hacienda, un Representante de las compa&ntilde;&iacute;as aseguradoras y un representante de los gremios de la producci&oacute;n agropecuaria nombrados en la forma que determine el reglamento. Estos miembros adicionales de la Comisi&oacute;n Nacional de Cr&eacute;dito Agropecuario tendr&aacute;n voz y voto. </p> </td></tr></tbody>";
var z=document.getElementById('Table73').rows[0];
if (z==null) {
	var x=document.getElementById('Table73').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table73').style.display = "block";
	}
else {
	document.getElementById('Table73').deleteRow(0);
	document.getElementById('Table73').style.display = "none";
	}
}
function insRow74()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Derogado por el art&iacute;culo 154 de la Ley 488 de 1998, publicada en el Diario Oficial No. 43.460, del 28 de diciembre de 1998. </p> </td></tr></tbody>";
var z=document.getElementById('Table74').rows[0];
if (z==null) {
	var x=document.getElementById('Table74').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table74').style.display = "block";
	}
else {
	document.getElementById('Table74').deleteRow(0);
	document.getElementById('Table74').style.display = "none";
	}
}
function insRow75()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto de original de la Ley 101 de 1993:</span></p><p>&lt;Inciso 1o.&gt; Las primas de los contratos del seguro agropecuario creado por el art&iacute;culo 1o. de la Ley 69 de 1993 estar&aacute;n excluidas del impuesto sobre las ventas.</p> </td></tr></tbody>";
var z=document.getElementById('Table75').rows[0];
if (z==null) {
	var x=document.getElementById('Table75').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table75').style.display = "block";
	}
else {
	document.getElementById('Table75').deleteRow(0);
	document.getElementById('Table75').style.display = "none";
	}
}
function insRow76()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Inciso 2o. derogado por el art&iacute;culo <a href='ley_0174_1994.htm#13' title='Ley 174 de 1994 - Por el cual se expiden normas en materia de saneamiento aduanero y se dictan otras disposiciones en materia tributaria, 13' >13</a> de la Ley 174 de 1994, publicada en el Diario Oficial No. 41.643, del 22 de diciembre de 1994. </p> </td></tr></tbody>";
var z=document.getElementById('Table76').rows[0];
if (z==null) {
	var x=document.getElementById('Table76').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table76').style.display = "block";
	}
else {
	document.getElementById('Table76').deleteRow(0);
	document.getElementById('Table76').style.display = "none";
	}
}
function insRow77()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional, mediante Sentencia C-350-95 del 9 de agosto de 1995, dispuso estarse a lo resuelto en Sentencia C-349-95 de esa misma fecha, en la que se declar&oacute; INEXEQUIBLE este inciso. Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz. </p><p>- Inciso 2o. declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia No. C-349-95 del 9 de agosto de 1995, Magistrado Ponente Dr. Carlos Gaviria D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table77').rows[0];
if (z==null) {
	var x=document.getElementById('Table77').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table77').style.display = "block";
	}
else {
	document.getElementById('Table77').deleteRow(0);
	document.getElementById('Table77').style.display = "none";
	}
}
function insRow78()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>&lt;INCISO 2o.&gt; Se entiende que las comisiones de seguros y los intereses generados por las operaciones de cr&eacute;dito a que hace referencia el numeral 3o. art&iacute;culo <a href='estatuto_tributario.htm#476' title='Decreto 624 de 1989 - ESTATUTO TRIBUTARIO - Decreto 624 de 1989 - Por el cual se expide el Estatuto Tributario de los Impuestos Administrados por la ..., 476' >476</a> del Estatuto Tributario, solamente est&aacute;n exceptuados del impuesto sobre las ventas cuando el servicio financiero haya sido prestado por una entidad sometida al control y vigilancia de la Superintendencia Bancaria. </p> </td></tr></tbody>";
var z=document.getElementById('Table78').rows[0];
if (z==null) {
	var x=document.getElementById('Table78').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table78').style.display = "block";
	}
else {
	document.getElementById('Table78').deleteRow(0);
	document.getElementById('Table78').style.display = "none";
	}
}
function insRow79()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Cap&iacute;tulo derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 de 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table79').rows[0];
if (z==null) {
	var x=document.getElementById('Table79').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table79').style.display = "block";
	}
else {
	document.getElementById('Table79').deleteRow(0);
	document.getElementById('Table79').style.display = "none";
	}
}
function insRow80()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El Cap&iacute;tulo XII al cual pertenece este art&iacute;culo fue derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 del 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table80').rows[0];
if (z==null) {
	var x=document.getElementById('Table80').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table80').style.display = "block";
	}
else {
	document.getElementById('Table80').deleteRow(0);
	document.getElementById('Table80').style.display = "none";
	}
}
function insRow81()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 89. COMISI&Oacute;N NACIONAL AGROPECUARIA. Cr&eacute;ase la Comisi&oacute;n Nacional Agropecuaria como mecanismo de concertaci&oacute;n de las pol&iacute;ticas del Estado y de participaci&oacute;n ciudadana en la gesti&oacute;n p&uacute;blica del sector agropecuario. </p> </td></tr></tbody>";
var z=document.getElementById('Table81').rows[0];
if (z==null) {
	var x=document.getElementById('Table81').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table81').style.display = "block";
	}
else {
	document.getElementById('Table81').deleteRow(0);
	document.getElementById('Table81').style.display = "none";
	}
}
function insRow82()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El Cap&iacute;tulo XII al cual pertenece este art&iacute;culo fue derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 del 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table82').rows[0];
if (z==null) {
	var x=document.getElementById('Table82').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table82').style.display = "block";
	}
else {
	document.getElementById('Table82').deleteRow(0);
	document.getElementById('Table82').style.display = "none";
	}
}
function insRow83()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 90. FUNCIONES DE LA COMISI&Oacute;N. Son funciones de la Comisi&oacute;n Nacional Agropecuaria las siguientes: </p><p>1. Examinar la evoluci&oacute;n peri&oacute;dica del sector agropecuario y pesquero y de cada uno de los subsectores que lo integran. </p><p>2. Evaluar el grado de bienestar social alcanzado por la poblaci&oacute;n campesina y de peque&ntilde;os pescadores y proponer las medidas aconsejables para mejorarlo. </p><p>3. Considerar el estado del comercio internacional de bienes agropecuarios y sugerir medidas para incrementar la participaci&oacute;n de Colombia en el mismo. </p><p>4. Conceptuar sobre los programas de inversi&oacute;n social en el campo que el Estado realice o pretenda realizar. </p><p>5. Proponer medidas orientadas al incremento de la productividad f&iacute;sica y econ&oacute;mica del sector agropecuario. </p><p>6. Cualesquiera otras de naturaleza semejante o complementaria. </p> </td></tr></tbody>";
var z=document.getElementById('Table83').rows[0];
if (z==null) {
	var x=document.getElementById('Table83').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table83').style.display = "block";
	}
else {
	document.getElementById('Table83').deleteRow(0);
	document.getElementById('Table83').style.display = "none";
	}
}
function insRow84()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El Cap&iacute;tulo XII al cual pertenece este art&iacute;culo fue derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 del 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table84').rows[0];
if (z==null) {
	var x=document.getElementById('Table84').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table84').style.display = "block";
	}
else {
	document.getElementById('Table84').deleteRow(0);
	document.getElementById('Table84').style.display = "none";
	}
}
function insRow85()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Aparte subrayado del texto original declarado EXEQUIBLE por la Corte Constitucional, mediante Sentencia C-489-94 del 3 de noviembre de 1994, Magistrado Ponente Dr. Jos&eacute; Gregorio Hern&aacute;ndez Galindo. </p> </td></tr></tbody>";
var z=document.getElementById('Table85').rows[0];
if (z==null) {
	var x=document.getElementById('Table85').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table85').style.display = "block";
	}
else {
	document.getElementById('Table85').deleteRow(0);
	document.getElementById('Table85').style.display = "none";
	}
}
function insRow86()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 91. INTEGRACI&Oacute;N DE LA COMISI&Oacute;N NACIONAL AGROPECUARIA. La Comisi&oacute;n Nacional Agropecuaria estar&aacute; integrada por: </p><p>El Ministro de Agricultura, quien lo presidir&aacute;. </p><p>El Ministro de Hacienda y Cr&eacute;dito P&uacute;blico. </p><p>El Ministro de Comercio Exterior. </p><p>El Ministro de Desarrollo Econ&oacute;mico. </p><p><U>Un representante de la Junta Directiva del Banco de la Rep&uacute;blica</U>. </p><p>El Director del Departamento Nacional de Planeaci&oacute;n. </p><p>El Presidente de la Caja de Cr&eacute;dito Agrario Industrial y Minero. </p><p>El Presidente de la Sociedad de Agricultores de Colombia (SAC). </p><p>El Gerente de la Federaci&oacute;n Nacional de Cafeteros. </p><p>El Presidente de la Federaci&oacute;n Nacional de Ganaderos (FEDEGAN). </p><p>El Presidente de la Federaci&oacute;n de Ingenieros Agr&oacute;nomos de Colombia (FIAC). </p><p>Un dirigente de la Asociaci&oacute;n Nacional de Usuarios Campesinos (ANUC). </p><p>Un dirigente de otras organizaciones campesinas, elegido de acuerdo con el reglamento que dicte el Ministerio de Agricultura. </p><p>PAR&Aacute;GRAFO 1o. Los Ministros de Hacienda y Cr&eacute;dito P&uacute;blico, Comercio Exterior y Desarrollo Econ&oacute;mico podr&aacute;n delegar su participaci&oacute;n &uacute;nicamente en un Viceministro. El Director del Departamento Nacional de Planeaci&oacute;n s&oacute;lo podr&aacute; hacerlo en el Jefe de la Unidad de Desarrollo Agrario de dicho Departamento. </p> </td></tr></tbody>";
var z=document.getElementById('Table86').rows[0];
if (z==null) {
	var x=document.getElementById('Table86').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table86').style.display = "block";
	}
else {
	document.getElementById('Table86').deleteRow(0);
	document.getElementById('Table86').style.display = "none";
	}
}
function insRow87()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El Cap&iacute;tulo XII al cual pertenece este art&iacute;culo fue derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 del 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table87').rows[0];
if (z==null) {
	var x=document.getElementById('Table87').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table87').style.display = "block";
	}
else {
	document.getElementById('Table87').deleteRow(0);
	document.getElementById('Table87').style.display = "none";
	}
}
function insRow88()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 92. En lo pertinente al sector pesquero y acu&iacute;cola ser&aacute; el Consejo Nacional de Pesca y Acuicultura, -CONALPES-, creado por la Ley 13 de 1990, el mecanismo de concertaci&oacute;n y de participaci&oacute;n ciudadana en la gesti&oacute;n p&uacute;blica del sector. </p> </td></tr></tbody>";
var z=document.getElementById('Table88').rows[0];
if (z==null) {
	var x=document.getElementById('Table88').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table88').style.display = "block";
	}
else {
	document.getElementById('Table88').deleteRow(0);
	document.getElementById('Table88').style.display = "none";
	}
}
function insRow89()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El Cap&iacute;tulo XII al cual pertenece este art&iacute;culo fue derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 del 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table89').rows[0];
if (z==null) {
	var x=document.getElementById('Table89').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table89').style.display = "block";
	}
else {
	document.getElementById('Table89').deleteRow(0);
	document.getElementById('Table89').style.display = "none";
	}
}
function insRow90()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 93. CELEBRACI&Oacute;N DE AUDIENCIAS P&Uacute;BLICAS. La Comisi&oacute;n Nacional Agropecuaria celebrar&aacute; audiencias p&uacute;blicas cuando as&iacute; lo soliciten al menos cuatro (4) de sus miembros. </p><p>Con el fin de recibir informaci&oacute;n y criterios &uacute;tiles para el desempe&ntilde;o de sus funciones, la Comisi&oacute;n podr&aacute; requerir informes verbales o escritos a los organismos y entidades p&uacute;blicas y a las agremiaciones del sector agropecuario. </p><p>Es obligatorio para los servidores del Estado proveerlos, salvo que se trate de asuntos sometidos a reserva legal. </p> </td></tr></tbody>";
var z=document.getElementById('Table90').rows[0];
if (z==null) {
	var x=document.getElementById('Table90').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table90').style.display = "block";
	}
else {
	document.getElementById('Table90').deleteRow(0);
	document.getElementById('Table90').style.display = "none";
	}
}
function insRow91()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El Cap&iacute;tulo XII al cual pertenece este art&iacute;culo fue derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 del 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table91').rows[0];
if (z==null) {
	var x=document.getElementById('Table91').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table91').style.display = "block";
	}
else {
	document.getElementById('Table91').deleteRow(0);
	document.getElementById('Table91').style.display = "none";
	}
}
function insRow92()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 94. PERIODICIDAD DE LAS REUNIONES. La Comisi&oacute;n Nacional Agropecuaria sesionar&aacute; ordinariamente cuatro (4) veces al a&ntilde;o. Tambi&eacute;n lo har&aacute; de modo extraordinario cuando las circunstancias lo ameriten, por convocatoria de su Presidente o de cuatro (4) de sus integrantes. </p> </td></tr></tbody>";
var z=document.getElementById('Table92').rows[0];
if (z==null) {
	var x=document.getElementById('Table92').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table92').style.display = "block";
	}
else {
	document.getElementById('Table92').deleteRow(0);
	document.getElementById('Table92').style.display = "none";
	}
}
function insRow93()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El Cap&iacute;tulo XII al cual pertenece este art&iacute;culo fue derogado por el art&iacute;culo 7o. de la Ley 301 de 1996, publicada en el Diario Oficial No. 42.848 del 2 de agosto de 1996. </p> </td></tr></tbody>";
var z=document.getElementById('Table93').rows[0];
if (z==null) {
	var x=document.getElementById('Table93').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table93').style.display = "block";
	}
else {
	document.getElementById('Table93').deleteRow(0);
	document.getElementById('Table93').style.display = "none";
	}
}
function insRow94()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993:</span> </p><p>ART&Iacute;CULO 95. PARTICIPACI&Oacute;N DE LAS ORGANIZACIONES GREMIALES DEL SECTOR AGROPECUARIO EN LA DIRECCI&Oacute;N DE LAS ENTIDADES ADSCRITAS AL MINISTERIO DE AGRICULTURA. Para las Juntas Directivas de las entidades adscritas al Ministerio de Agricultura que carezcan de la representaci&oacute;n del sector agropecuario, el Gobierno queda autorizado para reformarlas con el fin de incluir en ellas un representante de las entidades gremiales del mismo sector y uno de las asociaciones campesinas. </p> </td></tr></tbody>";
var z=document.getElementById('Table94').rows[0];
if (z==null) {
	var x=document.getElementById('Table94').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table94').style.display = "block";
	}
else {
	document.getElementById('Table94').deleteRow(0);
	document.getElementById('Table94').style.display = "none";
	}
}
function insRow95()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <a href='decreto_0621_1994.htm#1' title='Decreto 621 de 1994 - Por el cual se ejercen unas facultades extraordinarias - Servicios excluídos del impuesto a las ventas; Art. 2, 1' >621</a> de 1994</p> </td></tr></tbody>";
var z=document.getElementById('Table95').rows[0];
if (z==null) {
	var x=document.getElementById('Table95').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table95').style.display = "block";
	}
else {
	document.getElementById('Table95').deleteRow(0);
	document.getElementById('Table95').style.display = "none";
	}
}
function insRow96()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Numeral 3. declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-246-95 de 1 de junio de 1995, Magistrado Ponente Dr. Jos&eacute; Gregorio Hern&aacute;ndez Galindo.</p> </td></tr></tbody>";
var z=document.getElementById('Table96').rows[0];
if (z==null) {
	var x=document.getElementById('Table96').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table96').style.display = "block";
	}
else {
	document.getElementById('Table96').deleteRow(0);
	document.getElementById('Table96').style.display = "none";
	}
}
function insRow97()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 101 de 1993</span></p><p>3. Con el prop&oacute;sito de frenar el deterioro que viene experimentando el sector tabacalero, revisar el r&eacute;gimen tributario aplicable a los cigarrillos, crear un Fondo de Compensaci&oacute;n para neutralizar los efectos que tal revisi&oacute;n tenga sobre los ingresos de los Departamentos, y realizar las apropiaciones necesarias para efectuar las debidas transferencias al referido Fondo de Compensaci&oacute;n; el texto de los decretos que se expidan con la finalidad indicada en este ordinal deber&aacute; contar con concepto favorable de la Comisi&oacute;n de Asuntos Fiscales y Tributarios designada por la Conferencia de Gobernadores; por el t&eacute;rmino de seis meses.</p><p>Los t&eacute;rminos indicados se contar&aacute;n a partir de la vigencia de la presente Ley. </p> </td></tr></tbody>";
var z=document.getElementById('Table97').rows[0];
if (z==null) {
	var x=document.getElementById('Table97').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table97').style.display = "block";
	}
else {
	document.getElementById('Table97').deleteRow(0);
	document.getElementById('Table97').style.display = "none";
	}
}
function insRow98()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 178 de la Ley 1152 de 2007, publicada en el Diario Oficial No. 46.700 de 25 de julio de 2007. INEXEQUIBLE. </p> </td></tr></tbody>";
var z=document.getElementById('Table98').rows[0];
if (z==null) {
	var x=document.getElementById('Table98').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table98').style.display = "block";
	}
else {
	document.getElementById('Table98').deleteRow(0);
	document.getElementById('Table98').style.display = "none";
	}
}
function insRow99()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Ley 1152 de 2007 declarada INEXEQUIBLE por la Corte Constitucional mediante Sentencia C-175-09 de 18 de marzo de 2009, Magistrado Ponente Dr. Luis Ernesto Vargas Silva. </p> </td></tr></tbody>";
var z=document.getElementById('Table99').rows[0];
if (z==null) {
	var x=document.getElementById('Table99').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table99').style.display = "block";
	}
else {
	document.getElementById('Table99').deleteRow(0);
	document.getElementById('Table99').style.display = "none";
	}
}
function insRow100()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Cap&iacute;tulo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table100').rows[0];
if (z==null) {
	var x=document.getElementById('Table100').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table100').style.display = "block";
	}
else {
	document.getElementById('Table100').deleteRow(0);
	document.getElementById('Table100').style.display = "none";
	}
}
function insRow101()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table101').rows[0];
if (z==null) {
	var x=document.getElementById('Table101').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table101').style.display = "block";
	}
else {
	document.getElementById('Table101').deleteRow(0);
	document.getElementById('Table101').style.display = "none";
	}
}
function insRow102()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003. </p> </td></tr></tbody>";
var z=document.getElementById('Table102').rows[0];
if (z==null) {
	var x=document.getElementById('Table102').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table102').style.display = "block";
	}
else {
	document.getElementById('Table102').deleteRow(0);
	document.getElementById('Table102').style.display = "none";
	}
}
function insRow103()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table103').rows[0];
if (z==null) {
	var x=document.getElementById('Table103').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table103').style.display = "block";
	}
else {
	document.getElementById('Table103').deleteRow(0);
	document.getElementById('Table103').style.display = "none";
	}
}
function insRow104()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table104').rows[0];
if (z==null) {
	var x=document.getElementById('Table104').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table104').style.display = "block";
	}
else {
	document.getElementById('Table104').deleteRow(0);
	document.getElementById('Table104').style.display = "none";
	}
}
function insRow105()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table105').rows[0];
if (z==null) {
	var x=document.getElementById('Table105').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table105').style.display = "block";
	}
else {
	document.getElementById('Table105').deleteRow(0);
	document.getElementById('Table105').style.display = "none";
	}
}
function insRow106()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table106').rows[0];
if (z==null) {
	var x=document.getElementById('Table106').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table106').style.display = "block";
	}
else {
	document.getElementById('Table106').deleteRow(0);
	document.getElementById('Table106').style.display = "none";
	}
}
function insRow107()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#1' >1</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table107').rows[0];
if (z==null) {
	var x=document.getElementById('Table107').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table107').style.display = "block";
	}
else {
	document.getElementById('Table107').deleteRow(0);
	document.getElementById('Table107').style.display = "none";
	}
}
function insRow108()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Cap&iacute;tulo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table108').rows[0];
if (z==null) {
	var x=document.getElementById('Table108').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table108').style.display = "block";
	}
else {
	document.getElementById('Table108').deleteRow(0);
	document.getElementById('Table108').style.display = "none";
	}
}
function insRow109()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table109').rows[0];
if (z==null) {
	var x=document.getElementById('Table109').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table109').style.display = "block";
	}
else {
	document.getElementById('Table109').deleteRow(0);
	document.getElementById('Table109').style.display = "none";
	}
}
function insRow110()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto Tributario DIAN <a href='concepto_dian_0043852_2004.htm#1' >43852</a> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table110').rows[0];
if (z==null) {
	var x=document.getElementById('Table110').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table110').style.display = "block";
	}
else {
	document.getElementById('Table110').deleteRow(0);
	document.getElementById('Table110').style.display = "none";
	}
}
function insRow111()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2|</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table111').rows[0];
if (z==null) {
	var x=document.getElementById('Table111').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table111').style.display = "block";
	}
else {
	document.getElementById('Table111').deleteRow(0);
	document.getElementById('Table111').style.display = "none";
	}
}
function insRow112()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table112').rows[0];
if (z==null) {
	var x=document.getElementById('Table112').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table112').style.display = "block";
	}
else {
	document.getElementById('Table112').deleteRow(0);
	document.getElementById('Table112').style.display = "none";
	}
}
function insRow113()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table113').rows[0];
if (z==null) {
	var x=document.getElementById('Table113').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table113').style.display = "block";
	}
else {
	document.getElementById('Table113').deleteRow(0);
	document.getElementById('Table113').style.display = "none";
	}
}
function insRow114()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table114').rows[0];
if (z==null) {
	var x=document.getElementById('Table114').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table114').style.display = "block";
	}
else {
	document.getElementById('Table114').deleteRow(0);
	document.getElementById('Table114').style.display = "none";
	}
}
function insRow115()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table115').rows[0];
if (z==null) {
	var x=document.getElementById('Table115').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table115').style.display = "block";
	}
else {
	document.getElementById('Table115').deleteRow(0);
	document.getElementById('Table115').style.display = "none";
	}
}
function insRow116()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table116').rows[0];
if (z==null) {
	var x=document.getElementById('Table116').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table116').style.display = "block";
	}
else {
	document.getElementById('Table116').deleteRow(0);
	document.getElementById('Table116').style.display = "none";
	}
}
function insRow117()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table117').rows[0];
if (z==null) {
	var x=document.getElementById('Table117').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table117').style.display = "block";
	}
else {
	document.getElementById('Table117').deleteRow(0);
	document.getElementById('Table117').style.display = "none";
	}
}
function insRow118()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table118').rows[0];
if (z==null) {
	var x=document.getElementById('Table118').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table118').style.display = "block";
	}
else {
	document.getElementById('Table118').deleteRow(0);
	document.getElementById('Table118').style.display = "none";
	}
}
function insRow119()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table119').rows[0];
if (z==null) {
	var x=document.getElementById('Table119').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table119').style.display = "block";
	}
else {
	document.getElementById('Table119').deleteRow(0);
	document.getElementById('Table119').style.display = "none";
	}
}
function insRow120()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto Tributario DIAN <a href='concepto_dian_0043852_2004.htm#1' >43852</a> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table120').rows[0];
if (z==null) {
	var x=document.getElementById('Table120').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table120').style.display = "block";
	}
else {
	document.getElementById('Table120').deleteRow(0);
	document.getElementById('Table120').style.display = "none";
	}
}
function insRow121()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table121').rows[0];
if (z==null) {
	var x=document.getElementById('Table121').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table121').style.display = "block";
	}
else {
	document.getElementById('Table121').deleteRow(0);
	document.getElementById('Table121').style.display = "none";
	}
}
function insRow122()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table122').rows[0];
if (z==null) {
	var x=document.getElementById('Table122').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table122').style.display = "block";
	}
else {
	document.getElementById('Table122').deleteRow(0);
	document.getElementById('Table122').style.display = "none";
	}
}
function insRow123()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table123').rows[0];
if (z==null) {
	var x=document.getElementById('Table123').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table123').style.display = "block";
	}
else {
	document.getElementById('Table123').deleteRow(0);
	document.getElementById('Table123').style.display = "none";
	}
}
function insRow124()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table124').rows[0];
if (z==null) {
	var x=document.getElementById('Table124').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table124').style.display = "block";
	}
else {
	document.getElementById('Table124').deleteRow(0);
	document.getElementById('Table124').style.display = "none";
	}
}
function insRow125()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table125').rows[0];
if (z==null) {
	var x=document.getElementById('Table125').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table125').style.display = "block";
	}
else {
	document.getElementById('Table125').deleteRow(0);
	document.getElementById('Table125').style.display = "none";
	}
}
function insRow126()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table126').rows[0];
if (z==null) {
	var x=document.getElementById('Table126').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table126').style.display = "block";
	}
else {
	document.getElementById('Table126').deleteRow(0);
	document.getElementById('Table126').style.display = "none";
	}
}
function insRow127()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table127').rows[0];
if (z==null) {
	var x=document.getElementById('Table127').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table127').style.display = "block";
	}
else {
	document.getElementById('Table127').deleteRow(0);
	document.getElementById('Table127').style.display = "none";
	}
}
function insRow128()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table128').rows[0];
if (z==null) {
	var x=document.getElementById('Table128').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table128').style.display = "block";
	}
else {
	document.getElementById('Table128').deleteRow(0);
	document.getElementById('Table128').style.display = "none";
	}
}
function insRow129()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table129').rows[0];
if (z==null) {
	var x=document.getElementById('Table129').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table129').style.display = "block";
	}
else {
	document.getElementById('Table129').deleteRow(0);
	document.getElementById('Table129').style.display = "none";
	}
}
function insRow130()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table130').rows[0];
if (z==null) {
	var x=document.getElementById('Table130').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table130').style.display = "block";
	}
else {
	document.getElementById('Table130').deleteRow(0);
	document.getElementById('Table130').style.display = "none";
	}
}
function insRow131()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table131').rows[0];
if (z==null) {
	var x=document.getElementById('Table131').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table131').style.display = "block";
	}
else {
	document.getElementById('Table131').deleteRow(0);
	document.getElementById('Table131').style.display = "none";
	}
}
function insRow132()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#2' >2</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table132').rows[0];
if (z==null) {
	var x=document.getElementById('Table132').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table132').style.display = "block";
	}
else {
	document.getElementById('Table132').deleteRow(0);
	document.getElementById('Table132').style.display = "none";
	}
}
function insRow133()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Cap&iacute;tulo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#3' >3</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table133').rows[0];
if (z==null) {
	var x=document.getElementById('Table133').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table133').style.display = "block";
	}
else {
	document.getElementById('Table133').deleteRow(0);
	document.getElementById('Table133').style.display = "none";
	}
}
function insRow134()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#3' >3</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table134').rows[0];
if (z==null) {
	var x=document.getElementById('Table134').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table134').style.display = "block";
	}
else {
	document.getElementById('Table134').deleteRow(0);
	document.getElementById('Table134').style.display = "none";
	}
}
function insRow135()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#3' >3</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table135').rows[0];
if (z==null) {
	var x=document.getElementById('Table135').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table135').style.display = "block";
	}
else {
	document.getElementById('Table135').deleteRow(0);
	document.getElementById('Table135').style.display = "none";
	}
}
function insRow136()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo <a href='ley_0811_2003.htm#3' >3</a> de la Ley 811 de 2003, publicada en el Diario Oficial No. 45.236, de 2 de julio de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table136').rows[0];
if (z==null) {
	var x=document.getElementById('Table136').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table136').style.display = "block";
	}
else {
	document.getElementById('Table136').deleteRow(0);
	document.getElementById('Table136').style.display = "none";
	}
}
