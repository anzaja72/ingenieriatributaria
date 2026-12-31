function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Modificada por la Ley 2128 de 2021, 'por medio de la cual se promueve el abastecimiento, continuidad, confiabilidad y cobertura del gas combustible en el pa&iacute;s', publicada en el Diario Oficial No. 51.756 de 4 de agosto de 2021. </p><p>- Modificada por la Ley 2118 de 2021, 'por medio de la cual se adiciona un par&aacute;grafo al art&iacute;culo <A href='ley_0488_1998.htm#130' >130</A> de la Ley 488 de 1998', publicada en el Diario Oficial No. 51.751 de 30 de julio de 2021.</p><p>- Modificada por la Ley 2093 de 2021, 'por medio de la cual se modifican las Leyes <A href='ley_0488_1998.htm#INICIO' >488</A> de 1998 y <A href='ley_0788_2002.htm#INICIO' >788</A> de 2002', publicada en el Diario Oficial No. 51.720 de 29 de junio de 2021.</p><p>- Modificada por el Decreto Ley <A href='decreto_2106_2019.htm#inicio' >2106</A> de 2019, 'por el cual se dictan normas para simplificar, suprimir y reformar tr&aacute;mites, procesos y procedimientos innecesarios existentes en la administraci&oacute;n p&uacute;blica', publicado en el Diario Oficial No. 51.145 de 22 de noviembre 2019.</p><p>- Modificada por la Ley 1964 de 2019, 'por medio de la cual se promueve el uso de veh&iacute;culos el&eacute;ctricos en Colombia y se dictan otras disposiciones', publicada en el Diario Oficial No. 51.011 de 11 de julio 2019.</p><p>- Modificada por la Ley <A href='ley_1955_2019.htm#inicio' >1955</A> de 2019, 'por el cual se expide el Plan Nacional de Desarrollo 2018-2022. 'Pacto por Colombia, Pacto por la Equidad'', publicada en el Diario Oficial No. 50.964 de 25 de mayo 2019.</p><p>- Modificada por la Ley <A href='ley_1819_2016.htm#inicio' >1819</A> de 2016, 'por medio de la cual se adopta una reforma tributaria estructural, se fortalecen los mecanismos para la lucha contra la evasi&oacute;n y la elusi&oacute;n fiscal, y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.101 de 29 de diciembre de 2016.</p><p>- Modificada por la Ley <A href='ley_1607_2012.htm#inicio' >1607</A> de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012</p><p>- &#160;Modificada por la Ley <A href='ley_1430_2010.htm#inicio' >1430</A> de 2010, publicada en el Diario Oficial No. 47.937 de 29 de diciembre de 2010, 'Por medio de la cual se dictan normas tributarias de control y para la competitividad'</p><p>- Modificada por la Ley <A href='ley_1111_2006.htm#inicio' >1111</A> de 2006, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006, 'Por la cual se modifica el estatuto tributario de los impuestos administrados por la Direcci&oacute;n de Impuestos y Aduanas Nacionales'</p><p>- Modificada por la Ley <A href='ley_0863_2003.htm#inicio' >863</A> de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003, 'por la cual se establecen normas tributarias, aduaneras, fiscales y de control para estimular el crecimiento econ&oacute;mico y el saneamiento de las finanzas p&uacute;blicas'</p><p>- Modificada por la Ley <A href='ley_0788_2002.htm#inicio' >788</A> de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002, 'por la cual se expiden normas en materia tributaria y penal del orden nacional y territorial; y se dictan otras disposiciones'.</p><p>- Modificada por la Ley <A href='ley_0681_2001.htm#inicio' >681</A> de 2001, publicada en el Diario Oficial No. 44.515, de 10 de agosto de 2001, 'por la cual se modifica el r&eacute;gimen de concesiones de combustibles en las zonas de frontera y se establecen otras disposiciones en materia tributaria para combustibles'</p><p>- Modificada por la Ley <A href='ley_0633_2000.htm#1' >633</A> de 2000, publicada en el Diario Oficial No. 44.275, del 29 de diciembre de 2000, 'por la cual se expiden normas en materia tributaria, se dictan disposiciones sobre el tratamiento a los fondos obligatorios para la vivienda de inter&eacute;s social y se introducen normas para fortalecer las finanzas de la Rama Judicial'.</p><p>- Modificada por la Ley <A href='ley_0599_2000.htm#inicio' >599</A> de 2000, 'por la cual se expide el C&oacute;digo Penal', publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000.</p><p>Establecen los Art&iacute;culos <A href='ley_0599_2000.htm#474' >474</A> y <A href='ley_0599_2000.htm#476' >476</A> de la Ley 599 de 2000:</p><p>'ARTICULO 474. DEROGATORIA. Der&oacute;ganse el Decreto 100 de 1980 y dem&aacute;s normas que lo modifican y complementan, en lo que tiene que ver con la consagraci&oacute;n de prohibiciones y mandatos penales'.</p><p>'ARTICULO 476. VIGENCIA. Este C&oacute;digo entrar&aacute; a regir un (1) a&ntilde;o despu&eacute;s de su promulgaci&oacute;n'.</p><p><U>Este documento no incorpora tales derogatorias en los art&iacute;culos correspondientes</U>.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='11001-03-27-000-2003-00089-01(14298).htm#1' >14298</A> de 21 de septiembre de 2006, C.P. Dr. H&eacute;ctor J. Romero D&iacute;az</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_101670_2006.htm#1' >101670</A> de 2006</p><p>Concepto DIAN <A href='concepto_tributario_dian_0124477_2000.htm#1' >124477</A> de 2000</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Aparte subrayado declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-842_2000.htm#1' >C-842-00</A>, de 6 de julio de 2000, Magistrado Ponente Dr. Vladimiro Naranjo Mesa. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Inciso 1o. declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-711_2001.htm#1' >C-711-01</A> de 5 de julio de 2001, Magistrado Ponente Dr. Jaime Araujo Renter&iacute;a.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Inciso 1o. declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-711_2001.htm#1' >C-711-01</A> de 5 de julio de 2001, Magistrado Ponente Dr. Jaime Araujo Renter&iacute;a.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0051170_1999.htm#1' >51170</A> de 1999</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Mediante Sentencia <A href='c-736_2000.htm#1' >C-736-00</A> de 21 de junio de 2000, Magistrado Ponente Dr. Carlos Gaviria D&iacute;az, la Corte Constitucional &#160;declar&oacute; est&eacute;se a lo resuelto en las Sentencias C-291-00 y C-604-00.</p><p>- Mediante Sentencia <A href='c-604_2000.htm#1' >C-604-00</A> de 24 de mayo de 2000, Magistrado Ponente Dr. Carlos Gaviria D&iacute;az, la Corte Constitucional &#160;declar&oacute; est&eacute;se a lo resuelto en la Sentencia C-291-00.</p><p>- Par&aacute;grafo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-291_2000.htm#1' >C-291-00</A> de 15 de marzo de 2000, Magistrado Ponente Dr. Jos&eacute; Gregorio Hern&aacute;ndez, 'por el cargo examinado, es decir por no haber violado los principios de igualdad y equidad tributaria' </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0081971_2005.htm#1' >81971</A> de 2005</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo <A href='ley_1111_2006.htm#78' >78</A> de la Ley 1111 de 2006, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 14. Los cambios introducidos por la presente Ley al sistema de ajustes por inflaci&oacute;n, se aplicar&aacute;n tambi&eacute;n, en lo pertinente, para efectos contables. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_900577_2016.htm#0' >900577</A> de 2016</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_4145_2010.htm#1' >4145</A> de 2010 &#160;</p><p>Decreto <A href='decreto_2105_1996.htm#1' >2105</A> de 1996</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2007-00111-01(17720).htm#1' >17720</A> de 16 de marzo de 2011, C.P. Dra. Carmen Teresa Ortiz de Rodr&iacute;guez</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_4914_2023.htm#INICIO' >4914</A> de 2023</p><p>Oficio DIAN <A href='oficio_dian_8862_2015.htm#1' >8862</A> de 2015 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_21179_2011.htm#1' >21179</A> de 2011 &#160;</p><p>Oficio DIAN <A href='oficio_dian_5460_2011.htm#1' >5460</A> de 2011 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0084094_2010.htm#1' >84094</A> de 2010 &#160;</p><p>Oficio DIAN <A href='oficio_dian_75200_2009.htm#1' >75200</A> de 2009</p><p>Oficio DIAN <A href='oficio_dian_15498_2008.htm#1' >15498</A> de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_12868_2008.htm#1' >12868</A> de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_76611_2008.htm#1' >76611</A> de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_8078_2006.htm#1' >8078</A> de 2006</p><p>Concepto DIAN <A href='concepto_tributario_dian_0000780_1993.htm#1' >780</A> de 1993</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Par&aacute;grafo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-926_2000.htm#1' >C-926-00</A> de 19 de julio de 2000, Magistrado Ponente Dr.Carlos Gaviria D&iacute;az.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2003-00355-01(16787).htm#1' >16787</A> de 20 de agosto de 2009, C.P. Dr. Willian Giraldo Giraldo. &#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Texto del numeral 7 del art&iacute;culo 206 del ET tal como fue adicionado por este art&iacute;culo, declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1060a_2001.htm#1' >C-1060A-01</A> de 8 de octubre de 2001, &#160;Conjuez &#160;Ponente: Dra. Lucy Cruz De Qui&ntilde;ones. Fecha de notificaci&oacute;n por Edicto: 26 de noviembre de 2001.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 20. &#160;Adicionase al inciso primero del numeral 7o. del art&iacute;culo <A href='estatuto_tributario.htm#206' >206</A> del Estatuto Tributario la siguiente expresi&oacute;n: </p><p>'... Secretarios Generales, Subsecretarios Generales y Secretarios Generales de las Comisiones Constitucionales y Legales del Congreso de la Rep&uacute;blica. </p><p>En este caso se considera gastos de representaci&oacute;n el cincuenta por ciento (50%) de sus salarios'.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2003-01843-01(16213).htm#1' >16213</A> de 14 de agosto de 2008, C.P. Dra. Mar&iacute;a In&eacute;s Ort&iacute;z Barbosa.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0122445_2000.htm#1' >122445</A> de 2000</p><p>Concepto DIAN <A href='concepto_tributario_dian_0072848_2000.htm#1' >72848</A> de 2000</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>	&#160;</p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-709_1999.htm#1' >C-709-99</A> del 22 de septiembre de 1999, Magistrado Ponente Dr. Jos&eacute; Gregorio Hern&aacute;ndez. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto 379 de 2007; Art. <A href='decreto_0379_2007.htm#2' >2</A>o.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='66001-23-31-000-2003-00487-01(15594).htm#1' >15594</A> de 7 de febrero de 2008, C.P. Dr. Juan Angel Palacio Hincapi&eacute;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto UNIFICADO DIAN <A href='concepto_tributario_dian_0000912_2018.htm#inicio' >912</A> de 2018; <A href='concepto_tributario_dian_0000912_2018.htm#1.16' >1.16</A> </p><p>Oficio DIAN <A href='oficio_dian_31512_2018.htm#inicio' >31512</A> de 2018 &#160;</p><p>Oficio DIAN <A href='oficio_dian_0541_2018.htm#INICIO' >541</A> de 2018 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0049178_2014.htm#INICIO' >49178</A> de 2014 &#160;</p><p>Oficio DIAN <A href='oficio_dian_7999_2011.htm#1' >7999</A> de 2011 &#160;</p><p>Oficio DIAN <A href='oficio_dian_14909_2009.htm#1' >14909</A> de 2009</p><p>Oficio DIAN <A href='oficio_dian_29109_2005.htm#1' >29109</A> de 2005</p><p>Concepto DIAN <A href='concepto_tributario_dian_0037729_2005.htm#1' >37729</A> de 2005</p><p>Concepto DIAN <A href='concepto_tributario_dian_0007261_2005.htm#1' >7261</A> de 2005</p><p>Concepto DIAN <A href='concepto_tributario_dian_0043115_2004.htm#1' >43115</A> de 2004</p><p>Concepto DIAN <A href='concepto_tributario_dian_0013710_2004.htm#1' >13710</A> de 2004</p><p>Concepto DIAN <A href='concepto_tributario_dian_0016819_2003.htm#1' >16819</A> de 2003</p><p>Concepto DIAN <A href='concepto_tributario_dian_0027723_2001.htm#1' >27723</A> de 2001 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0052675_1999.htm#1' >52675</A> de 1999 &#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0031201_1999.htm#1' >31201</A> de 1999</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-740_1999.htm#1' >C-740-99</A> del 6 de octubre de 1999, Magistrado Ponente Dr. Alvaro Tafur Galvis. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 28. Se adiciona el Estatuto Tributario con el siguiente art&iacute;culo: </p><p>'Art&iacute;culo <A href='estatuto_tributario.htm#763-1' >763-1</A>. R&eacute;gimen Unificado de Imposici&oacute;n (RUI) para peque&ntilde;os contribuyentes del impuesto sobre la renta y responsable del impuesto sobre las ventas. El impuesto sobre la renta y el impuesto sobre las ventas aplicable a los peque&ntilde;os contribuyentes y responsables por un a&ntilde;o calendario determinado, podr&aacute; liquidarse en forma unificada sobre los ingresos m&iacute;nimos gravados que en forma presunta y general determine la administraci&oacute;n tributaria para cada actividad a partir de bases de estimaci&oacute;n objetivas. </p><p>Se entender&aacute;n como base de estimaci&oacute;n objetivas, entre otras, los gastos efectuados por servicios p&uacute;blicos, as&iacute; como el n&uacute;mero de empleados, &aacute;rea del establecimiento, aportes a la seguridad social, ubicaci&oacute;n geogr&aacute;fica, y los ingresos resultantes de las verificaciones realizadas mediante el procedimiento establecido en los dos (2) primeros incisos del art&iacute;culo <A href='estatuto_tributario.htm#758' >758</A> del Estatuto Tributario. </p><p>Para efectos de establecer las bases de estimaci&oacute;n objetivas, la Direcci&oacute;n de Impuestos y Aduanas Nacionales, deber&aacute; realizar las verificaciones y/o censos que resulten necesarios. </p><p>A partir del ingreso m&iacute;nimo gravable presunto la administraci&oacute;n tributaria deber&aacute; determinar el monto unificado de los impuestos, el cual, podr&aacute; afectarse con un cr&eacute;dito fiscal por un valor m&aacute;ximo presunto por concepto de los impuestos a las ventas aplicables a las adquisiciones y servicios gravados, por concepto de los gastos y costos, y por concepto de las retenciones en la fuente a t&iacute;tulo del impuesto sobre la renta, imputables a la actividad, que ser&aacute; determinado igualmente en forma general y a partir de similares bases de estimaci&oacute;n objetivas por parte de la administraci&oacute;n tributaria. </p><p>Mientras la administraci&oacute;n tributaria no realice una nueva estimaci&oacute;n de las bases de estimaci&oacute;n objetivas que permiten establecer las presunciones generales aqu&iacute; contempladas, para cada a&ntilde;o gravable ser&aacute;n aplicables los valores del a&ntilde;o inmediatamente anterior, ajustados de conformidad con las reglas generales consagradas en el Estatuto Tributario para los valores absolutos expresados en moneda nacional. </p><p>El monto del ingreso gravable presunto m&iacute;nimo, as&iacute; como el valor unificado de los impuestos as&iacute; determinados, junto con la cuant&iacute;a m&aacute;xima de cr&eacute;dito fiscal solicitable, deber&aacute; comunicarse al interesado a m&aacute;s tardar el &uacute;ltimo d&iacute;a del mes de enero de cada a&ntilde;o. </p><p>Si dentro de los diez (10) d&iacute;as siguientes al env&iacute;o de la comunicaci&oacute;n, el interesado manifiesta su voluntad de someterse al RUI, el impuesto unificado menos el valor del cr&eacute;dito fiscal solicitable, ser&aacute; el impuesto a su cargo por el mismo a&ntilde;o calendario, para lo cual la Administraci&oacute;n Tributaria proceder&aacute; a facturar peri&oacute;dicamente el valor a pagar. El n&uacute;mero de cuotas, la periodicidad y el plazo para su cancelaci&oacute;n ser&aacute;n fijadas mediante resoluci&oacute;n que expida la Direcci&oacute;n de Impuestos y Aduanas Nacionales. </p><p>Los peque&ntilde;os contribuyentes y responsables que no expresen su voluntad de someterse al RUI dentro de la oportunidad aqu&iacute; se&ntilde;alada, continuar&aacute;n sometidos a las normas generales que regulan el impuesto sobre la renta y el impuesto sobre las ventas, de conformidad con lo establecido en el Estatuto Tributario. </p><p>Para efectos de lo dispuesto en el presente art&iacute;culo se consideran peque&ntilde;os contribuyentes y responsables las personas naturales y jur&iacute;dicas que durante el a&ntilde;o gravable inmediatamente anterior hubieran obtenido unos ingresos brutos inferiores a trescientos millones de pesos ($300.000.000) (valor a&ntilde;o base 1998) y a 31 de diciembre del mismo a&ntilde;o, tengan un patrimonio bruto inferior a quinientos millones de pesos ($500.000.000) (valor a&ntilde;o base 1998), un n&uacute;mero m&aacute;ximo de veinte (20) trabajadores y cuya actividad sea el comercio, la prestaci&oacute;n de servicios, el ejercicio de profesiones independientes y liberales, agricultura, ganader&iacute;a, empresas de car&aacute;cter industrial y elaboraci&oacute;n y venta de productos artesanales. Estos valores se ajustar&aacute;n anualmente de conformidad con las reglas generales consagradas en el Estatuto Tributario. </p><p>La recaudaci&oacute;n del impuesto unificado podr&aacute; efectuarse mediante facturaci&oacute;n realizada por la Direcci&oacute;n de Impuestos y Aduanas Nacionales directamente o en forma indirecta a trav&eacute;s de convenios que realicen con terceros. </p><p>Quienes se sometan al R&eacute;gimen Unificado de Imposici&oacute;n (RUI) no estar&aacute;n obligados a presentar declaraciones tributarias por los impuestos sobre las ventas y sobre la renta, ni a cobrar el impuesto sobre las ventas por las operaciones gravadas que realicen. </p><p>La obligaci&oacute;n de facturar para el caso de personas naturales sometidas al RUI, se cumplir&aacute; de conformidad con las normas que regulan dicha obligaci&oacute;n para los responsables del impuesto sobre las ventas sometidos al r&eacute;gimen simplificado. </p><p>Las personas que se sometan a este r&eacute;gimen estar&aacute;n excluidas de retenci&oacute;n en la fuente por el impuesto sobre las ventas. </p><p>Los cobijados por el r&eacute;gimen deber&aacute;n exigir y conservar las facturas o documentos equivalentes que soporten sus adquisiciones de bienes y servicios. </p><p>La Direcci&oacute;n de Impuestos y Aduanas Nacionales deber&aacute; llevar un registro especial de los contribuyentes y responsables que se sometan al RUI, en el cual se deber&aacute;n inscribir igualmente aquellos que, demostrando haber reunido los requisitos para pertenecer a dicho r&eacute;gimen durante dos (2) a&ntilde;os calendarios seguidos, soliciten que les sea aplicable el mismo. </p><p>Si durante el transcurso del a&ntilde;o calendario, el contribuyente responsable sometido al RUI, supera los requisitos para pertenecer a dicho r&eacute;gimen, empezar&aacute; a cumplir con sus obligaciones tributarias en el impuesto sobre la renta y sobre las ventas, de acuerdo con las normas generales, a partir del primero de enero del a&ntilde;o calendario inmediatamente siguiente. </p><p>PARAGRAFO 1o. La DIAN podr&aacute; celebrar convenios con los entes municipales con el fin de administrar el recaudo del tributo de Industria, Comercio y Avisos, originado en las bases de estimaci&oacute;n objetiva previstas en el presente art&iacute;culo que hubieren sido determinadas por dicha Entidad. En este evento los municipios deber&aacute;n reconocer como compensaci&oacute;n a favor de dicha entidad, un porcentaje no mayor del uno por ciento (1%) de lo recaudado. Para poder celebrar estos convenios, los municipios deber&aacute;n adoptar previamente este mismo r&eacute;gimen para el Impuesto de Industria, Comercio y Avisos, en cuyo caso al pago mensual por los impuestos sobre las ventas y sobre la renta, se adicionar&aacute; con el valor correspondiente al impuesto de Industria y Comercio y Avisos. </p><p>PARAGRAFO 2o. A las disposiciones contenidas en el presente art&iacute;culo se podr&aacute;n someter los comerciantes informales. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_3808_2003.htm#1' >3808</A> de 2003</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Audiovisuales fue suprimida por el Decreto 3551 de 2004, 'por el cual se suprime la Compa&ntilde;&iacute;a de Informaciones &#160;Audiovisuales-Audiovisuales, y se ordena su disoluci&oacute;n y liquidaci&oacute;n', publicado en el Diario Oficial No. 45.715 de 28 de octubre de 2004.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo <A href='ley_0633_2000.htm#134' >134</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0055691_2005.htm#1' >55691</A> de 2005</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 41. Cuando se trate de los costos de adquisici&oacute;n o explotaci&oacute;n de minas y exploraci&oacute;n y explotaci&oacute;n de yacimientos petrol&iacute;feros o de gas y de otros productos naturales la amortizaci&oacute;n puede hacerse por el sistema o m&eacute;todo de la l&iacute;nea recta en un t&eacute;rmino no inferior a cinco (5) a&ntilde;os, cuando las inversiones realizadas en exploraci&oacute;n resulten infructuosas, su monto podr&aacute; ser amortizado en el a&ntilde;o en que se determine tal condici&oacute;n o en uno cualquiera de los dos siguientes a&ntilde;os. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Para la interpretaci&oacute;n de este art&iacute;culo se debe tener en cuenta las modificaciones introducidas a los art&iacute;culos <A href='estatuto_tributario.htm#126-1' >126-1</A> y <A href='estatuto_tributario.htm#126-4' >126-4</A> del Estatuto Tributario por los art&iacute;culos <A href='ley_1607_2012.htm#3' >3</A> y <A href='ley_1607_2012.htm#4' >4</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p><p>Destaca el editor:</p><p>(Por favor remitirse a la norma original para comprobar la vigencia del texto que se transcribe a continuaci&oacute;n:) </p><p>'...<span class='i_aj'> Los aportes voluntarios que haga el trabajador, el empleador, o los aportes del part&iacute;cipe independiente a los seguros privados de pensiones, a los fondos de pensiones voluntarias y obligatorias, administrados por las entidades vigiladas por la Superintendencia Financiera de Colombia, no har&aacute;n parte de la base para aplicar la retenci&oacute;n en la fuente y ser&aacute;n considerados como una renta exenta, <U>hasta una suma que adicionada al valor de los aportes a las Cuentas de Ahorro para el Fomento de la Construcci&oacute;n (AFC) de que trata el art&iacute;culo <A href='estatuto_tributario.htm#126-4' >126-4</A> de este Estatuto y al valor de los aportes obligatorios del trabajador, de que trata el inciso anterior, no exceda del treinta por ciento (30%) del ingreso laboral o ingreso tributario del a&ntilde;o, seg&uacute;n el caso, y hasta un monto m&aacute;ximo de tres mil ochocientas (3.800) UVT por a&ntilde;o</U>. </span>...' &lt;Art. <A href='estatuto_tributario.htm#126-1' >126-1</A>, subraya fuera del original&gt; </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto 2577 de 1999; Art. <A href='decreto_2577_1999.htm#2' >2</A>o.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0009122_2003.htm#1' >9122</A> de 2003</p><p>Concepto DIAN <A href='concepto_tributario_dian_0027496_2005.htm#1' >27496</A> de 2005</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia <A href='c-092_2001.htm#1' >C-092-01</A> de 31 de enero de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis, la Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este numeral. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia <A href='c-092_2001.htm#1' >C-092-01</A> de 31 de enero de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis, la Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este numeral. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Par&aacute;grafo 1o. declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-597_2000.htm#1' >C-597-00</A> de 24 de mayo de 2000, Magistrado Ponente Dr. Alvaro Tafur Galvis. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2002-00778-01(14829).htm#1' >14829</A> de 27 de octubre de 2005, C.P. Dra. Maria Ines Ortiz Barbosa</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='11001-03-27-000-2002-00070-01(14098).htm#1' >14098</A> de 19 de mayo de 2005, C.P. Dra. Ligia L&oacute;pez D&iacute;az</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_3228_2003.htm#1' >3228</A> de 2003 &#160;</p><p>Decreto 953 de 2003; Art. <A href='decreto_0953_2003.htm#8' >8</A>o. &#160;&#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_0433_1999.htm#1' >433</A> de 1999 &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0083097_2009.htm#1' >83097</A> de 2009 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0079791_2000.htm#1' >79791</A> de 2000 &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_0433_1999.htm#1' >433</A> de 1999 &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Aparte tachado declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-796_2000.htm#1' >C-796-00</A> de 29 de junio de 2000, Magistrado Ponente Dr. Antonio Barrera Carbonell. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Teniendo en cuenta la modificaci&oacute;n introducida por la Ley 1943 de 2018 al art&iacute;culo 476 del ET, y con el fin de conservar concordancias e historia de las modificaciones, &#160;se presenta en este art&iacute;culo el texto antes de la modificaci&oacute;n introducida por la Ley 1943 de 2018. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Sentencia <A href='c-824_2004.htm#1' >C-824-04</A> de 31 de agosto de 2004, Magistrado Ponente Dr. Rodrigo Uprimny Yepes.</p><p>- Sentencia <A href='c-1040_2003.htm#1' >C-1040-03</A> de 5 de noviembre de 2003, Magistrada Ponente Dra. Clara In&eacute;s Vargas Hern&aacute;ndez.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_5421_2020.htm#INICIO' >5421</A> de 2020</p><p>Oficio DIAN <A href='oficio_dian_18336_2018.htm#INICIO' >18336</A> de 2018 </p><p>Oficio DIAN <A href='oficio_dian_0290_2018.htm#INICIO' >290</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_23847_2015.htm#0' >23847</A> de 2015</p><p>Oficio DIAN <A href='oficio_dian_22792_2015.htm#1' >22792</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_22680_2015.htm#1' >22680</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_80008_2010.htm#1' >80008</A> de 2010 &#160;</p><p>Oficio DIAN <A href='oficio_dian_74616_2009.htm#1' >74616</A> de 2009 &#160;</p><p>Oficio DIAN <A href='oficio_dian_9948_2009.htm#1' >9948</A> de 2009 &#160;</p><p>Oficio DIAN <A href='oficio_dian_9947_2009.htm#1' >9947</A> de 2009 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0108852_2008.htm#1' >108852</A> &#160;de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_6063_2008.htm#1' >6063</A> de 2008 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0000238_2008.htm#1' >238</A> de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_11703_2008.htm#1' >11703</A> de 2008</p><p>Oficio DIAN <A href='oficio_dian_3340_2007.htm#1' >3340</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_102048_2006.htm#1' >102048</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_95077_2006.htm#1' >95077</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_80833_2005.htm#1' >80833</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_87708_2004.htm#1' >87708</A> de 2004</p><p>Oficio DIAN <A href='oficio_dian_39645_2004.htm#1' >39645</A> de 2004</p><p>Concepto DIAN <A href='concepto_tributario_dian_0071920_2005.htm#1' >71920</A> de 2005</p><p>Concepto DIAN <A href='concepto_tributario_dian_0037397_2005.htm#1' >37397</A> de 2005</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.1-4-1' >2.1</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.1-I-IV' >2.1</A> &#160;Cap. I; T&iacute;tulo IV.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto 2076 de 1992; Art. <A href='decreto_2076_1992.htm#19' >19</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_16386_2018.htm#INICIO' >16386</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_19658_2017.htm#inicio' >19658</A> de 2017 </p><p>Concepto DIAN <A href='concepto_tributario_dian_0016676_2016.htm#inicio' >16676</A> de 2016 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_76801_2013.htm#inicio' >76801</A> de 2013 &#160;</p><p>Oficio DIAN <A href='oficio_dian_11650_2011.htm#1' >11650</A> de 2011 &#160;</p><p>Oficio DIAN <A href='oficio_dian_5603_2007.htm#1' >5603</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_80837_2005.htm#1' >80837</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_48556_2005.htm#1' >48556</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_48020_2005.htm#1' >48020</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_55481_2004.htm#1' >55481</A> de 2004</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.2-4-1' >2.2</A> ; <A href='concepto_tributario_dian_0000001_2003.htm#2.3-4-1' >2.3</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; <A href='concepto_dian_aclara_2002.htm#2.2-I-IV' >2.2</A>; <A href='concepto_dian_aclara_2002.htm#2.3-I-IV' >2.3</A> &#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral 3. modificado por el art&iacute;culo <A href='ley_0788_2002.htm#36' >36</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Aparte en letra it&aacute;lica '<span class='i_aj'>de acuerdo con lo previsto en la Ley 100 de 1993</span>'<SPAN class='Letra8pt'> <SPAN class='Letra8pt'>declarado EXEQUIBLE, por los cargos analizados, por la Corte Constitucional mediante Sentencia <A href='c-341_2007.htm#1' >C-341-07</A> de 9 de mayo de 2007, Magistrado Ponente Dr. Humberto Antonio Sierra Porto.</p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre el aparte subrayado del texto modificado por la Ley 788 de 2002 &#160;mediante Sentencia <A href='c-045_2006.htm#1' >C-045-06</A> de 1 de febrero de 2006, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_1602_2015.htm#inicio' >1602</A> de 2015 &#160;</p><p>Decreto <A href='decreto_1281_2008.htm#1' >1281</A> de 2008</p><p>Decreto <A href='decreto_0841_1998.htm#inicio' >841</A> de 1998</p><p>Decreto 380 de 1996; Art. <A href='decreto_0380_1996.htm#21' >21</A> &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2011-00239-01(19636).htm#inicio' >2011-00239-01(19636)</A> de 5 de febrero de 2015, C.P. Dra. Carmen Teresa Ortiz de Rodr&iacute;guez.</p><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='11001-03-27-000-2006-00045-00(16201).htm#1' >16201</A> de 5 de febrero de 2009; C.P. Dr. H&eacute;ctor J. Romero D&iacute;az.</p><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='11001-03-27-000-2006-00045-00(16201)a.htm#1' >16201</A> de 10 de mayo de 2007, C.P. Dr. H&eacute;ctor J. Romero D&iacute;az</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_17183_2018.htm#INICIO' >17183</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_16386_2018.htm#INICIO' >16386</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0514_2018.htm#INICIO' >514</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0105_2018.htm#INICIO' >105</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0069_2018.htm#INICIO' >69</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_4850_2017.htm#INICIO' >4850</A> de 2017 &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_19120_2016.htm#INICIO' >19120</A> de 2016 &#160;&#160;&#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_12571_2016.htm#INICIO' >12571</A> de 2016 &#160;&#160;&#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_23076_2015.htm#INICIO' >23076</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_22680_2015.htm#INICIO' >22680</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0018131_2015.htm#INICIO' >18131</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_16392_2015.htm#INICIO' >16392</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0015495_2015.htm#INICIO' >15495</A> de 2015 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0015379_2015.htm#INICIO' >15379</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_7620_2015.htm#INICIO' >7620</A> de 2015 &#160;&#160;&#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0007230_2015.htm#INICIO' >7230</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_5993_2015.htm#INICIO' >5993</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0004557_2015.htm#INICIO' >4557</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_50285_2014.htm#INICIO' >50285</A> de 2014 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_73383_2013.htm#INICIO' >73383</A> de 2013 &#160;</p><p>Oficio DIAN <A href='oficio_dian_44353_2013.htm#inicio' >44353</A> de 2013 &#160;</p><p>Oficio DIAN <A href='oficio_dian_16498_2013.htm#inicio' >16498</A> de 2013 &#160;</p><p>Oficio DIAN <A href='oficio_dian_83995_2010.htm#1' >83995</A> de 2010 &#160;</p><p>Oficio DIAN <A href='oficio_dian_83539_2010.htm#1' >83539</A> de 2010 &#160;</p><p>Oficio DIAN <A href='oficio_dian_68904_2009.htm#1' >68904</A> de 2009</p><p>Oficio DIAN <A href='oficio_dian_11005_2008.htm#1' >11005</A> de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_34463_2008.htm#1' >34463</A> de 2008</p><p>Oficio DIAN <A href='oficio_dian_11703_2008.htm#1' >11703</A> de 2008</p><p>Oficio DIAN <A href='oficio_dian_87277_2007.htm#1' >87277</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_54548_2007.htm#1' >54548</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_31495_2007.htm#1' >31495</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_30014_2007.htm#1' >30014</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_105183_2006.htm#1' >105183</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_42088_2006.htm#1' >42088</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_97937_2005.htm#1' >97937</A> de 2005</p><p>Oficio Tribuatrio DIAN <A href='oficio_dian_22475_2005.htm#1' >22475</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_28007_2004.htm#1' >28007</A> de 2004</p><p>Concepto DIAN <A href='concepto_tributario_dian_0100045_2006.htm#1' >100045</A> de 2006</p><p>Concepto DIAN <A href='concepto_tributario_dian_0037397_2005.htm#1' >37397</A> de 2005</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.4-4-1' >2.4</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.4-I-IV' >2.4</A> &#160;Cap. I; T&iacute;tulo IV</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>3. Los intereses y rendimientos financieros por operaciones de cr&eacute;dito, siempre que no formen parte de la base gravable se&ntilde;alada en el art&iacute;culo <A href='estatuto_tributario.htm#447' >447</A>, las comisiones percibidas por las sociedades fiduciarias por la administraci&oacute;n de los fondos comunes, las comisiones recibidas por los comisionistas de bolsa por la administraci&oacute;n de fondos de valores, y por la negociaci&oacute;n de valores, el arrendamiento financiero (leasing), los servicios de administraci&oacute;n de fondos del Estado y los servicios vinculados con la seguridad social de acuerdo con lo previsto en la Ley 100 de 1993. As&iacute; mismo est&aacute;n exceptuadas las comisiones pagadas por colocaci&oacute;n de seguros de vida y las de t&iacute;tulos de capitalizaci&oacute;n. Las comisiones recibidas por las sociedades administradoras de inversi&oacute;n. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral modificado por el art&iacute;culo <A href='ley_1607_2012.htm#50' >50</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012. Se efectu&oacute; conversi&oacute;n de impulsos a minutos.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_4537_2005.htm#1' >4537</A> de 2005</p><p>Decreto 380 de 1996; Art. <A href='decreto_0380_1996.htm#19' >19</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_18720_2018.htm#INICIO' >18720</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_6516_2018.htm#INICIO' >6516</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_6461_2018.htm#INICIO' >6461</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_3726_2018.htm#INICIO' >3726</A> de 2018 &#160;</p><p>Oficio DIAN <A href='oficio_dian_0271_2018.htm#INICIO' >271</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0260_2018.htm#INICIO' >260</A> de 2018 &#160;&#160;	</p><p>Oficio DIAN <A href='oficio_dian_0059_2018.htm#INICIO' >59</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_9818_2017.htm#inicio' >9818</A> de 2017 </p><p>Oficio DIAN <A href='oficio_dian_25652_2015.htm#INICIO' >25652</A> de 2015 &#160;&#160;&#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_5845_2015.htm#INICIO' >5845</A> de 2015 &#160;&#160;&#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_65420_2014.htm#INICIO' >65420</A> de 2014 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0724_2013.htm#INICIO' >724</A> de 2013 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_77918_2012.htm#INICIO' >77918</A> de 2012 &#160;</p><p>Oficio DIAN <A href='oficio_dian_29424_2012.htm#inicio' >29424</A> de 2012 &#160;</p><p>Oficio DIAN <A href='oficio_dian_91691_2009.htm#1' >91691</A> de 2009 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0063422_2009.htm#1' >63422</A> de 2009 &#160;</p><p>Oficio DIAN <A href='oficio_dian_47263_2007.htm#1' >47263</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_23196_2007.htm#1' >23196</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_23195_2007.htm#1' >23195</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_7266_2007.htm#1' >7266</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_75574_2005.htm#1' >75574</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_71929_2005.htm#1' >71929</A> de 2005</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.5-4-1' >2.5</A> Cap. I Tit. IV <A href='concepto_tributario_dian_0000001_2003.htm#2.11-4-2' >2.11</A> Cap II, Tit IV </p><p>Concepto DIAN <A href='concepto_tributario_dian_0039409_2006.htm#1' >39409</A> de 2006</p><p>Concepto DIAN <A href='concepto_tributario_dian_0003907_2006.htm#1' >3907</A> de 2006</p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.5-I-IV' >2.5</A> &#160;Cap. I; T&iacute;tulo IV</p><p>Concepto DIAN <A href='concepto_tributario_dian_0052203_1997.htm#1' >52203</A> de 1997</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>4. Los servicios p&uacute;blicos de energ&iacute;a, acueducto y alcantarillado, aseo p&uacute;blico, recolecci&oacute;n de basuras y gas domiciliario ya sea conducido por tuber&iacute;a o distribuido en cilindros. En el caso del servicio telef&oacute;nico local, se excluyen del impuesto los primeros doscientos cincuenta (250) impulsos mensuales facturados a los estratos 1 y 2 y el servicio telef&oacute;nico prestado desde tel&eacute;fonos p&uacute;blicos. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral modificado por el art&iacute;culo <A href='ley_0788_2002.htm#36' >36</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_0514_2018.htm#INICIO' >514</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0380_2018.htm#INICIO' >380</A> de 2018 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_14017_2009.htm#1' >14017</A> de 2009 &#160;</p><p>Oficio DIAN <A href='oficio_dian_89822_2005.htm#1' >89822</A> de 2005</p><p>Concepto DIAN <A href='concepto_tributario_dian_0059771_2003.htm#1' >59771</A> de 2003</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.6-4-1' >2.6</A> Cap. I Tit. IV; Num <A href='concepto_tributario_dian_0000001_2003.htm#1.38-4-2' >1.38</A> Cap. II Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.6-I-IV' >2.6</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>5. El servicio de arrendamiento de inmuebles, y el arrendamiento de espacios para exposiciones, ferias, y muestras artesanales nacionales. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral modificado por el art&iacute;culo <A href='ley_1607_2012.htm#50' >50</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Ley 115 de 1994; Art. <A href='ley_0115_1994.htm#2' >2</A>o.; Art. <A href='ley_0115_1994.htm#36' >36</A>; Art. <A href='ley_0115_1994.htm#46' >46</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_16189_2018.htm#inicio' >16189</A> de 2018 </p><p>Oficio DIAN <A href='oficio_dian_0420_2018.htm#INICIO' >420</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_16474_2017.htm#inicio' >16474</A> de 2017 </p><p>Oficio DIAN <A href='oficio_dian_51938_2014.htm#INICIO' >51938</A> de 2014 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_73383_2013.htm#INICIO' >73383</A> de 2013 &#160;</p><p>Oficio DIAN <A href='oficio_dian_54687_2013.htm#1' >54687</A> de 2013 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_40525_2013.htm#1' >40525</A> de 2013 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_35020_2013.htm#1' >35020</A> de 2013 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_38941_2012.htm#1' >38941</A> de 2012 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_22127_2012.htm#1' >22127</A> de 2012 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_21755_2011.htm#1' >21755</A> de 2011 &#160;</p><p>Oficio DIAN <A href='oficio_dian_43371_2010.htm#1' >43371</A> de 2010 &#160;</p><p>Oficio DIAN <A href='oficio_dian_22560_2010.htm#1' >22560</A> de 2010 &#160;</p><p>Oficio DIAN <A href='oficio_dian_104051_2009.htm#1' >104051</A> de 2009</p><p>Oficio DIAN <A href='oficio_dian_70405_2006.htm#1' >70405</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_59444_2006.htm#1' >59444</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_56738_2006.htm#1' >56738</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_70415_2005.htm#1' >70415</A> de 2005</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. 2.5.3 Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.7-4-1' >2.7</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.7-I-IV' >2.7</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>6. Los servicios de educaci&oacute;n prestados por establecimientos de educaci&oacute;n preescolar, primaria, media e intermedia, superior y especial o no formal, reconocidos como tales por el Gobierno, y los servicios de educaci&oacute;n prestados por personas naturales a dichos establecimientos. Est&aacute;n excluidos igualmente los siguientes servicios prestados por los establecimientos de educaci&oacute;n a que se refiere el presente numeral: restaurante, cafeter&iacute;a y transporte, as&iacute; como los que se presten en desarrollo de las Leyes 30 de 1992 y 115 de 1994.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1111_2006.htm#38' >38</A> de la Ley 1111 de 2006, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006.</p><p>- Numeral derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2004-91163-01(16340).htm#1' >16340</A> de 2 de abril de 2009, C.P. Dra. Martha Teresa Brice&ntilde;o de Valencia. &#160;</p><p>- Consejo de estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2002-00866-01(14274).htm#1' >14274</A> de 19 de abril de 2007, C.P. Dr. Juan Angel Palacio Hincapi&eacute; &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_22792_2015.htm#1' >22792</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.8-I-IV' >2.8</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>7. Los servicios de aseo, los de vigilancia aprobados por la Superintendencia de Vigilancia Privada y los servicios temporales de empleo cuando sean prestados por empresas autorizadas por el Ministerio de Trabajo y Seguridad Social, o por la autoridad competente. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral modificado por el art&iacute;culo <A href='ley_1607_2012.htm#50' >50</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p><p>- Numeral modificado por el art&iacute;culo <A href='ley_0788_2002.htm#36' >36</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Numeral 8 declarado EXEQUIBLE, por los cargos analizados, por la Corte Constitucional mediante Sentencia <A href='c-341_2007.htm#1' >C-341-07</A> de 9 de mayo de 2007, Magistrado Ponente Dr. Humberto Antonio Sierra Porto.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Ley 1607 de 2012; Art. <A href='ley_1607_2012.htm#49' >49</A> Num. 3o. (ET: Art. <A href='estatuto_tributario.htm#468-3' >468-3</A> )</p><p>Decreto <A href='decreto_0841_1998.htm#inicio' >841</A> de 1998 </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_17183_2018.htm#INICIO' >17183</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_16386_2018.htm#INICIO' >16386</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_1750_2018.htm#INICIO' >1750</A> de 2018 &#160;</p><p>Oficio DIAN <A href='oficio_dian_0514_2018.htm#INICIO' >514</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0290_2018.htm#INICIO' >290</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0069_2018.htm#INICIO' >69</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_22680_2015.htm#INICIO' >22680</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_16392_2015.htm#INICIO' >16392</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0018131_2015.htm#INICIO' >18131</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_7620_2015.htm#INICIO' >7620</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0007230_2015.htm#INICIO' >7230</A> de 2015 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0004557_2015.htm#INICIO' >4557</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_53412_2014.htm#INICIO' >53412</A> de 2014 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_16498_2013.htm#inicio' >16498</A> de 2013 &#160;</p><p>Oficio DIAN <A href='oficio_dian_68904_2009.htm#1' >68904</A> de 2009</p><p>Oficio DIAN <A href='oficio_dian_11703_2008.htm#1' >11703</A> de 2008</p><p>Oficio DIAN <A href='oficio_dian_105183_2006.htm#1' >105183</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_42088_2006.htm#1' >42088</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_15470_2006.htm#1' >15470</A> de 2006</p><p>Concepto DIAN <A href='concepto_tributario_dian_0037397_2005.htm#1' >37397</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_22475_2005.htm#1' >22475</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_53983_2004.htm#1' >53983</A> de 2004</p><p>Oficio DIAN <A href='oficio_dian_45547_2004.htm#1' >45547</A> de 2004</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.4-4-1' >2.4</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.4-I-IV' >2.4</A> &#160;Cap. I; T&iacute;tulo IV</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 788 de 2002:</span></p><p>8. &lt;Numeral modificado por el art&iacute;culo <A href='ley_0788_2002.htm#36' >36</A> de la Ley 788 de 2002. El nuevo texto es el siguiente:&gt; Los planes obligatorios de salud del sistema de seguridad social en salud expedidos por autoridades autorizadas por la Superintendencia Nacional de Salud, los servicios prestados por las administradoras dentro del r&eacute;gimen de ahorro individual con solidaridad y de prima media con prestaci&oacute;n definida, los servicios prestados por administradoras de riesgos profesionales y los servicios de seguros y reaseguros para invalidez y sobrevivientes, contemplados dentro del r&eacute;gimen de ahorro individual con solidaridad a que se refiere el art&iacute;culo <A href='ley_0100_1993.htm#135' >135</A> de la Ley 100 de 1993, diferentes a los planes de medicina prepagada y complementarios a que se refiere el numeral 3 del art&iacute;culo <A href='estatuto_tributario.htm#468-3' >468-3</A>. &#160;</p><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>8. Los planes de salud del sistema general de seguridad social en salud, expedidos por las entidades autorizadas legalmente por la Superintendencia Nacional de Salud, los servicios prestados por las administradoras dentro del r&eacute;gimen de ahorro individual con solidaridad, y de prima media con prestaci&oacute;n definida, los servicios prestados por las Administradoras de Riesgos Profesionales y los servicios de seguros y reaseguros, para invalidez y sobrevivientes, contemplados dentro del r&eacute;gimen de ahorro individual con solidaridad, a que se refiere el art&iacute;culo <A href='ley_0100_1993.htm#135' >135</A> de la Ley 100 de 1993. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1111_2006.htm#38' >38</A> de la Ley 1111 de 2006, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006.</p><p>- Numeral derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p><p>- Frase adicionada al numeral 9 por el art&iacute;culo <A href='ley_0633_2000.htm#123' >123</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia <A href='c-992_2001.htm#1' >C-992-01</A> de 19 de septiembre de 2001, Magistrado Ponente Dr. Rodrigo Escobar Gil, la Corte Constitucional &#160;declar&oacute; est&eacute;se a lo resuelto en la Sentencia <A href='c-809_2001.htm#1' >C-809-01</A>. Expresa la corte en las consideraciones: 'La Corte, en Sentencia C-809-01 de 2001, M.P. Clara In&eacute;s Vargas Hern&aacute;ndez, se pronunci&oacute; en relaci&oacute;n con la ley demandada, por el mismo cargo que ahora se estudia, respecto de los siguientes de los art&iacute;culos acusados: Art&iacute;culos 37, 97 a 130 y 132 a 134. Dichos art&iacute;culos fueron declarados exequibles <span class='i_aj'>'en relaci&oacute;n con los cargos de &iacute;ndole formal analizados en esta providencia'</span> y por consiguiente sobre ellos ha operado el fen&oacute;meno de la cosa juzgada Constitucional.'</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_8268_2015.htm#1' >8268</A> de 2015 &#160;&#160;&#160;&#160;&#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0009115_2015.htm#inicio' >9115</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_54336_2012.htm#1' >54336</A> de 2012 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_9829_2010.htm#1' >9829</A> de 2010 &#160;</p><p>Oficio DIAN <A href='oficio_dian_97257_2007.htm#1' >97257</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_33068_2007.htm#1' >33068</A> de 2007</p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.10-I-IV' >2.10</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>9. Los servicios de clubes sociales o deportivos de trabajadores &lt;Frase adicionada por el art&iacute;culo <A href='ley_0633_2000.htm#123' >123</A> de la Ley 633 de 2000. El nuevo texto es el siguiente:&gt; y de pensionados. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1111_2006.htm#38' >38</A> de la Ley 1111 de 2006, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006.</p><p>- Numeral derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_20254_2009.htm#1' >20254</A> de 2009</p><p>Oficio DIAN <A href='oficio_dian_54547_2007.htm#1' >54547</A> de 2007</p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.11-I-IV' >2.11</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>10. El almacenamiento de productos agr&iacute;colas por almacenes generales de dep&oacute;sito. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_38855_2005.htm#1' >38855</A> de 2005</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.9-4-1' >2.9</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.12-I-IV' >2.12</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Literal modificado por el art&iacute;culo <A href='ley_1607_2012.htm#51' >51</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998::</span></p><p>f) El corte y la recolecci&oacute;n mecanizada de productos agropecuarios; </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Literal adicionado por el art&iacute;culo <A href='ley_1607_2012.htm#51' >51</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_54801_2013.htm#INICIO' >54801</A> de 2013 &#160;&#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Literal adicionado por el art&iacute;culo <A href='ley_1607_2012.htm#51' >51</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_54801_2013.htm#INICIO' >54801</A> de 2013 &#160;&#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_2123_1975.htm#1' >2123</A> de 1975</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_56045_2008.htm#1' >56045</A> de 2008 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_71186_2005.htm#1' >71186</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_48021_2005.htm#1' >48021</A> de 2005</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Literal adicionado por el art&iacute;culo <A href='ley_1607_2012.htm#51' >51</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_54801_2013.htm#INICIO' >54801</A> de 2013 &#160;&#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Literal adicionado por el art&iacute;culo <A href='ley_1607_2012.htm#51' >51</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_54801_2013.htm#INICIO' >54801</A> de 2013 &#160;&#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_46628_2005.htm#1' >46628</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_85886_2004.htm#1' >85886</A> de 2004</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.10-4-1' >2.10</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.13-I-IV' >2.13</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral corregido por el art&iacute;culo <A href='decreto_4651_2006.htm#1' >1</A> del Decreto 4651 de 2006, publicado en el Diario Oficial No. 46.494 de 27 de diciembre de 2006.</p><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1111_2006.htm#38' >38</A> de la Ley 1111 de 2006, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006.</p><p>- Numeral derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_56780_2007.htm#1' >56780</A> de 2007</p><p>Concepto DIAN <A href='concepto_tributario_dian_0046595_2007.htm#1' >46595</A> de 2007</p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.14-I-IV' >2.14</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 1111 de 2006:</span></p><p>13. Las emisiones pagadas por los servicios que se presten para el desarrollo de procesos de titularizaci&oacute;n de activos a trav&eacute;s de universalidades y patrimonios aut&oacute;nomos cuyo pago se realice exclusivamente con cargo a los recursos de tales universalidades o patrimonios aut&oacute;nomos.</p><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>13. Los servicios y comisiones directamente relacionados con negociaciones voceadas de productos de origen agropecuario que se realicen a trav&eacute;s de bolsas de productos agropecuarios legalmente constituidas. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='76001-23-31-000-2002-04068-01(15496).htm#1' >15496</A> de 7 de febrero de 2008, C.P. Dr. Juan Angel Palacio Hincapi&eacute;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_55416_2005.htm#1' >55416</A> de 2005</p><p>Oficio DIAN <A href='oficio_dian_53764_2005.htm#1' >53764</A> de 2005</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.11-4-1' >2.11</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.15-I-IV' >2.15</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral modificado por el art&iacute;culo <A href='ley_1607_2012.htm#50' >50</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1430_2010.htm#11' >11</A> de la Ley 1430 de 2010, publicada en el Diario Oficial No. 47.937 de 29 de diciembre de 2010.</p><p>- Numeral derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Ley 1607 de 2012; Art. &#160;<A href='ley_1607_2012.htm#55' >55</A> Lit. h) (ET: Art. <A href='estatuto_tributario.htm#481' >481</A> )</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_66561_2011.htm#1' >66561</A> de 2011 &#160;</p><p>Oficio DIAN <A href='oficio_dian_45380_2011.htm#1' >45380</A> de 2011 &#160;</p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.16-I-IV' >2.16</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 1430 de 2010:</span></p><p>15. &lt;Numeral adicionado por el art&iacute;culo <A href='ley_1430_2010.htm#11' >11</A> de la Ley 1430 de 2010. El nuevo texto es el siguiente:&gt; Los servicios de conexi&oacute;n y acceso a Internet de los usuarios residenciales de los estratos 1, 2 y 3.</p><p>En los casos en que dichos servicios sean ofrecidos de forma empaquetada con otros servicios de telecomunicaciones, los &oacute;rganos reguladores del servicio de telecomunicaciones que resulten competentes tomar&aacute;n las medidas regulatorias que sean necesarias con el fin de que el beneficio tributario no genere subsidios cruzados entre servicios. </p><p>Para los fines previstos en este numeral, se tendr&aacute; en cuenta lo previsto en el art&iacute;culo <A href='ley_1341_2009.htm#64' >64</A> numeral 8 de la Ley 1341 de 2009. </p><p><span class='b_aj'>Texto modificado por la Ley 488 de 1998:</span></p><p>15. &lt;Numeral derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002.&gt; El servicio de alojamiento prestado por establecimientos hoteleros o de hospedaje, debidamente inscritos en el Registro Nacional de Turismo, diferente del prestado por los moteles. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto 380 de 1996; Art. <A href='decreto_0380_1996.htm#21' >21</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_4850_2017.htm#INICIO' >4850</A> de 2017 &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_19120_2016.htm#INICIO' >19120</A> de 2016 &#160;&#160;&#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_86385_2006.htm#1' >86385</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_15926_2004.htm#1' >15926</A> de 2004</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.8-4-1' >2.8</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.18-I-IV' >2.18</A> &#160;Cap. I; T&iacute;tulo IV </p><p>Concepto DIAN <A href='concepto_tributario_dian_0021453_2000.htm#1' >21453</A> de 2000</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto 380 de 1996; Art. <A href='decreto_0380_1996.htm#21' >21</A>, par&aacute;grafo</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_18725_2018.htm#INICIO' >18725</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_76737_2012.htm#1' >76737</A> de 2012 &#160;</p><p>Oficio DIAN <A href='oficio_dian_107715_2006.htm#1' >107715</A> de 2006</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.12-4-1' >2.12</A> Cap. I Tit. IV </p><p>Concepto DIAN 3 de 2002; Num. <A href='concepto_dian_aclara_2002.htm#2.17-I-IV' >2.17</A> &#160;Cap. I; T&iacute;tulo IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p><p>- Numeral adicionado por el art&iacute;culo <A href='ley_0633_2000.htm#124' >124</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia <A href='c-992_2001.htm#1' >C-992-01</A> de 19 de septiembre de 2001, Magistrado Ponente Dr. Rodrigo Escobar Gil, la Corte Constitucional &#160;declar&oacute; est&eacute;se a lo resuelto en la Sentencia <A href='c-809_2001.htm#1' >C-809-01</A>. Expresa la corte en las consideraciones: 'La Corte, en Sentencia C-809-01 de 2001, M.P. Clara In&eacute;s Vargas Hern&aacute;ndez, se pronunci&oacute; en relaci&oacute;n con la ley demandada, por el mismo cargo que ahora se estudia, respecto de los siguientes de los art&iacute;culos acusados: Art&iacute;culos 37, 97 a 130 y 132 a 134. Dichos art&iacute;culos fueron declarados exequibles <span class='i_aj'>'en relaci&oacute;n con los cargos de &iacute;ndole formal analizados en esta providencia'</span> y por consiguiente sobre ellos ha operado el fen&oacute;meno de la cosa juzgada Constitucional.'</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto adicionado por la Ley 633 de 2000:</span></p><p>18. El servicio prestado por establecimientos exclusivamente relacionados con el ejercicio f&iacute;sico y que no comprenda actividades de car&aacute;cter est&eacute;tico y/o de belleza. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_0788_2002.htm#36' >36</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#2.19-4-1' >2.19</A> Cap. I Tit. IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_1463_2018.htm#INICIO' >1463</A> de 2018 &#160;</p><p>Concepto DIAN <A href='concepto_tributario_dian_0014996_2017.htm#inicio' >14996</A> de 2017 &#160;</p><p>Oficio DIAN <A href='oficio_dian_8056_2017.htm#INICIO' >8056</A> de 2017 </p><p>Oficio DIAN <A href='oficio_dian_36303_2015.htm#inicio' >36303</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_22584_2015.htm#inicio' >22584</A> de 2015 &#160;</p><p>Oficio DIAN <A href='oficio_dian_91055_2007.htm#1' >91055</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_91054_2007.htm#1' >91054</A> de 2007</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Inciso adicionado por el art&iacute;culo <A href='ley_1111_2006.htm#60' >60</A> de la Ley 1111 de 2006, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006.</p><p>- Numeral adicionado por el art&iacute;culo <A href='ley_0788_2002.htm#36' >36</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046 de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_3228_2003.htm#1' >3228</A> de 2003</p><p>Decreto 953 de 2003; Art. <A href='decreto_0953_2003.htm#8' >8</A>o. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0083097_2009.htm#1' >83097</A> de 2009 &#160;</p><p>Oficio DIAN <A href='oficio_dian_83095_2009.htm#1' >83095</A> de 2009 &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- El art&iacute;culo &#160;<A href='ley_1111_2006.htm#51' >51</A> de la Ley 1111 de 2006, que modifica el art&iacute;culo <A href='estatuto_tributario.htm#868-1' >868-1</A>, publicado en el Diario Oficial No. 46.494 de 27 de diciembre de 2006, ajusta los valores absolutos en t&eacute;rminos de UVT. </p><p>- Mediante el art&iacute;culo <A href='decreto_4715_2005.htm#1' >1</A> del Decreto 4715 de 2005, publicado en el Diario Oficial No. 46.134 de 27 de diciembre de 2005, se establecen los valores absolutos que regir&aacute;n para el a&ntilde;o 2006.</p><p>- Mediante el art&iacute;culo <A href='decreto_4344_2004.htm#1' >1</A> del Decreto 4344 de 2004, publicado en el Diario Oficial No. 45.771 de 23 de diciembre de 2004 se actualizaron los valores absolutos que regir&aacute;n para el a&ntilde;o 2005.</p><p>- Mediante el art&iacute;culo <A href='decreto_3804_2003.htm#1' >1</A> del Decreto 3804 de 2003, publicado en el Diario Oficial No. 45.416, de 30 de diciembre de 2003, se actualizaron los valores absolutos que regir&aacute;n para el a&ntilde;o 2004.</p><p>- Mediante el art&iacute;culo <A href='decreto_3257_2002.htm#1' >1</A> del Decreto 3257 de 2002, publicado en el Diario Oficial No. 45.049, de 30 de diciembre de 2002, se actualizaron los valores absolutos que regir&aacute;n para el a&ntilde;o 2003.</p><p>- Numeral adicionado por el art&iacute;culo <A href='ley_0788_2002.htm#36' >36</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Estatuto Tributario; Art. &#160;<A href='estatuto_tributario.htm#868' >868</A> -Unidad de Valor Tributario-</p><p>Decreto 433 de 1999; Art. <A href='decreto_0433_1999.htm#25' >25</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_4137_2015.htm#1' >4137</A> de 2015 &#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_17660_2009.htm#1' >17660</A> de 2009 &#160;</p><p>Oficio DIAN <A href='oficio_dian_47259_2007.htm#1' >47259</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_51609_2005.htm#1' >51609</A> de 2005</p><p>Concepto Unificado de Impuesto sobre las Ventas DIAN 1 de 2003; Num. <A href='concepto_tributario_dian_0000001_2003.htm#1.12-4-2' >1.12</A> Cap. II Tit. IV </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto adicionado por la Ley 788 de 2002 con los valores absolutos establecidos para el a&ntilde;o 2006 por el Decreto 4715 de 2005 (textos entre corchetes {...} omitidos por el Decreto 4715 de 2005):</span></p><p>21. Los servicios de publicidad en peri&oacute;dicos que registren ventas en publicidad a 31 de diciembre {del a&ntilde;o inmediatamente anterior} inferiores a $3.576.812.000.</p><p>La publicidad en las emisoras de radio cuyas ventas sean inferiores a $596.135.000 al 31 de diciembre del a&ntilde;o inmediatamente anterior y programadoras de canales regionales de televisi&oacute;n cuyas ventas sean inferiores a $1.192.271.000 al 31 de diciembre del a&ntilde;o inmediatamente anterior. Aquellas que superen este monto se regir&aacute;n por la regla general. </p><p>Las exclusiones previstas en este numeral no se aplicar&aacute;n a las empresas que surjan como consecuencia de la escisi&oacute;n de sociedades que antes de la expedici&oacute;n de la presente ley conformen una sola empresa ni a las nuevas empresas que se creen cuya matriz o empresa dominante se encuentre gravada con el IVA por este concepto.</p><p><span class='b_aj'>Texto adicionado por la Ley 788 de 2002 con los valores absolutos establecidos para el a&ntilde;o 2005 por el Decreto 4344 de 2004 (textos entre corchetes {...} omitidos por el Decreto 4344 de 2004):</span></p><p>21. Los servicios de publicidad en peri&oacute;dicos que registren ventas en publicidad a 31 de diciembre {del a&ntilde;o inmediatamente anterior} inferiores a &#160;$3.404.219.000.</p><p>La publicidad en las emisoras de radio cuyas ventas sean inferiores a $567.370.000 al 31 de diciembre del a&ntilde;o inmediatamente anterior y programadoras de canales regionales de televisi&oacute;n cuyas ventas sean inferiores a $1.134.740.000 al 31 de diciembre del a&ntilde;o inmediatamente anterior. Aquellas que superen este monto se regir&aacute;n por la regla general. </p><p>Las exclusiones previstas en este numeral no se aplicar&aacute;n a las empresas que surjan como consecuencia de la escisi&oacute;n de sociedades que antes de la expedici&oacute;n de la presente ley conformen una sola empresa ni a las nuevas empresas que se creen cuya matriz o empresa dominante se encuentre gravada con el IVA por este concepto.</p><p><span class='b_aj'>Texto adicionado por la Ley 788 de 2002 con los valores establecidos para el a&ntilde;o 2004 por el Decreto 3804 de 2003 (textos entre corchetes {...} omitidos por el Decreto 3804 de 2003):</span></p><p>21. Los servicios de publicidad en peri&oacute;dicos que registren ventas en publicidad a 31 de diciembre {del a&ntilde;o inmediatamente anterior} inferiores a &#160;3.208.500.000.</p><p>La publicidad en las emisoras de radio cuyas ventas sean inferiores a 534.750.000</p><p>al 31 de diciembre del a&ntilde;o inmediatamente anterior y programadoras de canales regionales de televisi&oacute;n cuyas ventas sean inferiores a 1.069.500.000 al 31 de diciembre del a&ntilde;o inmediatamente anterior. Aquellas que superen este monto se regir&aacute;n por la regla general. </p><p>Las exclusiones previstas en este numeral no se aplicar&aacute;n a las empresas que surjan como consecuencia de la escisi&oacute;n de sociedades que antes de la expedici&oacute;n de la presente ley conformen una sola empresa ni a las nuevas empresas que se creen cuya matriz o empresa dominante se encuentre gravada con el IVA por este concepto.</p><p><span class='b_aj'>Texto adicionado por la Ley 788 de 2002 con los valores establecidos para el a&ntilde;o 2003 por el Decreto 3257 de 2002 (textos entre corchetes {...} omitidos por el Decreto 3257 de 2002):</span></p><p>21. Los servicios de publicidad en peri&oacute;dicos que registren ventas en publicidad a 31 de Diciembre {del a&ntilde;o inmediatamente anterior} inferiores a &#160;3.000.000.000.</p><p>La publicidad en las emisoras de radio cuyas ventas sean inferiores a 500.000.000</p><p>al 31 de diciembre del a&ntilde;o inmediatamente anterior y programadoras de canales regionales de televisi&oacute;n cuyas ventas sean inferiores a 1.000.000.000 al 31 de diciembre del a&ntilde;o inmediatamente anterior. Aquellas que superen este monto se regir&aacute;n por la regla general. </p><p>Las exclusiones previstas en este numeral no se aplicar&aacute;n a las empresas que surjan como consecuencia de la escisi&oacute;n de sociedades que antes de la expedici&oacute;n de la presente ley conformen una sola empresa ni a las nuevas empresas que se creen cuya matriz o empresa dominante se encuentre gravada con el IVA por este concepto.</p><p><span class='b_aj'>Texto adicionado por la Ley 788 de 2002:</span></p><p>21. Los servicios de publicidad en peri&oacute;dicos que registren ventas en publicidad a 31 de diciembre del a&ntilde;o inmediatamente anterior inferiores a tres mil millones de pesos ($3.000.000.000) (valor a&ntilde;o base 2002). </p><p>La publicidad en las emisoras de radio cuyas ventas sean inferiores a quinientos millones de pesos ($500.000.000) al 31 de diciembre del a&ntilde;o inmediatamente anterior (valor a&ntilde;o base 2002) y programadoras de canales regionales de televisi&oacute;n cuyas ventas sean inferiores a mil millones de pesos ($1.000.000.000) al 31 de diciembre del a&ntilde;o inmediatamente anterior (valor a&ntilde;o base 2002). Aquellas que superen este monto se regir&aacute;n por la regla general. </p><p>Las exclusiones previstas en este numeral no se aplicar&aacute;n a las empresas que surjan como consecuencia de la escisi&oacute;n de sociedades que antes de la expedici&oacute;n de la presente ley conformen una sola empresa ni a las nuevas empresas que se creen cuya matriz o empresa dominante se encuentre gravada con el IVA por este concepto.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1607_2012.htm#52' >52</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_9321_2013.htm#inicio' >9321</A> de 2013 &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1819_2016.htm#187' >187</A> de la Ley 1819 de 2016, 'por medio de la cual se adopta una reforma tributaria estructural, se fortalecen los mecanismos para la lucha contra la evasi&oacute;n y la elusi&oacute;n fiscal, y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.101 de 29 de diciembre de 2016. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto &Uacute;nico Reglamentario 1078 de 2015; T&iacute;tulo <A href='decreto_1078_2015.htm#T&Iacute;TULO 2.2.16' >2.2.16</A> &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_0645_2018.htm#INICIO' >645</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0367_2018.htm#INICIO' >367</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0362_2018.htm#INICIO' >362</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0064_2018.htm#INICIO' >64</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_33131_2017.htm#inicio' >33131</A> de 2017 </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1819_2016.htm#187' >187</A> de la Ley 1819 de 2016, 'por medio de la cual se adopta una reforma tributaria estructural, se fortalecen los mecanismos para la lucha contra la evasi&oacute;n y la elusi&oacute;n fiscal, y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.101 de 29 de diciembre de 2016. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Cto. DIAN <A href='concepto_tributario_dian_0032620_2018.htm#INICIO' >32620</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_18722_2018.htm#INICIO' >18722</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0271_2018.htm#INICIO' >271</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0065_2018.htm#INICIO' >65</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0064_2018.htm#INICIO' >64</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_34096_2017.htm#INICIO' >34096</A> de 2017 </p><p>Oficio DIAN <A href='oficio_dian_33131_2017.htm#inicio' >33131</A> de 2017</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1819_2016.htm#187' >187</A> de la Ley 1819 de 2016, 'por medio de la cual se adopta una reforma tributaria estructural, se fortalecen los mecanismos para la lucha contra la evasi&oacute;n y la elusi&oacute;n fiscal, y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.101 de 29 de diciembre de 2016. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto &Uacute;nico Reglamentario 1078 de 2015; T&iacute;tulo <A href='decreto_1078_2015.htm#T&Iacute;TULO 2.2.16' >2.2.16</A> &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_0645_2018.htm#INICIO' >645</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0367_2018.htm#INICIO' >367</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0363_2018.htm#INICIO' >363</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0362_2018.htm#INICIO' >362</A> de 2018 &#160;&#160;&#160;&#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0106_2018.htm#INICIO' >106</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0064_2018.htm#INICIO' >64</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_33131_2017.htm#inicio' >33131</A> de 2017 </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Numeral adicionado por el art&iacute;culo <A href='ley_1819_2016.htm#187' >187</A> de la Ley 1819 de 2016, 'por medio de la cual se adopta una reforma tributaria estructural, se fortalecen los mecanismos para la lucha contra la evasi&oacute;n y la elusi&oacute;n fiscal, y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.101 de 29 de diciembre de 2016. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_0869_2018.htm#INICIO' >869</A> de 2018 &#160;&#160;</p><p>Oficio DIAN <A href='oficio_dian_0064_2018.htm#INICIO' >64</A> de 2018 &#160;&#160;</p> </td></tr></tbody>";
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
function insRow137()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_36242_2016.htm#inicio' >36242</A> de 2016 &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table137').rows[0];
if (z==null) {
	var x=document.getElementById('Table137').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table137').style.display = "block";
	}
else {
	document.getElementById('Table137').deleteRow(0);
	document.getElementById('Table137').style.display = "none";
	}
}
function insRow138()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Inciso adicionado por el art&iacute;culo <A href='ley_1430_2010.htm#49' >49</A> de la Ley 1430 de 2010, publicada en el Diario Oficial No. 47.937 de 29 de diciembre de 2010.</p> </td></tr></tbody>";
var z=document.getElementById('Table138').rows[0];
if (z==null) {
	var x=document.getElementById('Table138').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table138').style.display = "block";
	}
else {
	document.getElementById('Table138').deleteRow(0);
	document.getElementById('Table138').style.display = "none";
	}
}
function insRow139()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El art&iacute;culo <A href='ley_0788_2002.htm#116' >116</A> de la Ley 788 de 2002, establece una tarifa del 2%, a partir del 1 de enero de 2005, a los bienes y servicios de que trata este art&iacute;culo. INEXEQUIBLE </p> </td></tr></tbody>";
var z=document.getElementById('Table139').rows[0];
if (z==null) {
	var x=document.getElementById('Table139').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table139').style.display = "block";
	}
else {
	document.getElementById('Table139').deleteRow(0);
	document.getElementById('Table139').style.display = "none";
	}
}
function insRow140()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_23847_2015.htm#0' >23847</A> de 2015</p> </td></tr></tbody>";
var z=document.getElementById('Table140').rows[0];
if (z==null) {
	var x=document.getElementById('Table140').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table140').style.display = "block";
	}
else {
	document.getElementById('Table140').deleteRow(0);
	document.getElementById('Table140').style.display = "none";
	}
}
function insRow141()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-488_2000.htm#1' >C-488-00</A> de 4 de mayo de 2000, Magistrado Ponente Dr.Carlos Gaviria D&iacute;az.</p> </td></tr></tbody>";
var z=document.getElementById('Table141').rows[0];
if (z==null) {
	var x=document.getElementById('Table141').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table141').style.display = "block";
	}
else {
	document.getElementById('Table141').deleteRow(0);
	document.getElementById('Table141').style.display = "none";
	}
}
function insRow142()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN Radicaci&oacute;n No. <A href='concepto_tributario_dian_0069043_1999.htm#1' >69043</A> de 1999</p> </td></tr></tbody>";
var z=document.getElementById('Table142').rows[0];
if (z==null) {
	var x=document.getElementById('Table142').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table142').style.display = "block";
	}
else {
	document.getElementById('Table142').deleteRow(0);
	document.getElementById('Table142').style.display = "none";
	}
}
function insRow143()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <A href='05001-23-31-000-2010-02074-01(22345).htm#inicio' >22345</A> de 13 de julio de 2017, C.P. Dr. Milton Chaves Garc&iacute;a.</p> </td></tr></tbody>";
var z=document.getElementById('Table143').rows[0];
if (z==null) {
	var x=document.getElementById('Table143').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table143').style.display = "block";
	}
else {
	document.getElementById('Table143').deleteRow(0);
	document.getElementById('Table143').style.display = "none";
	}
}
function insRow144()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Apartes subrayados declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-108_2000.htm#1' >C-108-00</A> del 9 de febrero de 2000, Magistrado Ponente &#160;Dr. Alfredo Beltr&aacute;n Sierra. </p> </td></tr></tbody>";
var z=document.getElementById('Table144').rows[0];
if (z==null) {
	var x=document.getElementById('Table144').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table144').style.display = "block";
	}
else {
	document.getElementById('Table144').deleteRow(0);
	document.getElementById('Table144').style.display = "none";
	}
}
function insRow145()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>DIAN</span></p><p>Concepto Tributario <A href='concepto_tributario_dian_0083622_2002.htm#1' >83622</A> de 2002</p> </td></tr></tbody>";
var z=document.getElementById('Table145').rows[0];
if (z==null) {
	var x=document.getElementById('Table145').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table145').style.display = "block";
	}
else {
	document.getElementById('Table145').deleteRow(0);
	document.getElementById('Table145').style.display = "none";
	}
}
function insRow146()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo <A href='ley_0788_2002.htm#118' >118</A> de la Ley 788 de 2002, publicada en el Diario Oficial No. 45.046, de 27 de diciembre de 2002.</p> </td></tr></tbody>";
var z=document.getElementById('Table146').rows[0];
if (z==null) {
	var x=document.getElementById('Table146').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table146').style.display = "block";
	}
else {
	document.getElementById('Table146').deleteRow(0);
	document.getElementById('Table146').style.display = "none";
	}
}
function insRow147()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_1145_2000.htm#inicio' >1145</A> de 2000</p> </td></tr></tbody>";
var z=document.getElementById('Table147').rows[0];
if (z==null) {
	var x=document.getElementById('Table147').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table147').style.display = "block";
	}
else {
	document.getElementById('Table147').deleteRow(0);
	document.getElementById('Table147').style.display = "none";
	}
}
function insRow148()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 63. Los productores de los bienes ubicados en la partida arancelaria 48.18.40.00.00 tendr&aacute;n derecho a la devoluci&oacute;n del impuesto sobre las ventas que hubieren cancelado por las materias primas incorporadas en su producci&oacute;n. </p> </td></tr></tbody>";
var z=document.getElementById('Table148').rows[0];
if (z==null) {
	var x=document.getElementById('Table148').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table148').style.display = "block";
	}
else {
	document.getElementById('Table148').deleteRow(0);
	document.getElementById('Table148').style.display = "none";
	}
}
function insRow149()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Inciso final declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-369_2000.htm#1' >C-369-00</A> del 29 de marzo de 2000, Magistrado Ponente Dr. Fabio Mor&oacute;n D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table149').rows[0];
if (z==null) {
	var x=document.getElementById('Table149').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table149').style.display = "block";
	}
else {
	document.getElementById('Table149').deleteRow(0);
	document.getElementById('Table149').style.display = "none";
	}
}
function insRow150()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN Radicaci&oacute;n No. <A href='concepto_tributario_dian_0069043_1999.htm#1' >69043</A> de 1999</p> </td></tr></tbody>";
var z=document.getElementById('Table150').rows[0];
if (z==null) {
	var x=document.getElementById('Table150').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table150').style.display = "block";
	}
else {
	document.getElementById('Table150').deleteRow(0);
	document.getElementById('Table150').style.display = "none";
	}
}
function insRow151()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>&lt;INCISO FINAL&gt; Lo previsto en este art&iacute;culo no ser&aacute; aplicable en relaci&oacute;n con los impuestos sobre las ventas que hubieren sido cancelados con anterioridad a la fecha de vigencia de la presente Ley, los cuales no ser&aacute;n objeto de devoluci&oacute;n o compensaci&oacute;n. </p> </td></tr></tbody>";
var z=document.getElementById('Table151').rows[0];
if (z==null) {
	var x=document.getElementById('Table151').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table151').style.display = "block";
	}
else {
	document.getElementById('Table151').deleteRow(0);
	document.getElementById('Table151').style.display = "none";
	}
}
function insRow152()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto 2242 de 2015; Art. <A href='decreto_2242_2015.htm#11' >11</A> Par. 1o. &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table152').rows[0];
if (z==null) {
	var x=document.getElementById('Table152').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table152').style.display = "block";
	}
else {
	document.getElementById('Table152').deleteRow(0);
	document.getElementById('Table152').style.display = "none";
	}
}
function insRow153()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_13051_2016.htm#INICIO' >13051</A> de 2016</p><p>Oficio DIAN <A href='oficio_dian_66656_2008.htm#1' >66656</A> de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_52809_2008.htm#1' >52809</A> de 2008 &#160;</p><p>Oficio DIAN <A href='oficio_dian_3342_2007.htm#1' >3342</A> de 2007</p><p>Oficio DIAN <A href='oficio_dian_99903_2006.htm#1' >99903</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_12420_2006.htm#1' >12420</A> de 2006</p><p>Oficio DIAN <A href='oficio_dian_90437_2004.htm#1' >90437</A> de 2004</p><p>Concepto DIAN <A href='concepto_tributario_dian_0074924_2004.htm#1' >74924</A> de 2004</p><p>Concepto DIAN <A href='concepto_tributario_dian_0013765_2004.htm#1' >13765</A> de 2004</p><p>Oficio DIAN <A href='oficio_dian_13155_2004.htm#1' >13155</A> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table153').rows[0];
if (z==null) {
	var x=document.getElementById('Table153').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table153').style.display = "block";
	}
else {
	document.getElementById('Table153').deleteRow(0);
	document.getElementById('Table153').style.display = "none";
	}
}
function insRow154()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por &#160;la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000, seg&uacute;n lo establece la Corte Constitucional en la Sentencia <A href='c-1066_2001.htm#Inicio' >C-1066-01</A>. Ver Jurisprudencia Vigencia. </p> </td></tr></tbody>";
var z=document.getElementById('Table154').rows[0];
if (z==null) {
	var x=document.getElementById('Table154').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table154').style.display = "block";
	}
else {
	document.getElementById('Table154').deleteRow(0);
	document.getElementById('Table154').style.display = "none";
	}
}
function insRow155()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto por &#160;los art&iacute;culos <A href='ley_0599_2000.htm#319' >319</A> &#160;y <A href='ley_0599_2000.htm#321' >321</A> de la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000.</p> </td></tr></tbody>";
var z=document.getElementById('Table155').rows[0];
if (z==null) {
	var x=document.getElementById('Table155').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table155').style.display = "block";
	}
else {
	document.getElementById('Table155').deleteRow(0);
	document.getElementById('Table155').style.display = "none";
	}
}
function insRow156()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por carencia actual del objeto, mediante Sentencia <A href='c-1066_2001.htm#1' >C-1066-01</A> de 10 de octubre de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis.</p><p>Establece la Corte en la parte Considerativa: 'La Corte, en el presente asunto estima que los art&iacute;culos 67, 69, 70 y 131 de la mencionada Ley 488 del 24 de diciembre de 1998 han sido derogados por virtud de la Ley 599 del 24 de julio de 2000 <span class='i_aj'>'Por la cual se expide el C&oacute;digo Penal'</span>' </p> </td></tr></tbody>";
var z=document.getElementById('Table156').rows[0];
if (z==null) {
	var x=document.getElementById('Table156').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table156').style.display = "block";
	}
else {
	document.getElementById('Table156').deleteRow(0);
	document.getElementById('Table156').style.display = "none";
	}
}
function insRow157()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 67. 'El art&iacute;culo <A href='ley_0383_1997.htm#15' >15</A> de la Ley 383 de 1997 quedar&aacute; as&iacute;: </p><p>'Art&iacute;culo 15. contrabando. El que en cuant&iacute;a entre cien (100) a doscientos (200) salarios m&iacute;nimos legales mensuales vigentes, importe mercanc&iacute;as al territorio colombiano, o las exporte desde &eacute;l, por lugares no habilitados, o las oculte, disimule o sustraiga de la intervenci&oacute;n y control aduanero, incurrir&aacute; en prisi&oacute;n de tres (3) a cinco (5) a&ntilde;os y multa equivalente al doscientos por ciento (200%) del valor CIF de los bienes importados o del valor FOB de los bienes exportados. </p><p>Si la conducta descrita en el inciso anterior recae sobre mercanc&iacute;as cuyo valor supere los doscientos (200) salarios m&iacute;nimos mensuales vigentes, se impondr&aacute; una pena de cinco (5) a ocho (8) a&ntilde;os de prisi&oacute;n y la misma pena pecuniaria establecida en el inciso anterior. </p><p>En las mismas penas incurrir&aacute; quien declare tributos aduaneros por un valor inferior al que por ley le corresponda. </p><p>Las penas previstas en el presente art&iacute;culo se aumentar&aacute;n de la mitad a las tres cuartas partes (3/4) partes cuando se demuestre que el sujeto activo de la conducta es reincidente. </p><p>PARAGRAFO 1o. No se aplicar&aacute; lo previsto en el inciso 3o. del presente art&iacute;culo cuando el menor valor de los precios o tributos aduaneros declarados obedezca a controversias sobre descripci&oacute;n, valoraci&oacute;n o clasificaci&oacute;n arancelaria de la mercanc&iacute;a. </p><p>PARAGRAFO 2o. Los veh&iacute;culos automotores que transiten en departamentos que tienen zonas de frontera de acuerdo con lo estipulado en el art&iacute;culo <A href='ley_0223_1995.htm#272' >272</A> de la Ley 223 de 1995, no estar&aacute;n sometidos a lo establecido en este art&iacute;culo. </p><p>PARAGRAFO 3o. La legalizaci&oacute;n de las mercanc&iacute;as no extingue la acci&oacute;n penal. Cuando las mercanc&iacute;as decomisadas por contrabando sean objeto de remate o venta al p&uacute;blico, la primera oferta de remate no podr&aacute; ser inferior al ochenta por ciento (80%) del valor comercial promedio. </p> </td></tr></tbody>";
var z=document.getElementById('Table157').rows[0];
if (z==null) {
	var x=document.getElementById('Table157').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table157').style.display = "block";
	}
else {
	document.getElementById('Table157').deleteRow(0);
	document.getElementById('Table157').style.display = "none";
	}
}
function insRow158()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Inciso 1o. declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-559_1999.htm#1' >C-559-99</A> de 4 de agosto de 1999, Magistrado Ponente Dr. Alejandro Mart&iacute;nez Caballero. </p> </td></tr></tbody>";
var z=document.getElementById('Table158').rows[0];
if (z==null) {
	var x=document.getElementById('Table158').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table158').style.display = "block";
	}
else {
	document.getElementById('Table158').deleteRow(0);
	document.getElementById('Table158').style.display = "none";
	}
}
function insRow159()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original Ley 488 de 1998:</span></p><p>&lt;INCISO 1&gt; Cuando las Sociedades de Intermediaci&oacute;n Aduanera* o Almacenes Generales de Dep&oacute;sito reconocidos y autorizados por la DIAN intervengan como declarantes en las importaciones o exportaciones que realicen terceros, estas sociedades responder&aacute;n penalmente por las conductas previstas en el art&iacute;culo <A href='ley_0383_1997.htm#15' >15</A> de la Ley 383 de 1997 que se relacionen con naturaleza, cantidad, posici&oacute;n arancelaria y grav&aacute;menes correspondientes a la respectiva mercanc&iacute;a.</p> </td></tr></tbody>";
var z=document.getElementById('Table159').rows[0];
if (z==null) {
	var x=document.getElementById('Table159').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table159').style.display = "block";
	}
else {
	document.getElementById('Table159').deleteRow(0);
	document.getElementById('Table159').style.display = "none";
	}
}
function insRow160()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Inciso 5o. declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-559_1999.htm#1' >C-559-99</A> de 4 de agosto de 1999, Magistrado Ponente Dr. Alejandro Mart&iacute;nez Caballero. </p> </td></tr></tbody>";
var z=document.getElementById('Table160').rows[0];
if (z==null) {
	var x=document.getElementById('Table160').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table160').style.display = "block";
	}
else {
	document.getElementById('Table160').deleteRow(0);
	document.getElementById('Table160').style.display = "none";
	}
}
function insRow161()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original Ley 488 de 1998:</span></p><p>&lt;INCISO 5&gt; Para los efectos previstos en este art&iacute;culo, la responsabilidad penal de las Sociedades de Intermediaci&oacute;n Aduanera* y los Almacenes Generales de Dep&oacute;sito recaer&aacute; sobre el representante legal o la persona natural autorizada formalmente por &eacute;ste que haya realizado el reconocimiento de la mercanc&iacute;a previamente a la declaraci&oacute;n respectiva. </p> </td></tr></tbody>";
var z=document.getElementById('Table161').rows[0];
if (z==null) {
	var x=document.getElementById('Table161').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table161').style.display = "block";
	}
else {
	document.getElementById('Table161').deleteRow(0);
	document.getElementById('Table161').style.display = "none";
	}
}
function insRow162()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Expresi&oacute;n 'Sociedad(es) de Intermediaci&oacute;n Aduanera' sustituida por la expresi&oacute;n 'Agencia(s) de Aduana' por el art&iacute;culo 10 del Decreto 2883 de 2008, publicado en el Diario Oficial No. 47.073 de 6 de agosto de 2008. Rige a partir de 6 de septiembre de 2008.</p> </td></tr></tbody>";
var z=document.getElementById('Table162').rows[0];
if (z==null) {
	var x=document.getElementById('Table162').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table162').style.display = "block";
	}
else {
	document.getElementById('Table162').deleteRow(0);
	document.getElementById('Table162').style.display = "none";
	}
}
function insRow163()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por &#160;la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000, seg&uacute;n lo establece la Corte Constitucional en la Sentencia <A href='c-1066_2001.htm#Inicio' >C-1066-01</A>. Ver Jurisprudencia Vigencia. </p> </td></tr></tbody>";
var z=document.getElementById('Table163').rows[0];
if (z==null) {
	var x=document.getElementById('Table163').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table163').style.display = "block";
	}
else {
	document.getElementById('Table163').deleteRow(0);
	document.getElementById('Table163').style.display = "none";
	}
}
function insRow164()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto por &#160;el art&iacute;culo <A href='ley_0599_2000.htm#320' >320</A> de la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000.</p> </td></tr></tbody>";
var z=document.getElementById('Table164').rows[0];
if (z==null) {
	var x=document.getElementById('Table164').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table164').style.display = "block";
	}
else {
	document.getElementById('Table164').deleteRow(0);
	document.getElementById('Table164').style.display = "none";
	}
}
function insRow165()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por carencia actual del objeto, mediante Sentencia <A href='c-1066_2001.htm#1' >C-1066-01</A> de 10 de octubre de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis.</p><p>Establece la Corte en la parte Considerativa: 'La Corte, en el presente asunto estima que los art&iacute;culos 67, 69, 70 y 131 de la mencionada Ley 488 del 24 de diciembre de 1998 han sido derogados por virtud de la Ley 599 del 24 de julio de 2000 <span class='i_aj'>'Por la cual se expide el C&oacute;digo Penal'</span>' </p> </td></tr></tbody>";
var z=document.getElementById('Table165').rows[0];
if (z==null) {
	var x=document.getElementById('Table165').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table165').style.display = "block";
	}
else {
	document.getElementById('Table165').deleteRow(0);
	document.getElementById('Table165').style.display = "none";
	}
}
function insRow166()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 69. El art&iacute;culo <A href='ley_0383_1997.htm#16' >16</A> de la Ley 383 de 1997 quedar&aacute; as&iacute;: </p><p>'Art&iacute;culo 16. Favorecimiento de contrabando. El que en cuant&iacute;a superior a cien (100) salarios m&iacute;nimos legales mensuales vigentes posea, tenga, transporte, almacene, distribuya o enajene mercanc&iacute;a introducida al territorio colombiano por lugares no habilitados, u ocultada, disimulada o sustra&iacute;da de la intervenci&oacute;n y control aduanero, incurrir&aacute; en pena de prisi&oacute;n de uno (1) a cinco (5) a&ntilde;os y multa de cien (100) a mil (1.000) salarios m&iacute;nimos legales mensuales vigentes. </p><p>El juez al imponer la pena, privar&aacute; al responsable del derecho de ejercer el comercio, por el t&eacute;rmino de la pena y un (1) a&ntilde;o m&aacute;s. </p><p>No se aplicar&aacute; lo dispuesto en el presente art&iacute;culo al consumidor final cuando los bienes que se encuentren en su poder, est&eacute;n soportados con factura o documento equivalente, con el lleno de los requisitos legales contemplados en el art&iacute;culo <A href='estatuto_tributario.htm#771-2' >771-2</A> del Estatuto Tributario. </p><p><span class='b_aj'>PARAGRAFO</span> transitorio. Quien detente mercanc&iacute;as en las condiciones anteriormente descritas dispondr&aacute; de un plazo improrrogable de seis (6) meses contados a partir de la vigencia de la presente Ley para la legalizaci&oacute;n de las mercanc&iacute;as, sin perjuicio de lo establecido en la Ley 383 de 1997. </p> </td></tr></tbody>";
var z=document.getElementById('Table166').rows[0];
if (z==null) {
	var x=document.getElementById('Table166').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table166').style.display = "block";
	}
else {
	document.getElementById('Table166').deleteRow(0);
	document.getElementById('Table166').style.display = "none";
	}
}
function insRow167()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por &#160;la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000, seg&uacute;n lo establece la Corte Constitucional en la Sentencia Sentencia <A href='c-1066_2001.htm#Inicio' >C-1066-01</A>. Ver Jurisprudencia Vigencia. </p> </td></tr></tbody>";
var z=document.getElementById('Table167').rows[0];
if (z==null) {
	var x=document.getElementById('Table167').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table167').style.display = "block";
	}
else {
	document.getElementById('Table167').deleteRow(0);
	document.getElementById('Table167').style.display = "none";
	}
}
function insRow168()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto por &#160;el art&iacute;culo <A href='ley_0599_2000.htm#322' >322</A> de la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000.</p> </td></tr></tbody>";
var z=document.getElementById('Table168').rows[0];
if (z==null) {
	var x=document.getElementById('Table168').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table168').style.display = "block";
	}
else {
	document.getElementById('Table168').deleteRow(0);
	document.getElementById('Table168').style.display = "none";
	}
}
function insRow169()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por carencia actual del objeto, mediante Sentencia <A href='c-1066_2001.htm#1' >C-1066-01</A> de 10 de octubre de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis.</p><p>Establece la Corte en la parte Considerativa: 'La Corte, en el presente asunto estima que los art&iacute;culos 67, 69, 70 y 131 de la mencionada Ley 488 del 24 de diciembre de 1998 han sido derogados por virtud de la Ley 599 del 24 de julio de 2000 <span class='i_aj'>'Por la cual se expide el C&oacute;digo Penal'</span>' </p> </td></tr></tbody>";
var z=document.getElementById('Table169').rows[0];
if (z==null) {
	var x=document.getElementById('Table169').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table169').style.display = "block";
	}
else {
	document.getElementById('Table169').deleteRow(0);
	document.getElementById('Table169').style.display = "none";
	}
}
function insRow170()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 70. El art&iacute;culo <A href='ley_0383_1997.htm#18' >18</A> de la Ley 383 de 1997 quedar&aacute; as&iacute;: </p><p>'Art&iacute;culo 18. Favorecimiento por servidor p&uacute;blico. El servidor p&uacute;blico que colabore, participe, transporte, distribuya, enajene o de cualquier forma facilite la sustracci&oacute;n, ocultamiento o disimulo de mercanc&iacute;as del control de las autoridades aduaneras, o la introducci&oacute;n de las mismas por lugares no habilitados, u omita los controles legales o reglamentarios propios de su cargo para lograr los mismos fines, incurrir&aacute; en prisi&oacute;n de cinco (5) a ocho (8) a&ntilde;os, multa hasta del doscientos por ciento (200%) del valor CIF de los bienes involucrados, e inhabilitaci&oacute;n para el ejercicio de derechos y funciones p&uacute;blicas de cinco (5) a ocho (8) a&ntilde;os'. </p> </td></tr></tbody>";
var z=document.getElementById('Table170').rows[0];
if (z==null) {
	var x=document.getElementById('Table170').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table170').style.display = "block";
	}
else {
	document.getElementById('Table170').deleteRow(0);
	document.getElementById('Table170').style.display = "none";
	}
}
function insRow171()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafos 1o. y 2o. del Art&iacute;culo <A href='estatuto_tributario.htm#665' >665</A> del E.T fueron unificados en un solo par&aacute;grafo por el Art&iacute;culo <A href='ley_0633_2000.htm#42' >42</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. Ver Art&iacute;culo <A href='estatuto_tributario.htm#665' >665</A> del Estatuto Tributario.</p> </td></tr></tbody>";
var z=document.getElementById('Table171').rows[0];
if (z==null) {
	var x=document.getElementById('Table171').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table171').style.display = "block";
	}
else {
	document.getElementById('Table171').deleteRow(0);
	document.getElementById('Table171').style.display = "none";
	}
}
function insRow172()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Para la interpretaci&oacute;n de este Art&iacute;culo el editor sugiere tener en cuenta lo dispuesto por el Art&iacute;culo <A href='ley_0599_2000.htm#402' >402</A> de la Ley 599 de 2000, 'Por la cual se expide el C&oacute;digo Penal', publicado en el Diario Oficial No. 44.097 de 24 de julio del 2000.</p><p>Para el an&aacute;lisis debe tenerse en cuenta que si bien la Ley 599 de 2000 fue publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000, seg&uacute;n lo dispuesto en el Art&iacute;culo <A href='ley_0599_2000.htm#476' >476</A> entr&oacute; a regir un (1) a&ntilde;o despu&eacute;s de su promulgaci&oacute;n.</p><p>El Art&iacute;culo <A href='ley_0599_2000.htm#402' >402</A> mencionado en su versi&oacute;n original establece:</p><p>ARTICULO 402. OMISION DEL AGENTE RETENEDOR O RECAUDADOR. El agente retenedor o autorretenedor que no consigne las sumas retenidas o autorretenidas por concepto de retenci&oacute;n en la fuente dentro de los dos (2) meses siguientes a la fecha fijada por el Gobierno Nacional para la presentaci&oacute;n y pago de la respectiva declaraci&oacute;n de retenci&oacute;n en la fuente o quien encargado de recaudar tasas o contribuciones p&uacute;blicas no las consigne dentro del t&eacute;rmino legal, incurrir&aacute; en prisi&oacute;n de tres (3) a seis (6) a&ntilde;os y multa equivalente al doble de lo no consignado sin que supere el equivalente a cincuenta mil (50.000) salarios m&iacute;nimos legales mensuales vigentes. </p><p>En la misma sanci&oacute;n incurrir&aacute; el responsable del impuesto sobre las ventas que, teniendo la obligaci&oacute;n legal de hacerlo, no consigne las sumas recaudadas por dicho concepto, dentro de los dos (2) meses siguientes a la fecha fijada por el Gobierno Nacional para la presentaci&oacute;n y pago de la respectiva declaraci&oacute;n del impuesto sobre las ventas. </p><p>Trat&aacute;ndose de sociedades u otras entidades, quedan sometidas a esas mismas sanciones las personas naturales encargadas en cada entidad del cumplimiento de dichas obligaciones. </p><p>PARAGRAFO. El agente retenedor o autorretenedor, responsable del impuesto a las ventas o el recaudador de tasas o contribuciones p&uacute;blicas, que extinga la obligaci&oacute;n tributaria por pago o compensaci&oacute;n de las sumas adeudadas, seg&uacute;n el caso, junto con sus correspondientes intereses previstos en el Estatuto Tributario, y normas legales respectivas, se har&aacute; beneficiario de resoluci&oacute;n inhibitoria, preclusi&oacute;n de investigaci&oacute;n, o cesaci&oacute;n de procedimiento dentro del proceso penal que se hubiera iniciado por tal motivo, sin perjuicio de las sanciones administrativas a que haya lugar. </p> </td></tr></tbody>";
var z=document.getElementById('Table172').rows[0];
if (z==null) {
	var x=document.getElementById('Table172').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table172').style.display = "block";
	}
else {
	document.getElementById('Table172').deleteRow(0);
	document.getElementById('Table172').style.display = "none";
	}
}
function insRow173()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia <A href='c-1066_2001.htm#1' >C-1066-01</A> de 10 de octubre de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis, la Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por carencia actual del objeto. </p> </td></tr></tbody>";
var z=document.getElementById('Table173').rows[0];
if (z==null) {
	var x=document.getElementById('Table173').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table173').style.display = "block";
	}
else {
	document.getElementById('Table173').deleteRow(0);
	document.getElementById('Table173').style.display = "none";
	}
}
function insRow174()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado EXEQUIBLE, por el cargo formulado, por la Corte Constitucional mediante Sentencia <A href='c-099_2003.htm#1' >C-099-03</A> de 11 de febrero de 2003, Magistrado Ponente Dr. Jaime C&oacute;rdoba Trivi&ntilde;o. </p> </td></tr></tbody>";
var z=document.getElementById('Table174').rows[0];
if (z==null) {
	var x=document.getElementById('Table174').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table174').style.display = "block";
	}
else {
	document.getElementById('Table174').deleteRow(0);
	document.getElementById('Table174').style.display = "none";
	}
}
function insRow175()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_0827_2023.htm#INICIO' >827</A> de 2023</p><p>Oficio Aduanero DIAN <A href='oficio_dian_73045_2013.htm#inicio' >73045</A> de 2013 &#160;</p><p>Concepto Cambiario DIAN <A href='concepto_aduanero_dian_0000027_2004.htm#1' >27</A> de 2004</p><p>Concepto Aduanero DIAN <A href='concepto_aduanero_dian_0000016_2004.htm#1' >16</A> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table175').rows[0];
if (z==null) {
	var x=document.getElementById('Table175').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table175').style.display = "block";
	}
else {
	document.getElementById('Table175').deleteRow(0);
	document.getElementById('Table175').style.display = "none";
	}
}
function insRow176()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1717_2000.htm#1' >C-1717-00</A> de 12 de diciembre de 2000, Magistrado Ponente Dr. Carlos Gaviria D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table176').rows[0];
if (z==null) {
	var x=document.getElementById('Table176').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table176').style.display = "block";
	}
else {
	document.getElementById('Table176').deleteRow(0);
	document.getElementById('Table176').style.display = "none";
	}
}
function insRow177()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre la expresi&oacute;n 'por evasi&oacute;n' contenida en este inciso por ineptitud de la demanda, mediante Sentencia <A href='c-635_2012.htm#inicio' >C-635-12</A> de 15 de agosto de 2012, Magistrado Ponente Dr. Mauricio Gonz&aacute;lez Cuervo.</p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1717_2000.htm#1' >C-1717-00</A> de 12 de diciembre de 2000, Magistrado Ponente Dr. Carlos Gaviria D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table177').rows[0];
if (z==null) {
	var x=document.getElementById('Table177').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table177').style.display = "block";
	}
else {
	document.getElementById('Table177').deleteRow(0);
	document.getElementById('Table177').style.display = "none";
	}
}
function insRow178()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-674_1999.htm#1' >C-674-99</A> de 9 de septiembre de 1999, Magistrado Ponente Dr. Alejandro Mart&iacute;nez Caballero y Alvaro Tafur Galvis. </p> </td></tr></tbody>";
var z=document.getElementById('Table178').rows[0];
if (z==null) {
	var x=document.getElementById('Table178').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table178').style.display = "block";
	}
else {
	document.getElementById('Table178').deleteRow(0);
	document.getElementById('Table178').style.display = "none";
	}
}
function insRow179()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- El fallo contenido en la Sentencia C-674-99, fue reiterado mediante Sentencia <A href='c-966_1999.htm#1' >C-966-99</A> del 1 de diciembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz. </p><p>- Art&iacute;culo declarado INEXEQUIBLE, con excepci&oacute;n del numeral 5o. declarado EXEQUIBLE, por la Corte Constitucional mediante Sentencia <A href='c-674_1999.htm#1' >C-674-99</A> del 9 de septiembre de 1999, Magistrado Ponente Dr. Alejandro Mart&iacute;nez Caballero y Alvaro Tafur Galvis. </p> </td></tr></tbody>";
var z=document.getElementById('Table179').rows[0];
if (z==null) {
	var x=document.getElementById('Table179').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table179').style.display = "block";
	}
else {
	document.getElementById('Table179').deleteRow(0);
	document.getElementById('Table179').style.display = "none";
	}
}
function insRow180()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 77. RETENCION DE MERCANCIAS A QUIENES COMPREN SIN FACTURA. Adici&oacute;nase el Estatuto Tributario con el siguiente art&iacute;culo: </p><p>'Art&iacute;culo <A href='estatuto_tributario.htm#657-1' >657-1</A>. Retenci&oacute;n de mercanc&iacute;as a quienes compren sin factura o documento equivalente. A quien en un radio de seiscientos (600) metros de distancia del establecimiento comercial, se le sorprenda con mercanc&iacute;as adquiridas en &eacute;ste, sin contar con la correspondiente factura o documento equivalente, se le aprehender&aacute; la mercanc&iacute;a por la Unidad Administrativa Especial - Direcci&oacute;n de Impuestos y Aduanas Nacionales. </p><p>Para tal fin se tendr&aacute; en cuenta el siguiente procedimiento: </p><p>1. Toda retenci&oacute;n de mercanc&iacute;as deber&aacute; ser efectuada, mediante acta, por una persona expresamente comisionada por la Direcci&oacute;n de Impuestos y Aduanas Nacionales, quien podr&aacute;, si as&iacute; lo requiere, solicitar el apoyo de la fuerza p&uacute;blica. </p><p>2. Quien adelante la diligencia de retenci&oacute;n de la mercanc&iacute;a, entregar&aacute; al afectado un comprobante en el cual conste este hecho, el cual se diligenciar&aacute; en un formato especialmente dise&ntilde;ado para este efecto por la DIAN. </p><p>3. La mercanc&iacute;a retenida ser&aacute; almacenada en las bodegas o dep&oacute;sitos que disponga la Direcci&oacute;n de Impuestos y Aduanas Nacionales para el efecto. </p><p>4. Los bienes retenidos podr&aacute;n ser rescatados por el interesado, previa presentaci&oacute;n de la factura o documento equivalente correspondiente, con el lleno de los requisitos legales, y el pago de una multa equivalente al diez por ciento (10%) del valor de la mercanc&iacute;a, que figure en la correspondiente factura o documento equivalente. </p><p>6. Transcurridos quince (15) d&iacute;as h&aacute;biles desde la fecha en que se haya efectuado la retenci&oacute;n de la mercanc&iacute;a y esta no haya sido rescatada, con el cumplimiento de todos los requisitos legales, la Direcci&oacute;n de Impuestos y Aduanas Nacionales deber&aacute; declarar su decomiso a favor de la Naci&oacute;n mediante resoluci&oacute;n. </p><p>El funcionario encargado de adelantar este procedimiento dispondr&aacute; de un m&aacute;ximo de ocho (8) d&iacute;as h&aacute;biles, contados desde el vencimiento del t&eacute;rmino se&ntilde;alado en el inciso anterior, para expedir la resoluci&oacute;n correspondiente, so pena de incurrir en causal de mala conducta. Contra la resoluci&oacute;n proferida proceder&aacute;n los recursos de Ley. </p><p>7. Los bienes decomisados a favor de la Naci&oacute;n podr&aacute;n ser objeto de venta a trav&eacute;s del sistema de remate, de donaci&oacute;n o de destrucci&oacute;n de conformidad con los procedimientos vigentes en el r&eacute;gimen aduanero. </p><p>PARAGRAFO. Cuando se trate de bienes perecederos, los plazos a que se refiere el numeral 6) de este art&iacute;culo, ser&aacute;n de un (1) d&iacute;a h&aacute;bil. </p> </td></tr></tbody>";
var z=document.getElementById('Table180').rows[0];
if (z==null) {
	var x=document.getElementById('Table180').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table180').style.display = "block";
	}
else {
	document.getElementById('Table180').deleteRow(0);
	document.getElementById('Table180').style.display = "none";
	}
}
function insRow181()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Las facultades extraordinarias concedidas al Presidente de la Rep&uacute;blica por este &#160;&#160;numeral en la relaci&oacute;n con los funcionarios de la Direcci&oacute;n de Impuestos y Aduanas Nacionales para 'establecer su r&eacute;gimen salarial y prestacional' fueron declaradas INEXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-725_2000.htm#1' >C-725-00</A> del 21 de junio de 2000, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra. En cuanto al aparte subrayado, se declara EXEQUIBLE. </p> </td></tr></tbody>";
var z=document.getElementById('Table181').rows[0];
if (z==null) {
	var x=document.getElementById('Table181').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table181').style.display = "block";
	}
else {
	document.getElementById('Table181').deleteRow(0);
	document.getElementById('Table181').style.display = "none";
	}
}
function insRow182()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Las facultades extraordinarias concedidas al Presidente de la Rep&uacute;blica mediante este numeral 3o., fueron declaradas INEXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-725_2000.htm#1' >C-725-00</A> del 21 de junio de 2000, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra. </p> </td></tr></tbody>";
var z=document.getElementById('Table182').rows[0];
if (z==null) {
	var x=document.getElementById('Table182').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table182').style.display = "block";
	}
else {
	document.getElementById('Table182').deleteRow(0);
	document.getElementById('Table182').style.display = "none";
	}
}
function insRow183()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>3. Definir un r&eacute;gimen disciplinario especial aplicable a los funcionarios del nuevo ente, tipificar conductas especiales como faltas administrativas, calificar las faltas, se&ntilde;alar los procedimientos y mecanismos de investigaci&oacute;n y sanci&oacute;n, a la cual no podr&aacute; oponerse reserva alguna. Cuando se trate de investigaciones por enriquecimiento il&iacute;cito, la misma podr&aacute; extenderse a terceros, personas naturales o jur&iacute;dicas, relacionadas o vinculadas con los funcionarios y los investigadores tendr&aacute;n funciones y atribuciones de polic&iacute;a judicial. </p> </td></tr></tbody>";
var z=document.getElementById('Table183').rows[0];
if (z==null) {
	var x=document.getElementById('Table183').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table183').style.display = "block";
	}
else {
	document.getElementById('Table183').deleteRow(0);
	document.getElementById('Table183').style.display = "none";
	}
}
function insRow184()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo 53 la Ley 633 de 2001&lt;<A href='ley_0633_2000.htm#INICIO' >SIC</A>&gt;, publicada en el Diario Oficial No. 44.275, de 29 de diciembre de 2000, seg&uacute;n lo establece la Corte Constitucionalidad en la Sentencia <A href='c-1066_2001.htm#1' >C-1066-01</A>. (Ver Jurisprudencia Vigencia).</p><p>El art&iacute;culo referido establece: </p><p>'ARTICULO 53. POLIC&Iacute;A FISCAL ADUANERA Y NATURALEZA JUR&Iacute;DICA DEL SERVICIO PRESTADO POR LA DIAN. Cr&eacute;ase al interior de la Direcci&oacute;n de Impuestos y Aduanas Nacionales la Direcci&oacute;n de Polic&iacute;a Fiscal y Aduanera. Los funcionarios que la compongan podr&aacute;n por delegaci&oacute;n expresa del Director General de la DIAN adelantar procesos de fiscalizaci&oacute;n y control. </p><p>Bajo esta misma delegaci&oacute;n, la Direcci&oacute;n de Polic&iacute;a Fiscal y Aduanera soportar&aacute; los operativos de control tributario que realice la Direcci&oacute;n de Impuestos y Aduanas Nacionales en el territorio nacional, con la coordinaci&oacute;n y supervisi&oacute;n de esta &uacute;ltima entidad. </p><p>El Gobierno Nacional determinar&aacute; la estructura de esta nueva Direcci&oacute;n, dentro de los sesenta (60) d&iacute;as siguientes a la vigencia de esta ley.'</p> </td></tr></tbody>";
var z=document.getElementById('Table184').rows[0];
if (z==null) {
	var x=document.getElementById('Table184').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table184').style.display = "block";
	}
else {
	document.getElementById('Table184').deleteRow(0);
	document.getElementById('Table184').style.display = "none";
	}
}
function insRow185()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia <A href='c-404_2003.htm#1' >C-404-03</A> de 22 de mayo de 2003, Magistrado Ponente Dr. Alvaro Tafur Galvis, la Corte Constitucional nuevamene se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo.</p><p>- Mediante Sentencia <A href='c-1066_2001.htm#1' >C-1066-01</A> de 10 de octubre de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis, la Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por carencia actual del objeto.</p><p>Establece la Corte: 'En este caso, la derogaci&oacute;n de los art&iacute;culos 71 y 80 de la Ley 488 de 1998 por los art&iacute;culos <A href='ley_0633_2000.htm#42' >42</A> y <A href='ley_0633_2000.htm#53' >53</A> de la Ley 633 de 2000, respectivamente, es clara y contundente, por lo cual no hay lugar a mayores comentarios.'. </p> </td></tr></tbody>";
var z=document.getElementById('Table185').rows[0];
if (z==null) {
	var x=document.getElementById('Table185').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table185').style.display = "block";
	}
else {
	document.getElementById('Table185').deleteRow(0);
	document.getElementById('Table185').style.display = "none";
	}
}
function insRow186()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 81. Cr&eacute;ase en la Direcci&oacute;n de Impuestos y Aduanas Nacionales, la Oficina Nacional de Polic&iacute;a Fiscal y Aduanera, como un aparato armado que adem&aacute;s de soportar las funciones propias de investigaci&oacute;n y determinaci&oacute;n de acuerdo con las competencias propias de fiscalizaci&oacute;n que le asigna la Ley a la entidad, ejercer&aacute; funciones de polic&iacute;a judicial. </p><p>Para efectos de proveer el personal necesario que integrar&aacute; la polic&iacute;a fiscal y aduanera, la Direcci&oacute;n General de la Polic&iacute;a Nacional, deber&aacute; asignar un m&iacute;nimo de mil (1.000) efectivos de su planta de personal en condiciones de disponibilidad permanente y continua, con el fin de soportar los operativos de control tributario y aduanero que realice la Direcci&oacute;n de Impuestos y Aduanas Nacionales en el territorio nacional. </p><p>La fuerza aqu&iacute; indicada deber&aacute; realizar sus labores de apoyo y soporte, bajo la m&aacute;s estricta coordinaci&oacute;n y supervisi&oacute;n de la Direcci&oacute;n de Impuestos y Aduanas Nacionales y deber&aacute; empezar a operar dentro del mes siguiente a la fecha de entrada en vigencia de la presente Ley. </p><p><span class='b_aj'>PARAGRAFO.</span> La polic&iacute;a fiscal y aduanera ejercer&aacute; sus funciones de polic&iacute;a judicial en coordinaci&oacute;n con la Fiscal&iacute;a General de la Naci&oacute;n.' . </p> </td></tr></tbody>";
var z=document.getElementById('Table186').rows[0];
if (z==null) {
	var x=document.getElementById('Table186').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table186').style.display = "block";
	}
else {
	document.getElementById('Table186').deleteRow(0);
	document.getElementById('Table186').style.display = "none";
	}
}
function insRow187()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0075009_2000.htm#1' >75009</A> de 2000</p> </td></tr></tbody>";
var z=document.getElementById('Table187').rows[0];
if (z==null) {
	var x=document.getElementById('Table187').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table187').style.display = "block";
	}
else {
	document.getElementById('Table187').deleteRow(0);
	document.getElementById('Table187').style.display = "none";
	}
}
function insRow188()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Inciso 1o. modificado por el art&iacute;culo <A href='ley_0863_2003.htm#35' >35</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table188').rows[0];
if (z==null) {
	var x=document.getElementById('Table188').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table188').style.display = "block";
	}
else {
	document.getElementById('Table188').deleteRow(0);
	document.getElementById('Table188').style.display = "none";
	}
}
function insRow189()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original del Primer Inciso del Art&iacute;culo 86 de la Ley 488 de 1998:</span></p><p>Los valores absolutos expresados en moneda nacional en las normas relativas a los impuestos sobre la renta y complementarios, y sobre las ventas, se reajustar&aacute;n anual y acumulativamente en el cien por ciento (100%) del incremento porcentual del &iacute;ndice de precios al consumidor para empleados, que corresponde elaborar al Departamento Administrativo Nacional de Estad&iacute;stica, en el per&iacute;odo comprendido entre el primero (1o.) de octubre del a&ntilde;o anterior al gravable y la misma fecha del a&ntilde;o inmediatamente anterior a este.</p> </td></tr></tbody>";
var z=document.getElementById('Table189').rows[0];
if (z==null) {
	var x=document.getElementById('Table189').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table189').style.display = "block";
	}
else {
	document.getElementById('Table189').deleteRow(0);
	document.getElementById('Table189').style.display = "none";
	}
}
function insRow190()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-981_2005.htm#1' >C-981-05</A> de 26 de septiembre de 2005, Magistrada Ponente Dra. Clara In&eacute;s Vargas Hern&aacute;ndez, &uacute;nicamente en cuanto que la materia regulada en esta disposici&oacute;n no est&aacute; sujeta a reserva de ley estatutaria.</p> </td></tr></tbody>";
var z=document.getElementById('Table190').rows[0];
if (z==null) {
	var x=document.getElementById('Table190').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table190').style.display = "block";
	}
else {
	document.getElementById('Table190').deleteRow(0);
	document.getElementById('Table190').style.display = "none";
	}
}
function insRow191()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Destaca el editor lo dispuesto por el Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. 19360 de 9 de diciembre de 2013, C.P. Dra. Carmen Teresa Ortiz de Rodr&iacute;guez.</p><p><span class='i_aj'>'La inexequibilidad parcial del art&iacute;culo &#160;<A href='ley_0633_2000.htm#99' >99</A> &#160;de la Ley 633 de 2000, tiene como efecto que recobre vigencia el art&iacute;culo <A href='ley_0383_1997.htm#54' >54</A> de la Ley 383 de 1997 con la modificaci&oacute;n introducida por la Ley 488 de 1998. En dicho sentido, &#160;el procedimiento que debe seguirse para la ejecuci&oacute;n de las obligaciones en comento es el establecido en el Estatuto Tributario, por cuanto la referencia que hace al libro V de ese ordenamiento comprende la normativa referida al cobro coactivo. '</span> .</p> </td></tr></tbody>";
var z=document.getElementById('Table191').rows[0];
if (z==null) {
	var x=document.getElementById('Table191').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table191').style.display = "block";
	}
else {
	document.getElementById('Table191').deleteRow(0);
	document.getElementById('Table191').style.display = "none";
	}
}
function insRow192()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo <A href='ley_0633_2000.htm#99' >99</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table192').rows[0];
if (z==null) {
	var x=document.getElementById('Table192').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table192').style.display = "block";
	}
else {
	document.getElementById('Table192').deleteRow(0);
	document.getElementById('Table192').style.display = "none";
	}
}
function insRow193()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 99 de la Ley 633 de 2000 declarado EXEQUIBLE, salvo los apartes tachados que fueron declarados INEXEQUIBLES, por la Corte Constitucional mediante Sentencia <A href='c-992_2001.htm#1' >C-992-01</A> de 19 de septiembre de 2001, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p><p>En la misma Sentencia la Corte Constitucional &#160;declar&oacute; est&eacute;se a lo resuelto en la Sentencia <A href='c-809_2001.htm#1' >C-809-01</A>. Expresa la corte en las consideraciones: 'La Corte, en Sentencia C-809-01 de 2001, M.P. Clara In&eacute;s Vargas Hern&aacute;ndez, se pronunci&oacute; en relaci&oacute;n con la ley demandada, por el mismo cargo que ahora se estudia, respecto de los siguientes de los art&iacute;culos acusados: Art&iacute;culos 37, 97 a 130 y 132 a 134. Dichos art&iacute;culos fueron declarados exequibles <span class='i_aj'>'en relaci&oacute;n con los cargos de &iacute;ndole formal analizados en esta providencia'</span> y por consiguiente sobre ellos ha operado el fen&oacute;meno de la cosa juzgada Constitucional.' </p> </td></tr></tbody>";
var z=document.getElementById('Table193').rows[0];
if (z==null) {
	var x=document.getElementById('Table193').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table193').style.display = "block";
	}
else {
	document.getElementById('Table193').deleteRow(0);
	document.getElementById('Table193').style.display = "none";
	}
}
function insRow194()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1066 de 2006; Art. <A href='ley_1066_2006.htm#5' >5</A> Par. 3o. </p><p>Decreto &Uacute;nico 1068 de 2015; T&iacute;tulo <A href='decreto_1068_2015.htm#T&Iacute;TULO 2.12.6' >2.12.6</A> &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table194').rows[0];
if (z==null) {
	var x=document.getElementById('Table194').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table194').style.display = "block";
	}
else {
	document.getElementById('Table194').deleteRow(0);
	document.getElementById('Table194').style.display = "none";
	}
}
function insRow195()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 91. NORMAS APLICABLES A LA RECAUDACION Y ADMINISTRACION DE CONTRIBUCIONES Y APORTES A LA NOMINA. </p><p>El art&iacute;culo <A href='ley_0383_1997.htm#54' >54</A> de la Ley 383 de 1997, quedar&aacute; as&iacute;: </p><p>'El Instituto Colombiano de Bienestar Familiar, el Servicio Nacional de Aprendizaje, las Cajas de Compensaci&oacute;n Familiar, el Instituto de Seguros Sociales, la Escuela Superior de Administraci&oacute;n P&uacute;blica, la Superintendencia Nacional de Salud, la Superintendencia Bancaria y el Ministerio de Trabajo y Seguridad Social, tendr&aacute;n amplias facultades de fiscalizaci&oacute;n y control frente a las contribuciones y aportes inherentes a la n&oacute;mina que les correspondan respectivamente, de acuerdo con sus actuales competencias y conforme con aquellas normas del Libro V del Estatuto Tributario Nacional que sean compatibles con el ejercicio de sus funciones. </p><p>El Gobierno Nacional, al reglamentar la presente disposici&oacute;n, deber&aacute; armonizar las normas del Libro V del Estatuto Tributario Nacional con las particulares caracter&iacute;sticas que tienen los distintos subsistemas que integran el Sistema de Seguridad Social Integral; la naturaleza que tienen las contribuciones y aportes inherentes a la n&oacute;mina, y la &iacute;ndole y capacidad operativa que tienen las entidades que los administran. Con base en estas consideraciones, el Gobierno Nacional establecer&aacute; el marco de las competencias para ejercer las funciones en materia de control al cumplimiento de las obligaciones que la Ley establece en materia de aportes parafiscales. </p><p>Dentro de los seis (6) meses siguientes a la entrada en vigencia de la presente disposici&oacute;n, el Gobierno Nacional pondr&aacute; en operaci&oacute;n el Registro Unico de Aportantes al Sistema de Seguridad Nacional Integral. Dicho registro se conformar&aacute; con base en la informaci&oacute;n que sobre sus aportantes deber&aacute;n mantener actualizada las distintas entidades administrativas de riesgos, y cuyas especificaciones t&eacute;cnicas ser&aacute;n establecidas por los &oacute;rganos de control del sistema. Este Registro Unico de Aportes deber&aacute; contar con la informaci&oacute;n completa, confiable y oportuna sobre los aportantes, afiliados y beneficiarios al sistema, de tal manera que se convierta en una herramienta para el control del cumplimiento de las obligaciones que la ley establece en materia de seguridad social y para la adecuada prestaci&oacute;n de los servicios y reconocimiento de los derechos que el mismo contempla. </p> </td></tr></tbody>";
var z=document.getElementById('Table195').rows[0];
if (z==null) {
	var x=document.getElementById('Table195').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table195').style.display = "block";
	}
else {
	document.getElementById('Table195').deleteRow(0);
	document.getElementById('Table195').style.display = "none";
	}
}
function insRow196()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- En criterio del editor, para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto en el art&iacute;culo <A href='ley_1565_2012.htm#5' >5</A> Lit. a) de la Ley 1565 de 2012, 'por medio de la cual se dictan disposiciones y se fijan incentivos para el retorno de los colombianos residentes en el extranjero', publicada en el Diario Oficial No. 48.508 de 31 de julio de 2012.</p><p>(Por favor remitirse a la norma que se transcribe a continuaci&oacute;n para comprobar la vigencia del texto original:) </p><p>'ART&Iacute;CULO <A href='ley_1565_2012.htm#5' >5</A>o. <span class='i_aj'>INCENTIVOS TRIBUTARIOS. </span>Los que se acojan y cumplan con los requisitos se&ntilde;alados en el art&iacute;culo <A href='ley_1565_2012.htm#2' >2</A>o, <U>quedar&aacute;n exentos del pago de todo tributo y de los derechos de importaci&oacute;n</U> que graven el ingreso al pa&iacute;s de los siguientes bienes:</p><p>a) Menaje de casa hasta dos mil cuatrocientas Unidades de Valor Tributario (2.400 UVT);</p><p>(...)'. &lt;Subraya el editor&gt;</p> </td></tr></tbody>";
var z=document.getElementById('Table196').rows[0];
if (z==null) {
	var x=document.getElementById('Table196').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table196').style.display = "block";
	}
else {
	document.getElementById('Table196').deleteRow(0);
	document.getElementById('Table196').style.display = "none";
	}
}
function insRow197()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1565 de 2012; Art. <A href='ley_1565_2012.htm#5' >5</A> </p> </td></tr></tbody>";
var z=document.getElementById('Table197').rows[0];
if (z==null) {
	var x=document.getElementById('Table197').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table197').style.display = "block";
	}
else {
	document.getElementById('Table197').deleteRow(0);
	document.getElementById('Table197').style.display = "none";
	}
}
function insRow198()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto Aduanero DIAN <A href='concepto_aduanero_dian_0000062_2000.htm#1' >62</A> de 2000</p><p>Concepto Aduanero DIAN <A href='concepto_aduanero_dian_0000058_2000.htm#1' >58</A> de 2000</p><p>Concepto Aduanero DIAN <A href='concepto_tributario_dian_0000156_1999.htm#1' >156</A> de 1999</p> </td></tr></tbody>";
var z=document.getElementById('Table198').rows[0];
if (z==null) {
	var x=document.getElementById('Table198').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table198').style.display = "block";
	}
else {
	document.getElementById('Table198').deleteRow(0);
	document.getElementById('Table198').style.display = "none";
	}
}
function insRow199()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_1074_1999.htm#1' >1074</A> de 1999 </p> </td></tr></tbody>";
var z=document.getElementById('Table199').rows[0];
if (z==null) {
	var x=document.getElementById('Table199').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table199').style.display = "block";
	}
else {
	document.getElementById('Table199').deleteRow(0);
	document.getElementById('Table199').style.display = "none";
	}
}
function insRow200()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0029008_2005.htm#1' >29008</A> de 2005</p> </td></tr></tbody>";
var z=document.getElementById('Table200').rows[0];
if (z==null) {
	var x=document.getElementById('Table200').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table200').style.display = "block";
	}
else {
	document.getElementById('Table200').deleteRow(0);
	document.getElementById('Table200').style.display = "none";
	}
}
function insRow201()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-981_2005.htm#1' >C-981-05</A> de 26 de septiembre de 2005, Magistrada Ponente Dra. Clara In&eacute;s Vargas Hern&aacute;ndez, &uacute;nicamente en cuanto que la materia regulada en esta disposici&oacute;n no est&aacute; sujeta a reserva de ley estatutaria.</p> </td></tr></tbody>";
var z=document.getElementById('Table201').rows[0];
if (z==null) {
	var x=document.getElementById('Table201').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table201').style.display = "block";
	}
else {
	document.getElementById('Table201').deleteRow(0);
	document.getElementById('Table201').style.display = "none";
	}
}
function insRow202()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-816_1999.htm#1' >C-816-99</A> del 20 de octubre de 1999, Magistrado Ponente Dr. Jos&eacute; Gregorio Hern&aacute;ndez. </p> </td></tr></tbody>";
var z=document.getElementById('Table202').rows[0];
if (z==null) {
	var x=document.getElementById('Table202').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table202').style.display = "block";
	}
else {
	document.getElementById('Table202').deleteRow(0);
	document.getElementById('Table202').style.display = "none";
	}
}
function insRow203()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 96. Facultad para fijar tasas para los procedimientos de Propiedad Industrial y el Sistema Nacional de Normalizaci&oacute;n, Certificaci&oacute;n y Metrolog&iacute;a y para los procedimientos relativos a las actividades propias del Instituto Nacional de Vigilancia de Medicamentos y Alimentos -Invima-. </p><p>El art&iacute;culo <A href='ley_0006_1992.htm#119' >119</A> de la Ley 6a. de 1992 quedar&aacute; as&iacute;: </p><p>'Art&iacute;culo 119. Facultad para fijar tasas para los procedimientos de Propiedad Industrial y el Sistema Nacional de Normalizaci&oacute;n, Certificaci&oacute;n y Metrolog&iacute;a y para los procedimientos relativos a las actividades propias del Instituto Nacional de Vigilancia de Medicamentos y Alimentos -Invima-. El Gobierno Nacional fijar&aacute; las tasas para la tramitaci&oacute;n de los procedimientos relacionados con la propiedad industrial al estado de la t&eacute;cnica y al sistema nacional de normalizaci&oacute;n, certificaci&oacute;n y metrolog&iacute;a y a las actividades propias del -Invima- relacionadas con el control, inspecci&oacute;n y vigilancia de los medicamentos, alimentos, cosm&eacute;ticos, productos varios e insumos. </p><p>En todo caso, el ajuste anual de las tasas fijadas en la forma establecida en este art&iacute;culo, no podr&aacute; exceder el porcentaje en que var&iacute;e el &iacute;ndice de precios al consumidor, nivel ingresos medios, fijado por el Departamento Administrativo Nacional de Estad&iacute;stica -DANE-. </p><p>PARAGRAFO. Las tasas que se fijen en ejercicio de lo dispuesto en el presente art&iacute;culo no tendr&aacute;n efecto retroactivo.' </p> </td></tr></tbody>";
var z=document.getElementById('Table203').rows[0];
if (z==null) {
	var x=document.getElementById('Table203').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table203').style.display = "block";
	}
else {
	document.getElementById('Table203').deleteRow(0);
	document.getElementById('Table203').style.display = "none";
	}
}
function insRow204()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Sala de Consulta y Servicio Civil, Expediente No. 11001-03-06-000-2023-00094-00(<A href='11001-03-06-000-2023-00094-00(2502).htm#0' >2502</A>) de 10 de octubre de 2023, C.P. Dr. &Oacute;scar Dar&iacute;o Amaya Navas.</p> </td></tr></tbody>";
var z=document.getElementById('Table204').rows[0];
if (z==null) {
	var x=document.getElementById('Table204').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table204').style.display = "block";
	}
else {
	document.getElementById('Table204').deleteRow(0);
	document.getElementById('Table204').style.display = "none";
	}
}
function insRow205()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- No derogado expresamente por planes de desarrollo posteriores.</p><p>- Art&iacute;culo modificado por el art&iacute;culo <A href='ley_1955_2019.htm#76' >76</A> de la Ley 1955 de 2019, 'por el cual se expide el Plan Nacional de Desarrollo 2018-2022. 'Pacto por Colombia, Pacto por la Equidad'', publicada en el Diario Oficial No. 50.964 de 25 de mayo 2019.</p><p>El editor destaca la temporalidad de cuatro a&ntilde;os de los planes de desarrollo, seg&uacute;n puede deducirse de lo establecido por la Constituci&oacute;n Pol&iacute;tica en sus art&iacute;culos <A href='constitucion_politica_1991.htm#339' >339</A>, <A href='constitucion_politica_1991.htm#340' >340</A>, <A href='constitucion_politica_1991.htm#341' >341</A> y <A href='constitucion_politica_1991.htm#342' >342</A>, y por la Ley 152 de 1994 en los art&iacute;culos 13, 14 y 25. &#160;&#160;&#160;&#160;</p><p>- En criterio del editor para la adem&aacute;s de las entidades exceptuadas para el pago de la tasa establecida en este art&iacute;culo debe tenerse en cuenta lo dispuesto en el inciso 2o. del art&iacute;culo 22 de la Ley 1797 de 2016, 'por la cual se dictan disposiciones que regulan la operaci&oacute;n del Sistema General de Seguridad Social en Salud y se dictan otras disposiciones', publicada en el Diario Oficial No. 49.933 de 13 de julio de 2016.</p><p>(Por favor remitirse a la norma original para comprobar la vigencia del texto que se transcribe a continuaci&oacute;n:) </p><p><span class='i_aj'>'ART&Iacute;CULO 22. DE LA PARTICIPACI&Oacute;N DE LOS TRABAJADORES DENTRO DE LAS JUNTAS DIRECTIVAS DE LAS EMPRESAS SOCIALES DEL ESTADO. (...)</span></p><p><span class='i_aj'>A partir de la vigencia de la presente ley, las Empresas Sociales del Estado y las Instituciones Prestadoras de Servicios de Salud acreditadas, de conformidad con el Decreto 903 de 2014, quedar&aacute;n exoneradas del pago de la tasa de que trata el art&iacute;culo 98 de la Ley 488 de 1995, mientras se mantenga dicha acreditaci&oacute;n.'</span></p> </td></tr></tbody>";
var z=document.getElementById('Table205').rows[0];
if (z==null) {
	var x=document.getElementById('Table205').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table205').style.display = "block";
	}
else {
	document.getElementById('Table205').deleteRow(0);
	document.getElementById('Table205').style.display = "none";
	}
}
function insRow206()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-731_2000.htm#1' >C-731-00</A> de 21 de junio de 2000, Magistrado Ponente Dr. Antonio Barrera Carbonell.</p> </td></tr></tbody>";
var z=document.getElementById('Table206').rows[0];
if (z==null) {
	var x=document.getElementById('Table206').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table206').style.display = "block";
	}
else {
	document.getElementById('Table206').deleteRow(0);
	document.getElementById('Table206').style.display = "none";
	}
}
function insRow207()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 98. &lt;Ver Notas de Vigencia&gt; Las entidades de derecho p&uacute;blico o privadas y las entidades sin &aacute;nimo de lucro, con excepci&oacute;n de las beneficencias y loter&iacute;as, cuya inspecci&oacute;n y vigilancia corresponda a la Superintendencia Nacional de Salud, cancelar&aacute;n una tasa anual destinada a garantizar el cumplimiento o desarrollo de las funciones propias de la Superintendencia respecto de tales entidades. </p><p>De acuerdo con el inciso segundo del art&iacute;culo <A href='constitucion_politica_1991.htm#338' >338</A> de la Constituci&oacute;n Pol&iacute;tica el Gobierno Nacional fijar&aacute; la tarifa de la tasa de acuerdo con los siguientes sistemas y m&eacute;todos: </p><p>a) La tasa incluir&aacute; el valor por el servicio prestado. El Gobierno Nacional, teniendo en cuenta los costos de supervisi&oacute;n y control, definir&aacute; anualmente las bases sobre las cuales se har&aacute; el c&aacute;lculo de dicha tasa; </p><p>b) El c&aacute;lculo de la tasa incluir&aacute; la evaluaci&oacute;n de factores sociales, econ&oacute;micos y geogr&aacute;ficos que incidan en las entidades sujetas al control de la Superintendencia de Salud. </p><p>Con fundamento en las anteriores reglas, el Gobierno Nacional aplicar&aacute; el siguiente m&eacute;todo en la definici&oacute;n de costos, sobre cuya base se fijar&aacute; el monto tarifario de la tasa que se crea por la presente norma: </p><p>a) A cada uno de los factores que incidan en la determinaci&oacute;n de la tasa se le asignar&aacute; un coeficiente que permita medir el costo beneficio; </p><p>b) Los coeficientes se determinar&aacute;n teniendo en cuenta la ubicaci&oacute;n geogr&aacute;fica y las condiciones socio-econ&oacute;micas de la poblaci&oacute;n; </p><p>c) Los factores variables y coeficientes ser&aacute;n sintetizados en una f&oacute;rmula matem&aacute;tica que permita el c&aacute;lculo y determinaci&oacute;n de la tasa que corresponda, por parte del Gobierno Nacional. </p><p>La tasa a que se refiere el presente art&iacute;culo se aplicar&aacute; a partir del primero de enero de 1999. </p> </td></tr></tbody>";
var z=document.getElementById('Table207').rows[0];
if (z==null) {
	var x=document.getElementById('Table207').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table207').style.display = "block";
	}
else {
	document.getElementById('Table207').deleteRow(0);
	document.getElementById('Table207').style.display = "none";
	}
}
function insRow208()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el par&aacute;grafo 2 del art&iacute;culo <A href='ley_0681_2001.htm#1' >1</A> de la Ley 681 de 2001, publicada en el Diario Oficial No. 44.515, de 10 de agosto de 2001.</p> </td></tr></tbody>";
var z=document.getElementById('Table208').rows[0];
if (z==null) {
	var x=document.getElementById('Table208').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table208').style.display = "block";
	}
else {
	document.getElementById('Table208').deleteRow(0);
	document.getElementById('Table208').style.display = "none";
	}
}
function insRow209()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado EXEQUIBLE, excepto el par&aacute;grafo que fu&eacute; declarado INEXEQUIBLE, por la Corte Constitucional mediante Sentencia <A href='c-269_2000.htm#1' >C-269-00</A> del 8 de marzo de 2000, Magistrado Ponente Dr. Alvaro Tafur Galvis. </p> </td></tr></tbody>";
var z=document.getElementById('Table209').rows[0];
if (z==null) {
	var x=document.getElementById('Table209').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table209').style.display = "block";
	}
else {
	document.getElementById('Table209').deleteRow(0);
	document.getElementById('Table209').style.display = "none";
	}
}
function insRow210()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>Los gobernadores de los departamentos fronterizos, previo visto bueno del Ministerio de Minas y Energ&iacute;a podr&aacute;n celebrar contratos de concesi&oacute;n con Ecopetrol, que tengan por objeto la distribuci&oacute;n de combustibles derivados del petr&oacute;leo, importados del pa&iacute;s vecino, para consumo en las zonas de fronteras y unidades especiales de desarrollo fronterizo que sean determinadas por decreto expedido por el Gobierno Nacional. </p><p>Los combustibles de que trata el presente art&iacute;culo deber&aacute;n cumplir con las especificaciones de calidad establecidas por la autoridad competente y estar&aacute;n exentas de aranceles e impuestos de importaci&oacute;n, valor agregado IVA y el impuesto global de la gasolina. </p><p><span class='b_aj'>PARAGRAFO.</span> &lt;Par&aacute;grafo declarado INEXEQUIBLE&gt; El Gobierno Nacional reglamentar&aacute; la materia antes de noventa (90) d&iacute;as. </p> </td></tr></tbody>";
var z=document.getElementById('Table210').rows[0];
if (z==null) {
	var x=document.getElementById('Table210').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table210').style.display = "block";
	}
else {
	document.getElementById('Table210').deleteRow(0);
	document.getElementById('Table210').style.display = "none";
	}
}
function insRow211()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_10201_2026.htm#0' >10201</A> de 2026</p> </td></tr></tbody>";
var z=document.getElementById('Table211').rows[0];
if (z==null) {
	var x=document.getElementById('Table211').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table211').style.display = "block";
	}
else {
	document.getElementById('Table211').deleteRow(0);
	document.getElementById('Table211').style.display = "none";
	}
}
function insRow212()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Aparte subrayado declarado EXEQUIBLE, por el cargo analizado, por la Corte Constitucional mediante Sentencia <A href='c-432_2003.htm#1' >C-432-03</A> de 27 de mayo de 2003, Magistrado Ponente Dr. Jaime Ara&uacute;jo Renter&iacute;a.</p> </td></tr></tbody>";
var z=document.getElementById('Table212').rows[0];
if (z==null) {
	var x=document.getElementById('Table212').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table212').style.display = "block";
	}
else {
	document.getElementById('Table212').deleteRow(0);
	document.getElementById('Table212').style.display = "none";
	}
}
function insRow213()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-210_2000.htm#1' >C-210-00</A> de 1o. de marzo de 2000, Magistrado Ponente Dr. Fabio Mor&oacute;n D&iacute;az.</p> </td></tr></tbody>";
var z=document.getElementById('Table213').rows[0];
if (z==null) {
	var x=document.getElementById('Table213').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table213').style.display = "block";
	}
else {
	document.getElementById('Table213').deleteRow(0);
	document.getElementById('Table213').style.display = "none";
	}
}
function insRow214()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2002-01175-01(15292).htm#1' >15292</A> de 8 de febrero de 2007, C.P. Dra. Maria Ines Ortiz Barbosa</p> </td></tr></tbody>";
var z=document.getElementById('Table214').rows[0];
if (z==null) {
	var x=document.getElementById('Table214').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table214').style.display = "block";
	}
else {
	document.getElementById('Table214').deleteRow(0);
	document.getElementById('Table214').style.display = "none";
	}
}
function insRow215()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='05001-23-31-000-2002-04431-01(16042).htm#1' >16042</A> de 3 de abril de 2008, C.P. Dra. Mar&iacute;a In&eacute;s Ort&iacute;z Barbosa.</p><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='50001-23-31-000-2002-00198-02(15770).htm#1' >15770</A> de 21 de noviembre de 2007, C.P. Dra. Maria Ines Ortiz Barbosa</p><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2002-01175-01(15292).htm#1' >15292</A> de 8 de febrero de 2007, C.P. Dr. Maria Ines Ortiz Barbosa</p><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2000-01126-01(14968).htm#1' >14968</A> de 25 de septiembre de 2006, C.P. Dra. Maria Ines Ortiz Barbosa</p><p>- Consejo de Estado Secci&oacute;n Cuarta, Expediente No. <A href='76001-23-25-000-2000-01254-01(14488).htm#1' >14488</A> de 22 de septiembre de 2005, C.P. Dra. Maria Ines Ortiz Barbosa</p> </td></tr></tbody>";
var z=document.getElementById('Table215').rows[0];
if (z==null) {
	var x=document.getElementById('Table215').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table215').style.display = "block";
	}
else {
	document.getElementById('Table215').deleteRow(0);
	document.getElementById('Table215').style.display = "none";
	}
}
function insRow216()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0060501_2004.htm#1' >60501</A> de 2004</p><p>Concepto DIAN <A href='concepto_tributario_dian_0122445_2000.htm#1' >122445</A> de 2000</p><p>Concepto DIAN <A href='concepto_tributario_dian_0021523_1999.htm#1' >21523</A> de 1999</p> </td></tr></tbody>";
var z=document.getElementById('Table216').rows[0];
if (z==null) {
	var x=document.getElementById('Table216').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table216').style.display = "block";
	}
else {
	document.getElementById('Table216').deleteRow(0);
	document.getElementById('Table216').style.display = "none";
	}
}
function insRow217()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto 2685 de 1999; Art. <A href='decreto_2685_1999.htm#459' >459</A>; Art. <A href='decreto_2685_1999.htm#460' >460</A>; Art. <A href='decreto_2685_1999.htm#461' >461</A>; Art. <A href='decreto_2685_1999.htm#462' >462</A>; Art. <A href='decreto_2685_1999.htm#463' >463</A>; Art. <A href='decreto_2685_1999.htm#464' >464</A>; Art. <A href='decreto_2685_1999.htm#465' >465</A>; Art. <A href='decreto_2685_1999.htm#466' >466</A>; Art. <A href='decreto_2685_1999.htm#467' >467</A>; Art. <A href='decreto_2685_1999.htm#468' >468</A></p><p>Decerto <A href='decreto_0393_1999.htm#1' >393</A> de 1999 &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table217').rows[0];
if (z==null) {
	var x=document.getElementById('Table217').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table217').style.display = "block";
	}
else {
	document.getElementById('Table217').deleteRow(0);
	document.getElementById('Table217').style.display = "none";
	}
}
function insRow218()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_27670_2008.htm#1' >27670</A> de 2008 &#160;</p><p>Concepto Aduanero DIAN <A href='concepto_aduanero_dian_0000113_2001.htm#1' >113</A> de 2001</p><p>Concepto Aduanero DIAN <A href='concepto_aduanero_dian_0000058_1999.htm#1' >58</A> de 1999 &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table218').rows[0];
if (z==null) {
	var x=document.getElementById('Table218').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table218').style.display = "block";
	}
else {
	document.getElementById('Table218').deleteRow(0);
	document.getElementById('Table218').style.display = "none";
	}
}
function insRow219()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_3342_2007.htm#1' >3342</A> de 2007</p><p>Concepto DIAN <A href='concepto_tributario_dian_0013765_2004.htm#1' >13765</A> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table219').rows[0];
if (z==null) {
	var x=document.getElementById('Table219').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table219').style.display = "block";
	}
else {
	document.getElementById('Table219').deleteRow(0);
	document.getElementById('Table219').style.display = "none";
	}
}
function insRow220()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo 1 de la Ley 2093 de 2021, 'por medio de la cual se modifican las Leyes <A href='ley_0488_1998.htm#INICIO' >488</A> de 1998 y <A href='ley_0788_2002.htm#INICIO' >788</A> de 2002', publicada en el Diario Oficial No. 51.720 de 29 de junio de 2021.</p> </td></tr></tbody>";
var z=document.getElementById('Table220').rows[0];
if (z==null) {
	var x=document.getElementById('Table220').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table220').style.display = "block";
	}
else {
	document.getElementById('Table220').deleteRow(0);
	document.getElementById('Table220').style.display = "none";
	}
}
function insRow221()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Apartes subrayados declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-1175_2001.htm#1' >C-1175-01</A> de 8 de noviembre de 2001, Magistrado Ponente Dr. Manuel Jos&eacute; Cepeda Espinosa.</p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-894_1999.htm#1' >C-894-99</A> del 10 de noviembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz, 'Pero exclusivamente por los cargos estudiados en la Sentencia'. </p> </td></tr></tbody>";
var z=document.getElementById('Table221').rows[0];
if (z==null) {
	var x=document.getElementById('Table221').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table221').style.display = "block";
	}
else {
	document.getElementById('Table221').deleteRow(0);
	document.getElementById('Table221').style.display = "none";
	}
}
function insRow222()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 863 de 2003; Art. <A href='ley_0863_2003.htm#69' >69</A></p><p>Ley 812 de 2003; Art. <A href='ley_0812_2003.htm#8' >8</A>, Numeral 3 Punto B</p><p>Decreto <A href='decreto_3558_2004.htm#1' >3558</A> de 2004</p><p>Decreto <A href='decreto_3283_2004.htm#1' >3283</A> de 2004</p><p>Decreto <A href='decreto_2653_1998.htm#1' >2653</A> de 1998</p> </td></tr></tbody>";
var z=document.getElementById('Table222').rows[0];
if (z==null) {
	var x=document.getElementById('Table222').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table222').style.display = "block";
	}
else {
	document.getElementById('Table222').deleteRow(0);
	document.getElementById('Table222').style.display = "none";
	}
}
function insRow223()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Corte Constitucional, Sentencia <A href='c-533_2005.htm#1' >C-533-05</A> de 24 de mayo de 2005, Magistrado Ponente Dr. &Aacute;lvaro Tafur Galvis.</p> </td></tr></tbody>";
var z=document.getElementById('Table223').rows[0];
if (z==null) {
	var x=document.getElementById('Table223').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table223').style.display = "block";
	}
else {
	document.getElementById('Table223').deleteRow(0);
	document.getElementById('Table223').style.display = "none";
	}
}
function insRow224()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_57199_2012.htm#inicio' >57199</A> de 2012 &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table224').rows[0];
if (z==null) {
	var x=document.getElementById('Table224').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table224').style.display = "block";
	}
else {
	document.getElementById('Table224').deleteRow(0);
	document.getElementById('Table224').style.display = "none";
	}
}
function insRow225()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 117. Autor&iacute;zase a los <U>municipios</U>, <U>distritos</U> y departamentos, para adoptar la sobretasa a la gasolina motor extra y corriente, en las condiciones establecidas en la presente ley. </p><p>&lt;Ver Notas del Editor&gt; Cr&eacute;ase como contribuci&oacute;n nacional la sobretasa al ACPM. La sobretasa al ACPM ser&aacute; del seis por ciento (6%). Ser&aacute; cobrada por la Naci&oacute;n y distribuida en un cincuenta por ciento (50%) para el mantenimiento de la red vial nacional y otro cincuenta por ciento (50%) para los departamentos incluido el Distrito Capital con destino al mantenimiento de la red vial. La base gravable, el hecho generador, la declaraci&oacute;n, el pago, la causaci&oacute;n y los otros aspectos t&eacute;cnicos ser&aacute;n iguales a los de la sobretasa de la gasolina. </p> </td></tr></tbody>";
var z=document.getElementById('Table225').rows[0];
if (z==null) {
	var x=document.getElementById('Table225').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table225').style.display = "block";
	}
else {
	document.getElementById('Table225').deleteRow(0);
	document.getElementById('Table225').style.display = "none";
	}
}
function insRow226()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo adicionado por el art&iacute;culo <A href='ley_0681_2001.htm#3' >3</A> de la Ley 681 de 2001, publicada en el Diario Oficial No. 44.515, de 10 de agosto de 2001. </p> </td></tr></tbody>";
var z=document.getElementById('Table226').rows[0];
if (z==null) {
	var x=document.getElementById('Table226').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table226').style.display = "block";
	}
else {
	document.getElementById('Table226').deleteRow(0);
	document.getElementById('Table226').style.display = "none";
	}
}
function insRow227()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_1891_2009.htm#1' >1891</A> de 2009 &#160;</p><p>Decreto <A href='decreto_3802_2007.htm#1' >3802</A> de 2007</p><p>Decreto <A href='decreto_4335_2004.htm#1' >4335</A> de 2004</p> </td></tr></tbody>";
var z=document.getElementById('Table227').rows[0];
if (z==null) {
	var x=document.getElementById('Table227').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table227').style.display = "block";
	}
else {
	document.getElementById('Table227').deleteRow(0);
	document.getElementById('Table227').style.display = "none";
	}
}
function insRow228()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Apartes subrayados declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-1175_2001.htm#1' >C-1175-01</A> de 8 de noviembre de 2001, Magistrado Ponente Dr. Manuel Jos&eacute; Cepeda Espinosa.</p> </td></tr></tbody>";
var z=document.getElementById('Table228').rows[0];
if (z==null) {
	var x=document.getElementById('Table228').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table228').style.display = "block";
	}
else {
	document.getElementById('Table228').deleteRow(0);
	document.getElementById('Table228').style.display = "none";
	}
}
function insRow229()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-27-000-2010-00065-01(19161).htm#inicio' >19161</A> de 6 de marzo de 2014, C.P. Dra. Martha Teresa Brice&ntilde;o de Valencia.</p><p><span class='i_aj'>'La Sala no comparte la interpretaci&oacute;n realizada por la DIAN y avalada por el a quo, en cuanto a que no es aceptable como costo el impuesto global y la sobretasa a la gasolina, por estar su cobro solamente en cabeza de los productores e importadores y no ser deducible del impuesto sobre la renta, seg&uacute;n el art&iacute;culo <A href='estatuto_tributario.htm#115' >115</A> del Estatuto Tributario, por las siguientes razones: (...) '</span></p> </td></tr></tbody>";
var z=document.getElementById('Table229').rows[0];
if (z==null) {
	var x=document.getElementById('Table229').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table229').style.display = "block";
	}
else {
	document.getElementById('Table229').deleteRow(0);
	document.getElementById('Table229').style.display = "none";
	}
}
function insRow230()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Mediante el art&iacute;culo 1 de la Ley 2093 de 2021 -'por medio de la cual se modifican las Leyes <A href='ley_0488_1998.htm#INICIO' >488</A> de 1998 y <A href='ley_0788_2002.htm#INICIO' >788</A> de 2002', publicada en el Diario Oficial No. 51.720 de 29 de junio de 2021-, se adicion&oacute; el art&iacute;culo <A href='ley_0488_1998.htm#121A' >121A</A> 'base gravable'.</p> </td></tr></tbody>";
var z=document.getElementById('Table230').rows[0];
if (z==null) {
	var x=document.getElementById('Table230').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table230').style.display = "block";
	}
else {
	document.getElementById('Table230').deleteRow(0);
	document.getElementById('Table230').style.display = "none";
	}
}
function insRow231()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Inciso declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-030_2019.htm#INICIO' >C-030-19</A> de 30 de enero de 2019, Magistrada Ponente Dra. Cristina Pardo Schlesinger, &#160;<span class='i_aj'>'los efectos de la declaraci&oacute;n de <B>INEXEQUIBILIDAD </B>quedan diferidos por el t&eacute;rmino de dos legislaturas a partir de la fecha de notificaci&oacute;n de la presente sentencia, a fin de que el Congreso, &#160;dentro de la libertad de configuraci&oacute;n que le es propia, expida la norma que &#160;determine o fije los criterios concretos y espec&iacute;ficos para determinar la base gravable de la sobretasa a la gasolina y al ACPM'. </span>Esta sentencia se notifica mediante Edicto el 13 de marzo de 2019.</p> </td></tr></tbody>";
var z=document.getElementById('Table231').rows[0];
if (z==null) {
	var x=document.getElementById('Table231').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table231').style.display = "block";
	}
else {
	document.getElementById('Table231').deleteRow(0);
	document.getElementById('Table231').style.display = "none";
	}
}
function insRow232()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo derogado por el art&iacute;culo <A href='ley_0863_2003.htm#69' >69</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003.</p> </td></tr></tbody>";
var z=document.getElementById('Table232').rows[0];
if (z==null) {
	var x=document.getElementById('Table232').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table232').style.display = "block";
	}
else {
	document.getElementById('Table232').deleteRow(0);
	document.getElementById('Table232').style.display = "none";
	}
}
function insRow233()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_1870_2008.htm#1' >1870</A> de 2008 &#160;</p><p>Decreto <A href='decreto_3558_2004.htm#1' >3558</A> de 2004</p><p>Decreto <A href='decreto_3283_2004.htm#1' >3283</A> de 2004</p><p>Decreto <A href='decreto_2653_1998.htm#1' >2653</A> de 1998</p> </td></tr></tbody>";
var z=document.getElementById('Table233').rows[0];
if (z==null) {
	var x=document.getElementById('Table233').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table233').style.display = "block";
	}
else {
	document.getElementById('Table233').deleteRow(0);
	document.getElementById('Table233').style.display = "none";
	}
}
function insRow234()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. 25000-23-37-000-2017-01823-01(<A href='25000-23-37-000-2017-01823-01(28248)_20240830.htm#0' >28248</A>) de 30 de agosto de 2024, C.P. Dra. Myriam Stella Guti&eacute;rrez Arg&uuml;ello. </p> </td></tr></tbody>";
var z=document.getElementById('Table234').rows[0];
if (z==null) {
	var x=document.getElementById('Table234').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table234').style.display = "block";
	}
else {
	document.getElementById('Table234').deleteRow(0);
	document.getElementById('Table234').style.display = "none";
	}
}
function insRow235()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>PARAGRAFO. El valor de referencia ser&aacute; &uacute;nico para cada tipo de producto. </p> </td></tr></tbody>";
var z=document.getElementById('Table235').rows[0];
if (z==null) {
	var x=document.getElementById('Table235').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table235').style.display = "block";
	}
else {
	document.getElementById('Table235').deleteRow(0);
	document.getElementById('Table235').style.display = "none";
	}
}
function insRow236()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo adicionado por el art&iacute;culo 2 de la de la Ley 2093 de 2021, 'por medio de la cual se modifican las Leyes <A href='ley_0488_1998.htm#INICIO' >488</A> de 1998 y <A href='ley_0788_2002.htm#INICIO' >788</A> de 2002', publicada en el Diario Oficial No. 51.720 de 29 de junio de 2021.</p> </td></tr></tbody>";
var z=document.getElementById('Table236').rows[0];
if (z==null) {
	var x=document.getElementById('Table236').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table236').style.display = "block";
	}
else {
	document.getElementById('Table236').deleteRow(0);
	document.getElementById('Table236').style.display = "none";
	}
}
function insRow237()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_11033_2026.htm#0' >11033</A> de 2026</p> </td></tr></tbody>";
var z=document.getElementById('Table237').rows[0];
if (z==null) {
	var x=document.getElementById('Table237').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table237').style.display = "block";
	}
else {
	document.getElementById('Table237').deleteRow(0);
	document.getElementById('Table237').style.display = "none";
	}
}
function insRow238()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-894_1999.htm#1' >C-894-99</A> del 10 de noviembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz, 'Pero exclusivamente por los cargos estudiados en la Sentencia'. </p> </td></tr></tbody>";
var z=document.getElementById('Table238').rows[0];
if (z==null) {
	var x=document.getElementById('Table238').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table238').style.display = "block";
	}
else {
	document.getElementById('Table238').deleteRow(0);
	document.getElementById('Table238').style.display = "none";
	}
}
function insRow239()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-894_1999.htm#1' >C-894-99</A> del 10 de noviembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz, 'Pero exclusivamente por los cargos estudiados en la Sentencia'. </p> </td></tr></tbody>";
var z=document.getElementById('Table239').rows[0];
if (z==null) {
	var x=document.getElementById('Table239').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table239').style.display = "block";
	}
else {
	document.getElementById('Table239').deleteRow(0);
	document.getElementById('Table239').style.display = "none";
	}
}
function insRow240()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Inciso 1o. modificado y adicionado por el art&iacute;culo <A href='ley_0681_2001.htm#4' >4</A> de la Ley 681 de 2001, publicada en el Diario Oficial No. 44.515, de 10 de agosto de 2001.</p> </td></tr></tbody>";
var z=document.getElementById('Table240').rows[0];
if (z==null) {
	var x=document.getElementById('Table240').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table240').style.display = "block";
	}
else {
	document.getElementById('Table240').deleteRow(0);
	document.getElementById('Table240').style.display = "none";
	}
}
function insRow241()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>&lt;INCISO 1o.&gt; Los responsables mayoristas cumplir&aacute;n mensualmente con la obligaci&oacute;n de declarar y pagar las sobretasas, en las entidades financieras autorizadas para tal fin, dentro de los quince (15) primeros d&iacute;as calendario del mes siguiente al de causaci&oacute;n. </p> </td></tr></tbody>";
var z=document.getElementById('Table241').rows[0];
if (z==null) {
	var x=document.getElementById('Table241').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table241').style.display = "block";
	}
else {
	document.getElementById('Table241').deleteRow(0);
	document.getElementById('Table241').style.display = "none";
	}
}
function insRow242()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_71180_2005.htm#1' >71180</A> de 2005</p> </td></tr></tbody>";
var z=document.getElementById('Table242').rows[0];
if (z==null) {
	var x=document.getElementById('Table242').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table242').style.display = "block";
	}
else {
	document.getElementById('Table242').deleteRow(0);
	document.getElementById('Table242').style.display = "none";
	}
}
function insRow243()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Apartes subrayados declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-1175_2001.htm#1' >C-1175-01</A> de 8 de noviembre de 2001, Magistrado Ponente Dr. Manuel Jos&eacute; Cepeda Espinosa.</p> </td></tr></tbody>";
var z=document.getElementById('Table243').rows[0];
if (z==null) {
	var x=document.getElementById('Table243').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table243').style.display = "block";
	}
else {
	document.getElementById('Table243').deleteRow(0);
	document.getElementById('Table243').style.display = "none";
	}
}
function insRow244()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Apartes en it&aacute;lica declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-1175_2001.htm#1' >C-1175-01</A> de 8 de noviembre de 2001, Magistrado Ponente Dr. Manuel Jos&eacute; Cepeda Espinosa.</p><p>- Inciso 1o. declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-897_1999.htm#1' >C-897-99</A> de 10 de noviembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz. El aparte subrayado es tambi&eacute;n declarado EXEQUIBLE, pero, exclusivamente, si se refiere a las rentas provenientes de la sobretasa al ACPM cedidas a las entidades territoriales. No obstante, la mencionada disposici&oacute;n, es <span class='b_aj'>INEXEQUIBLE</span> en cuanto se refiere a los recursos propios de las entidades territoriales, obtenidos en virtud de la titularizaci&oacute;n de la sobretasa a la gasolina motor extra y corriente, de que trata el art&iacute;culo 117 de la misma Ley.</p> </td></tr></tbody>";
var z=document.getElementById('Table244').rows[0];
if (z==null) {
	var x=document.getElementById('Table244').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table244').style.display = "block";
	}
else {
	document.getElementById('Table244').deleteRow(0);
	document.getElementById('Table244').style.display = "none";
	}
}
function insRow245()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Apartes subrayados declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-1175_2001.htm#1' >C-1175-01</A> de 8 de noviembre de 2001, Magistrado Ponente Dr. Manuel Jos&eacute; Cepeda Espinosa.</p> </td></tr></tbody>";
var z=document.getElementById('Table245').rows[0];
if (z==null) {
	var x=document.getElementById('Table245').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table245').style.display = "block";
	}
else {
	document.getElementById('Table245').deleteRow(0);
	document.getElementById('Table245').style.display = "none";
	}
}
function insRow246()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-894_1999.htm#1' >C-894-99</A> del 10 de noviembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz, 'Pero exclusivamente por los cargos estudiados en la Sentencia'. </p> </td></tr></tbody>";
var z=document.getElementById('Table246').rows[0];
if (z==null) {
	var x=document.getElementById('Table246').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table246').style.display = "block";
	}
else {
	document.getElementById('Table246').deleteRow(0);
	document.getElementById('Table246').style.display = "none";
	}
}
function insRow247()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_57199_2012.htm#inicio' >57199</A> de 2012 &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table247').rows[0];
if (z==null) {
	var x=document.getElementById('Table247').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table247').style.display = "block";
	}
else {
	document.getElementById('Table247').deleteRow(0);
	document.getElementById('Table247').style.display = "none";
	}
}
function insRow248()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo <A href='ley_0681_2001.htm#7' >7</A> de la Ley 681 de 2001, publicada en el Diario Oficial No. 44.515, de 10 de agosto de 2001.</p> </td></tr></tbody>";
var z=document.getElementById('Table248').rows[0];
if (z==null) {
	var x=document.getElementById('Table248').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table248').style.display = "block";
	}
else {
	document.getElementById('Table248').deleteRow(0);
	document.getElementById('Table248').style.display = "none";
	}
}
function insRow249()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 129. Las sobretasas a que se refiere el art&iacute;culo anterior, ser&aacute;n administradas por la Direcci&oacute;n de Apoyo Fiscal del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico. Para el efecto, les ser&aacute;n aplicables todas las normas que regulan los procedimientos y competencias de la Direcci&oacute;n de Impuestos y Aduanas Nacionales. </p> </td></tr></tbody>";
var z=document.getElementById('Table249').rows[0];
if (z==null) {
	var x=document.getElementById('Table249').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table249').style.display = "block";
	}
else {
	document.getElementById('Table249').deleteRow(0);
	document.getElementById('Table249').style.display = "none";
	}
}
function insRow250()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo derogado por el art&iacute;culo <A href='ley_1430_2010.htm#51' >51</A> de la Ley 1430 de 2010, publicada en el Diario Oficial No. 47.937 de 29 de diciembre de 2010.</p> </td></tr></tbody>";
var z=document.getElementById('Table250').rows[0];
if (z==null) {
	var x=document.getElementById('Table250').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table250').style.display = "block";
	}
else {
	document.getElementById('Table250').deleteRow(0);
	document.getElementById('Table250').style.display = "none";
	}
}
function insRow251()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>PAR&Aacute;GRAFO. El departamento que supere el cero punto setenta y cinco por ciento (0.75%) del consumo nacional dejar&aacute; de tener acceso a los recursos del Fondo de Subsidio.</p> </td></tr></tbody>";
var z=document.getElementById('Table251').rows[0];
if (z==null) {
	var x=document.getElementById('Table251').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table251').style.display = "block";
	}
else {
	document.getElementById('Table251').deleteRow(0);
	document.getElementById('Table251').style.display = "none";
	}
}
function insRow252()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo adicionado por el art&iacute;culo 1 de la Ley 2118 de 2021, 'por medio de la cual se adiciona un par&aacute;grafo al art&iacute;culo <A href='ley_0488_1998.htm#130' >130</A> de la Ley 488 de 1998', publicada en el Diario Oficial No. 51.751 de 30 de julio de 2021.</p> </td></tr></tbody>";
var z=document.getElementById('Table252').rows[0];
if (z==null) {
	var x=document.getElementById('Table252').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table252').style.display = "block";
	}
else {
	document.getElementById('Table252').deleteRow(0);
	document.getElementById('Table252').style.display = "none";
	}
}
function insRow253()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto 2653 de 1998; Art. <A href='decreto_2653_1998.htm#5' >5</A>; Art. <A href='decreto_2653_1998.htm#6' >6</A> </p> </td></tr></tbody>";
var z=document.getElementById('Table253').rows[0];
if (z==null) {
	var x=document.getElementById('Table253').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table253').style.display = "block";
	}
else {
	document.getElementById('Table253').deleteRow(0);
	document.getElementById('Table253').style.display = "none";
	}
}
function insRow254()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por &#160;la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000, seg&uacute;n lo establece la Corte Constitucional en la Sentencia <A href='c-1066_2001.htm#Inicio' >C-1066-01</A>. Ver Jurisprudencia Vigencia. </p> </td></tr></tbody>";
var z=document.getElementById('Table254').rows[0];
if (z==null) {
	var x=document.getElementById('Table254').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table254').style.display = "block";
	}
else {
	document.getElementById('Table254').deleteRow(0);
	document.getElementById('Table254').style.display = "none";
	}
}
function insRow255()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Para la interpretaci&oacute;n de este art&iacute;culo debe tenerse en cuenta lo dispuesto por &#160;el art&iacute;culo <A href='ley_0599_2000.htm#312' >312</A> de la Ley 599 de 2000, publicada en el Diario Oficial No. 44.097 de 24 de julio del 2000.</p> </td></tr></tbody>";
var z=document.getElementById('Table255').rows[0];
if (z==null) {
	var x=document.getElementById('Table255').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table255').style.display = "block";
	}
else {
	document.getElementById('Table255').deleteRow(0);
	document.getElementById('Table255').style.display = "none";
	}
}
function insRow256()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por carencia actual del objeto, mediante Sentencia <A href='c-1066_2001.htm#1' >C-1066-01</A> de 10 de octubre de 2001, Magistrado Ponente Dr. Alvaro Tafur Galvis.</p><p>Establece la Corte en la parte Considerativa: 'La Corte, en el presente asunto estima que los art&iacute;culos 67, 69, 70 y 131 de la mencionada Ley 488 del 24 de diciembre de 1998 han sido derogados por virtud de la Ley 599 del 24 de julio de 2000 <span class='i_aj'>'Por la cual se expide el C&oacute;digo Penal'</span>' </p> </td></tr></tbody>";
var z=document.getElementById('Table256').rows[0];
if (z==null) {
	var x=document.getElementById('Table256').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table256').style.display = "block";
	}
else {
	document.getElementById('Table256').deleteRow(0);
	document.getElementById('Table256').style.display = "none";
	}
}
function insRow257()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 131. El que fabrique distribuya o de cualquier forma comercialice sustancias, licores destilados o bebidas alcoh&oacute;licas destiladas, sin la debida autorizaci&oacute;n incurrir&aacute; en pena de prisi&oacute;n de cinco (5) a ocho (8) a&ntilde;os. </p><p><span class='b_aj'>PARAGRAFO.</span> No se aplicar&aacute; lo dispuesto en este art&iacute;culo, a quien produzca para el consumo dom&eacute;stico bebidas alcoh&oacute;licas de car&aacute;cter artesanal. </p> </td></tr></tbody>";
var z=document.getElementById('Table257').rows[0];
if (z==null) {
	var x=document.getElementById('Table257').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table257').style.display = "block";
	}
else {
	document.getElementById('Table257').deleteRow(0);
	document.getElementById('Table257').style.display = "none";
	}
}
function insRow258()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- La Corte Constitucional mediante Sentencia <A href='c-894_1999.htm#1' >C-894-99</A> del 10 de noviembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz, se declar&oacute; INHIBIDA de fallar respecto a este art&iacute;culo por ausencia de cargos en la demanda. </p> </td></tr></tbody>";
var z=document.getElementById('Table258').rows[0];
if (z==null) {
	var x=document.getElementById('Table258').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table258').style.display = "block";
	}
else {
	document.getElementById('Table258').deleteRow(0);
	document.getElementById('Table258').style.display = "none";
	}
}
function insRow259()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1819 de 2016; Art. <A href='ley_1819_2016.htm#358' >358</A> </p> </td></tr></tbody>";
var z=document.getElementById('Table259').rows[0];
if (z==null) {
	var x=document.getElementById('Table259').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table259').style.display = "block";
	}
else {
	document.getElementById('Table259').deleteRow(0);
	document.getElementById('Table259').style.display = "none";
	}
}
function insRow260()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Literal c) declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1320_2000.htm#1' >C-1320-00</A> &#160;de 26 de septiembre de 2000, Magistrado Ponente Dr. Fabio Mor&oacute;n D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table260').rows[0];
if (z==null) {
	var x=document.getElementById('Table260').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table260').style.display = "block";
	}
else {
	document.getElementById('Table260').deleteRow(0);
	document.getElementById('Table260').style.display = "none";
	}
}
function insRow261()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Literal d) declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1320_2000.htm#1' >C-1320-00</A> &#160;de 26 de septiembre de 2000, Magistrado Ponente Dr. Fabio Mor&oacute;n D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table261').rows[0];
if (z==null) {
	var x=document.getElementById('Table261').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table261').style.display = "block";
	}
else {
	document.getElementById('Table261').deleteRow(0);
	document.getElementById('Table261').style.display = "none";
	}
}
function insRow262()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Literal e) declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1320_2000.htm#1' >C-1320-00</A> &#160;de 26 de septiembre de 2000, Magistrado Ponente Dr. Fabio Mor&oacute;n D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table262').rows[0];
if (z==null) {
	var x=document.getElementById('Table262').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table262').style.display = "block";
	}
else {
	document.getElementById('Table262').deleteRow(0);
	document.getElementById('Table262').style.display = "none";
	}
}
function insRow263()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo adicionado por el art&iacute;culo <A href='ley_1819_2016.htm#341' >341</A> de la Ley 1819 de 2016, 'por medio de la cual se adopta una reforma tributaria estructural, se fortalecen los mecanismos para la lucha contra la evasi&oacute;n y la elusi&oacute;n fiscal, y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.101 de 29 de diciembre de 2016. </p> </td></tr></tbody>";
var z=document.getElementById('Table263').rows[0];
if (z==null) {
	var x=document.getElementById('Table263').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table263').style.display = "block";
	}
else {
	document.getElementById('Table263').deleteRow(0);
	document.getElementById('Table263').style.display = "none";
	}
}
function insRow264()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1955 de 2019; Art. <A href='ley_1955_2019.htm#123' >123</A> </p><p>Ley 633 de 2000; Art. <A href='ley_0633_2000.htm#85' >85</A> </p> </td></tr></tbody>";
var z=document.getElementById('Table264').rows[0];
if (z==null) {
	var x=document.getElementById('Table264').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table264').style.display = "block";
	}
else {
	document.getElementById('Table264').deleteRow(0);
	document.getElementById('Table264').style.display = "none";
	}
}
function insRow265()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Mediante el art&iacute;culo 1 del Decreto 1457 de 29 de diciembre de 2025, '(...) se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2026', publicado en el Diario Oficial No. 53.353 de 30 de diciembre de 2025. Rige a partir de su publicaci&oacute;n en el Diario Oficial.</p><p>- Mediante el art&iacute;culo <A href='decreto_1493_2024.htm#1' >1</A> del Decreto 1493 de 13 de diciembre de 2024, '(...) se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2025', publicado en el Diario Oficial No. 52.969 de 13 de diciembre de 2024. Rige a partir de su publicaci&oacute;n en el Diario Oficial.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2228 de 2023, '(...) se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2024', publicado en el Diario Oficial No. 52.617 de 22 de diciembre de 2023. &#160;Rige a partir de su publicaci&oacute;n en el Diario Oficial.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2588 de 23 de diciembre de 2022, '(...) se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2023', publicado en el Diario Oficial No. 52.257 de 23 de diciembre de 2022. &#160;Rige a partir de su publicaci&oacute;n.</p><p>- Mediante el art&iacute;culo 1 del Decreto 1739 de 2021, '(...) se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2022', publicado en el Diario Oficial No. 51.890 de 16 de diciembre de 2021.</p><p>- Mediante el art&iacute;culo 1 del Decreto 1679 de 2020, '(...) se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2021', publicado en el Diario Oficial No. 51.531 de 17 de diciembre de 2020.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2263 de 2019, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2020', publicado en el Diario Oficial No. 51.166 de 13 de diciembre 2019.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2439 de 2018, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2019', publicado en el Diario Oficial No. 50.819 de 27 de diciembre de 2018.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2206 de 2017, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2018', publicado en el Diario Oficial No. 50.458 de 26 de diciembre de 2017.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2068 de 2016, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2017', publicado en el Diario Oficial No. 50.092 de 19 de diciembre de 2016.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2385 de 2015, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2016'publicado en el Diario Oficial No. 49.723 de 11 de diciembre de 2015.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2621 de 2014, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2015', publicado en el Diario Oficial No. 49.368 de 17 de diciembre de 2014.</p><p>- Mediante el art&iacute;culo 1 del Decreto 2922 de 2013, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2014', publicado en el Diario Oficial No. 49.007 de 17 de diciembre de 2013.</p><p>- Mediante el art&iacute;culo 1 del el Decreto 2580 de 2012, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2013', publicado en el Diario Oficial No. 48.643 de 13 de diciembre de 2012</p><p>- Mediante el art&iacute;culo 1 del Decreto 4909 de 2011, publicado en el Diario Oficial No. 48.294 de 26 de diciembre de 2011, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2012'</p><p>- Mediante el art&iacute;culo <A href='decreto_4839_2010.htm#1' >1</A> del Decreto 4839 de 2010, publicado en el Diario Oficial No. 47.938 de 30 de diciembre de 2010, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2011'</p><p>- Mediante el art&iacute;culo 1 del Decreto 4599 de 2009, publicado en el Diario Oficial No. 47.545 de 26 de noviembre de 2009, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2010'</p><p>- Mediante el art&iacute;culo 1 del Decreto 4665 de 2008, publcado en el Diario Oficial No. 47.200 de 11 de diciembre de 2008, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2009'</p><p>- Mediante el art&iacute;culo 1 del Decreto 4790 de 2007, publicado en el Diario Oficial No. 46.840 de 12 de diciembre de 2007, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2008'</p><p>- Mediante el art&iacute;culo 1 del Decreto 4474 de 2006, publicado en el Diario Oficial No. 46.483 de 15 de diciembre de 2006, 'se reajustan los valores absolutos del Impuesto sobre Veh&iacute;culos Automotores de que trata el art&iacute;culo <A href='ley_0488_1998.htm#145' >145</A> de la Ley 488 de 1998, para el a&ntilde;o gravable 2007'</p><p>- El art&iacute;culo &#160;<A href='ley_1111_2006.htm#51' >51</A> de la Ley 1111 de 2006, que modifica el art&iacute;culo <A href='estatuto_tributario.htm#868-1' >868-1</A>, publicada en el Diario Oficial No. 46.494 de 27 de diciembre de 2006, ajusta los valores absolutos en t&eacute;rminos de UVT del art&iacute;culo 1 del Decreto 4716 de 2005. La UVT para el a&ntilde;o 2006 es de $20.000 seg&uacute;n lo dispuesto en el art&iacute;culo <A href='ley_1111_2006.htm#50' >50</A> de la citada ley.</p><p>- Mediante el art&iacute;culo 1 del Decreto 4716 de 2005, publicado en el Diario Oficial No. 46.134 de 27 de diciembre de 2005, se establecen los valores absolutos que regir&aacute;n para el a&ntilde;o 2006.</p><p>- Mediante el art&iacute;culo 1 del Decreto 4350 de 2004, publicado en el Diario Oficial No. 45.771 de 23 de diciembre de 2004 se actualizaron los valores absolutos que regir&aacute;n para el a&ntilde;o 2005.</p><p>- Mediante el art&iacute;culo 1 del Decreto 3809 de 2003, publicado en el Diario Oficial No. 45.416, de 30 de diciembre de 2003, se actualizaron los valores absolutos que regir&aacute;n para el a&ntilde;o 2004.</p><p>- Mediante el art&iacute;culo 1 del Decreto 3262 de 2002, publicado en el Diario Oficial No. 45.049, de 30 de diciembre de 2002, se actualizaron los valores absolutos por el a&ntilde;o gravable 2003</p><p>- Mediante el art&iacute;culo 1 del Decreto 2799 de 2001 publicado en el Diario Oficial No. 44.659, de 27 de diciembre de 2001, se actualizaron los valores absolutos por el a&ntilde;o gravable 2002.</p> </td></tr></tbody>";
var z=document.getElementById('Table265').rows[0];
if (z==null) {
	var x=document.getElementById('Table265').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table265').style.display = "block";
	}
else {
	document.getElementById('Table265').deleteRow(0);
	document.getElementById('Table265').style.display = "none";
	}
}
function insRow266()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2025 por el Decreto 1493 de 2024. El texto con los valores reajustados es el siguiente:&gt; </span></p><p>1. Veh&iacute;culos particulares: </p><p>a) Hasta $55.679.000 	1,5% </p><p>b) M&aacute;s de $55.679.000 y hasta $125.274.000 	2,5% </p><p>c) M&aacute;s de $125.274.000 	3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2024 por el Decreto 2228 de 2023. El texto con los valores reajustados es el siguiente:&gt; </span></p><p>1. Veh&iacute;culos particulares: </p><p>a) Hasta $54.057.000 	1,5% </p><p>b) M&aacute;s de $54.057.000 y hasta $121.625.000 	2,5% </p><p>c) M&aacute;s de $121.625.000 	3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2023 por el Decreto 2588 de 2022. El texto con los valores reajustados es el siguiente:&gt; </span></p><p>1. Veh&iacute;culos particulares:</p><p>a) 	Hasta $50.954.000 	1,5% </p><p>b) 	M&aacute;s de $50.954.000 y hasta $114.644.000 	2,5% </p><p>c) 	M&aacute;s de $114.644.000 	3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2022 por el Decreto 1739 de 2021:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) 	Hasta $50.954.000 	1,5% </p><p>b) 	M&aacute;s de $50.954.000 y hasta $114.644.000 	2,5% </p><p>c) 	M&aacute;s de $114.644.000 	3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2021 por el Decreto 1679 de 2020:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $49.470.000	1,5%</p><p>b) M&aacute;s de $49.470.000 y hasta $111.305.000	2,5%</p><p>c) M&aacute;s de $111.305.000	3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2020 por el Decreto 2263 de 2019:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) &#160;Hasta $48.029.000 	1,5%; </p><p>b) 	M&aacute;s de $48.029.000 y hasta $108.063.000 	2,5%; </p><p>c) 	M&aacute;s de $108.063.000 	3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2019 por el Decreto 2439 de 2018:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $46.630.000	1,5%</p><p>b) M&aacute;s de $46.630.000 y hasta $104.916.000	2,5%</p><p>c) M&aacute;s de $104.916.000	3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2018 por el Decreto 2206 de 2017:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $45.272.000 1,5% </p><p>b) M&aacute;s de $45.272.000 y hasta $101.860.000 2,5% </p><p>c) M&aacute;s de $101.860.000 3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2017 por el Decreto 2068 de 2016:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $43.953.000 	1,5%</p><p>b) M&aacute;s de $43.953.000 y hasta $98.893.000 	2,5%</p><p>c) M&aacute;s de $98.893.000	3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2016 por el Decreto 2381 de 2015</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $42.673.000 1,5%</p><p>b) M&aacute;s de $42.673.000 y hasta $96.013.000 2,5% </p><p>c) M&aacute;s de $96.013.000 3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2015 por el Decreto 2621 de 2014</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $41.430.000, 1,5% </p><p>b) M&aacute;s de $41.430.000 y hasta $93.217.000, 2,5% </p><p>c) M&aacute;s de $93.217.000, 3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2014 por el Decreto 2922 de 2013:</span></p><p>1. Veh&iacute;culos particulares: </p><p>a) Hasta $40.223.000 1,5%</p><p>b) M&aacute;s de $40.223.000 y hasta $90.502.000 2,5%</p><p>c) M&aacute;s de $90.502.000 3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2013 por el Decreto 2580 de 2012:</span></p><p>1. Veh&iacute;culos particulares: </p><p>a) Hasta $39.051.000 1,5% </p><p>b) M&aacute;s de $39.051.000 y hasta 87.866.000 25% </p><p>c) M&aacute;s de $87.866.000 3,5% </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2012 por el Decreto 4909 de 2011:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $37.914.000 1,5%</p><p>b) M&aacute;s de $37.914.000 y hasta 85.307.000 2,5%</p><p>c) M&aacute;s de $85.307.000 3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2011 por el Decreto 4839 de 2010:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $36.810.000 1,5%</p><p>b) M&aacute;s de $36.810.000 y hasta 82.822.000 2,5%</p><p>c) M&aacute;s de $82.822.000 3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2010 por el Decreto 4599 de 2009:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $35.738.000	1,5%</p><p>b) M&aacute;s de $35.738.000 y hasta 80.410.000	2,5%</p><p>c) M&aacute;s de $80.410.000	3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2009 por el Decreto 4665 de 2008:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $34.697.000 					1,5%</p><p>b) M&aacute;s de $34.697.000 y hasta 78.068.000 	2,5%</p><p>c) M&aacute;s de $78.068.000 					3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2008 por el Decreto 4790 de 2007:</span></p><p>1. Veh&iacute;culos particulares: </p><p>a) Hasta $33.045.000 					1,5%</p><p>b) M&aacute;s de $33.045.000 y hasta 74.350.000 	2,5%</p><p>c) M&aacute;s de $74.350.000 				3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2007 por el Decreto 4474 de 2006:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $31'774.000					1,5%</p><p>b) M&aacute;s de $31'774.000 y hasta 71'490.000	2,5%</p><p>c) M&aacute;s de $71'490.000					3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores en UVR establecidos para el a&ntilde;o 2006 &#160;por la Ley 1111 de 2006:</span></p><p>1. Veh&iacute;culos particulares:	</p><p>a) Hasta &#160;1.500 UVT					1,5%</p><p>b) M&aacute;s de 1.500 hasta 3.400 UVT			2,5%</p><p>c) M&aacute;s de 3.400 UVT					3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2006 por el Decreto 4716 de 2005:</span></p><p>1. Veh&iacute;culos particulares: &#160;</p><p>a) Hasta $30.552.000					1,5%</p><p>b) M&aacute;s de $30.552.000 y hasta 68.740.000	2,5%</p><p>c) M&aacute;s de $68.740.000					3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos establecidos para el a&ntilde;o 2005 por el Decreto 4344 de 2004:</span></p><p>1. Veh&iacute;culos particulares: &#160;</p><p>a) Hasta $29.236.000 &#160;						1,5%</p><p>b) M&aacute;s de $29.236.000 y hasta 65.780.000 &#160;&#160;&#160;&#160;&#160;&#160;&#160;	2,5%</p><p>c) M&aacute;s de $65.780.000 &#160;					3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos para el a&ntilde;o 2004 por el Decreto 3809 de 2003</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $ 27.844.000 &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;1,5%</p><p>b) M&aacute;s de $ 27.844.000 y hasta $ 62.648.000 &#160;&#160;&#160;2,5%</p><p>c) M&aacute;s de $ 62.648.000 &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos para el a&ntilde;o 2003 por el Decreto 3262 de 2002</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $26.392.000 1,5%</p><p>b) M&aacute;s de 26.392.000 y hasta 59.382.000 2,5%</p><p>c) M&aacute;s de 59.382.000 3,5%</p><p><span class='b_aj'>Texto original de la Ley 488 de 1998 con los valores absolutos para el a&ntilde;o 2002, por el Decreto 2799 de 2001:</span></p><p>1. Veh&iacute;culos particulares:</p><p>a) Hasta $25.016.000 1,5%</p><p>b) M&aacute;s de 25.016.001 y hasta 56.286.000 2,5%</p><p>c) M&aacute;s de 56.286.001 3,5%</p><p><span class='b_aj'>Texto con los valores originales de la Ley 488 de 1998:</span></p><p>1. Veh&iacute;culos particulares: </p><p>a) Hasta $ 20.000.000 1,5% </p><p>b) M&aacute;s de $ 20.000.000 y hasta $ 45.000.000 2,5% </p><p>c) M&aacute;s de $ 45.000.000 3.5%</p> </td></tr></tbody>";
var z=document.getElementById('Table266').rows[0];
if (z==null) {
	var x=document.getElementById('Table266').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table266').style.display = "block";
	}
else {
	document.getElementById('Table266').deleteRow(0);
	document.getElementById('Table266').style.display = "none";
	}
}
function insRow267()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo adicionado por el art&iacute;culo 3 de la Ley 1964 de 2019, 'por medio de la cual se promueve el uso de veh&iacute;culos el&eacute;ctricos en Colombia y se dictan otras disposiciones', publicada en el Diario Oficial No. 51.011 de 11 de julio 2019.</p> </td></tr></tbody>";
var z=document.getElementById('Table267').rows[0];
if (z==null) {
	var x=document.getElementById('Table267').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table267').style.display = "block";
	}
else {
	document.getElementById('Table267').deleteRow(0);
	document.getElementById('Table267').style.display = "none";
	}
}
function insRow268()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo adicionado por el art&iacute;culo 17 de la Ley 2128 de 2021, 'por medio de la cual se promueve el abastecimiento, continuidad, confiabilidad y cobertura del gas combustible en el pa&iacute;s', publicada en el Diario Oficial No. 51.756 de 4 de agosto de 2021. </p> </td></tr></tbody>";
var z=document.getElementById('Table268').rows[0];
if (z==null) {
	var x=document.getElementById('Table268').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table268').style.display = "block";
	}
else {
	document.getElementById('Table268').deleteRow(0);
	document.getElementById('Table268').style.display = "none";
	}
}
function insRow269()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_0179_2014.htm#INICIO' >179</A> de 2014 &#160;</p> </td></tr></tbody>";
var z=document.getElementById('Table269').rows[0];
if (z==null) {
	var x=document.getElementById('Table269').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table269').style.display = "block";
	}
else {
	document.getElementById('Table269').deleteRow(0);
	document.getElementById('Table269').style.display = "none";
	}
}
function insRow270()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Par&aacute;grafo adicionado por el art&iacute;culo <A href='decreto_2106_2019.htm#37' >37</A> del Decreto Ley 2106 &#160;de 2019, 'por el cual se dictan normas para simplificar, suprimir y reformar tr&aacute;mites, procesos y procedimientos innecesarios existentes en la administraci&oacute;n p&uacute;blica', publicado en el Diario Oficial No. 51.145 de 22 de noviembre 2019.</p> </td></tr></tbody>";
var z=document.getElementById('Table270').rows[0];
if (z==null) {
	var x=document.getElementById('Table270').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table270').style.display = "block";
	}
else {
	document.getElementById('Table270').deleteRow(0);
	document.getElementById('Table270').style.display = "none";
	}
}
function insRow271()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo <A href='ley_1819_2016.htm#340' >340</A> de la Ley 1819 de 2016, 'por medio de la cual se adopta una reforma tributaria estructural, se fortalecen los mecanismos para la lucha contra la evasi&oacute;n y la elusi&oacute;n fiscal, y se dictan otras disposiciones', publicada en el Diario Oficial No. 50.101 de 29 de diciembre de 2016. </p><p>- Art&iacute;culo modificado por el art&iacute;culo <A href='ley_0633_2000.htm#106' >106</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table271').rows[0];
if (z==null) {
	var x=document.getElementById('Table271').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table271').style.display = "block";
	}
else {
	document.getElementById('Table271').deleteRow(0);
	document.getElementById('Table271').style.display = "none";
	}
}
function insRow272()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Mediante Sentencia <A href='c-992_2001.htm#1' >C-992-01</A> de 19 de septiembre de 2001, Magistrado Ponente Dr. Rodrigo Escobar Gil, la Corte Constitucional &#160;declar&oacute; est&eacute;se a lo resuelto en la Sentencia <A href='c-809_2001.htm#1' >C-809-01</A>. </p><p>Expresa la corte en las consideraciones: 'La Corte, en Sentencia C-809-01 de 2001, M.P. Clara In&eacute;s Vargas Hern&aacute;ndez, se pronunci&oacute; en relaci&oacute;n con la ley demandada, por el mismo cargo que ahora se estudia, respecto de los siguientes de los art&iacute;culos acusados: Art&iacute;culos <A href='ley_0488_1998.htm#37' >37</A>, 97 a 130 y 132 a 134. Dichos art&iacute;culos fueron declarados exequibles <span class='i_aj'>'en relaci&oacute;n con los cargos de &iacute;ndole formal analizados en esta providencia'</span> y por consiguiente sobre ellos ha operado el fen&oacute;meno de la cosa juzgada Constitucional.' </p><p>- Apartes subrayados del texto original declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-720_1999.htm#1' >C-720-99</A> del 29 de septiembre de 1999, Magistrado Ponente &#160;Dr. Eduardo Cifuentes Mu&ntilde;oz. </p> </td></tr></tbody>";
var z=document.getElementById('Table272').rows[0];
if (z==null) {
	var x=document.getElementById('Table272').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table272').style.display = "block";
	}
else {
	document.getElementById('Table272').deleteRow(0);
	document.getElementById('Table272').style.display = "none";
	}
}
function insRow273()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_5092_2017.htm#0' >5092</A> de 2017</p> </td></tr></tbody>";
var z=document.getElementById('Table273').rows[0];
if (z==null) {
	var x=document.getElementById('Table273').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table273').style.display = "block";
	}
else {
	document.getElementById('Table273').deleteRow(0);
	document.getElementById('Table273').style.display = "none";
	}
}
function insRow274()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 633 de 2000:</span></p><p>ARTICULO 146. DECLARACION Y PAGO. El impuesto de veh&iacute;culos automotores se declarar&aacute; y pagar&aacute; anualmente, ante los departamentos o el Distrito Capital seg&uacute;n el lugar donde se encuentre matriculado el respectivo veh&iacute;culo. </p><p>El impuesto ser&aacute; administrado por los departamentos y el Distrito Capital. Se pagar&aacute; dentro de los plazos y en las instituciones financieras que para el efecto &eacute;stas se&ntilde;alen. En lo relativo a las declaraciones, determinaci&oacute;n oficial, discusi&oacute;n y cobro, podr&aacute;n adoptar en lo pertinente los procedimientos del Estatuto Tributario Nacional. </p><p>La Direcci&oacute;n de Apoyo Fiscal del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico prescribir&aacute; los formularios correspondientes, en los cuales habr&aacute; una casilla para indicar la compa&ntilde;&iacute;a que expidi&oacute; el seguro obligatorio de accidentes de tr&aacute;nsito y el n&uacute;mero de la p&oacute;liza. As&iacute; mismo, discriminar&aacute; el porcentaje correspondiente al municipio y al departamento. La instituci&oacute;n financiera consignar&aacute; en las respectivas cuentas el monto correspondiente a los municipios y al departamento. </p><p>La Direcci&oacute;n de Impuestos Distritales prescribir&aacute; los formularios del Impuesto de Veh&iacute;culos automotores en la jurisdicci&oacute;n del Distrito Capital de Bogot&aacute;. El formulario incluir&aacute; la casilla de que trata el inciso anterior. </p><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 146. El impuesto de veh&iacute;culos automotores se declarar&aacute; y pagar&aacute; anualmente, ante los departamentos o el Distrito Capital seg&uacute;n el lugar donde se encuentre matriculado el respectivo veh&iacute;culo. </p><p>El impuesto ser&aacute; administrado por los departamentos y el Distrito Capital. Se pagar&aacute; dentro de los plazos y en las instituciones financieras que para el efecto &eacute;stas se&ntilde;alen. En lo relativo a las declaraciones, determinaci&oacute;n oficial, discusi&oacute;n y cobro, para lo cual podr&aacute;n adoptar en lo pertinente los procedimientos del Estatuto Tributario Nacional. </p><p>La Direcci&oacute;n de Apoyo Fiscal del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico prescribir&aacute; los formularios correspondientes, en los cuales habr&aacute; una casilla para indicar la compa&ntilde;&iacute;a que expidi&oacute; el seguro obligatorio de accidentes de tr&aacute;nsito y el n&uacute;mero de la p&oacute;liza. As&iacute; mismo discriminar&aacute; el porcentaje correspondiente al municipio, al departamento <U>y al Corpes respectivo</U>. La instituci&oacute;n financiera consignar&aacute; en las respectivas cuentas el monto correspondiente a los municipios, al departamento <U>y al Corpes</U>. </p><p>La Direcci&oacute;n de Impuestos Distritales prescribir&aacute; los formularios del Impuesto de Veh&iacute;culos automotores en la jurisdicci&oacute;n del Distrito Capital de Santa Fe de Bogot&aacute;. El formulario incluir&aacute; la casilla de que trata el inciso anterior. </p> </td></tr></tbody>";
var z=document.getElementById('Table274').rows[0];
if (z==null) {
	var x=document.getElementById('Table274').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table274').style.display = "block";
	}
else {
	document.getElementById('Table274').deleteRow(0);
	document.getElementById('Table274').style.display = "none";
	}
}
function insRow275()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-172_2001.htm#1' >C-172-01</A> del 14 de febrero de 2001, Magistrado Ponente Dr. Alejandro Mart&iacute;nez Caballero. </p> </td></tr></tbody>";
var z=document.getElementById('Table275').rows[0];
if (z==null) {
	var x=document.getElementById('Table275').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table275').style.display = "block";
	}
else {
	document.getElementById('Table275').deleteRow(0);
	document.getElementById('Table275').style.display = "none";
	}
}
function insRow276()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo <A href='ley_0633_2000.htm#134' >134</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table276').rows[0];
if (z==null) {
	var x=document.getElementById('Table276').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table276').style.display = "block";
	}
else {
	document.getElementById('Table276').deleteRow(0);
	document.getElementById('Table276').style.display = "none";
	}
}
function insRow277()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-741_1999.htm#1' >C-741-99</A> del 6 de octubre de 1999, Magistrado Ponente Dr. Fabio Mor&oacute;n D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table277').rows[0];
if (z==null) {
	var x=document.getElementById('Table277').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table277').style.display = "block";
	}
else {
	document.getElementById('Table277').deleteRow(0);
	document.getElementById('Table277').style.display = "none";
	}
}
function insRow278()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 149. Todos los veh&iacute;culos deber&aacute;n portar en lugar visible la calcoman&iacute;a que demuestre el pago oportuno del impuesto sobre veh&iacute;culos automotores y del seguro obligatorio de accidentes de tr&aacute;nsito. Los per&iacute;odos para el pago del impuesto y el seguro se unificar&aacute;n para hacer operativo el mecanismo. El Gobierno Nacional reglamentar&aacute; los requisitos y condiciones para su expedici&oacute;n, funcionamiento y entrega. </p><p>Todas las autoridades de tr&aacute;nsito en el pa&iacute;s y la Polic&iacute;a Nacional deber&aacute;n inmovilizar los veh&iacute;culos que no porten la calcoman&iacute;a establecida en el presente art&iacute;culo, hasta que se demuestre el pago del impuesto sobre veh&iacute;culos automotores y del seguro obligatorio de accidentes de tr&aacute;nsito. </p><p>Adem&aacute;s de la inmovilizaci&oacute;n, por el hecho de no portar la calcoman&iacute;a a que se refiere el presente art&iacute;culo, los municipios, departamentos y distritos podr&aacute;n establecer multas de hasta cinco (5) salarios m&iacute;nimos legales mensuales vigentes. </p> </td></tr></tbody>";
var z=document.getElementById('Table278').rows[0];
if (z==null) {
	var x=document.getElementById('Table278').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table278').style.display = "block";
	}
else {
	document.getElementById('Table278').deleteRow(0);
	document.getElementById('Table278').style.display = "none";
	}
}
function insRow279()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo <A href='ley_0633_2000.htm#107' >107</A> de la Ley 633 de 2000, publicado en el Diario Oficial No. 44.275, del 29 de diciembre de 2000. </p> </td></tr></tbody>";
var z=document.getElementById('Table279').rows[0];
if (z==null) {
	var x=document.getElementById('Table279').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table279').style.display = "block";
	}
else {
	document.getElementById('Table279').deleteRow(0);
	document.getElementById('Table279').style.display = "none";
	}
}
function insRow280()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Mediante Sentencia <A href='c-992_2001.htm#1' >C-992-01</A> de 19 de septiembre de 2001, Magistrado Ponente Dr. Rodrigo Escobar Gil, la Corte Constitucional &#160;declar&oacute; est&eacute;se a lo resuelto en la Sentencia <A href='c-809_2001.htm#1' >C-809-01</A>. Expresa la corte en las consideraciones: 'La Corte, en Sentencia C-809-01 de 2001, M.P. Clara In&eacute;s Vargas Hern&aacute;ndez, se pronunci&oacute; en relaci&oacute;n con la ley demandada, por el mismo cargo que ahora se estudia, respecto de los siguientes de los art&iacute;culos acusados: Art&iacute;culos 37, 97 a 130 y 132 a 134. Dichos art&iacute;culos fueron declarados exequibles <span class='i_aj'>'en relaci&oacute;n con los cargos de &iacute;ndole formal analizados en esta providencia'</span> y por consiguiente sobre ellos ha operado el fen&oacute;meno de la cosa juzgada Constitucional.' </p><p>- Par&aacute;grafo 2o. del texto original declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-720_1999.htm#1' >C-720-99</A> del 29 de septiembre de 1999, Magistrado Ponente Dr. Eduardo Cifuentes Mu&ntilde;oz. Este fallo fue aclarado por el Auto 45A de 2000, en el sentido de aclarar que el fallo recae sobre el par&aacute;grafo 2o. del art&iacute;culo 150 y no del 146 como fue publicado. </p> </td></tr></tbody>";
var z=document.getElementById('Table280').rows[0];
if (z==null) {
	var x=document.getElementById('Table280').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table280').style.display = "block";
	}
else {
	document.getElementById('Table280').deleteRow(0);
	document.getElementById('Table280').style.display = "none";
	}
}
function insRow281()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span> </p><p>ARTICULO 150. Del total recaudado por concepto de impuesto, sanciones e intereses, en su jurisdicci&oacute;n, al departamento le corresponde el ochenta por ciento (80%). El veinte por ciento (20%) corresponde a los municipios a que corresponda la direcci&oacute;n informada en la declaraci&oacute;n. </p><p>El Gobierno Nacional determinar&aacute; el m&aacute;ximo n&uacute;mero de d&iacute;as que podr&aacute;n exigir las entidades financieras como reciprocidad por el recaudo del impuesto, entrega de las calcoman&iacute;as y el procedimiento mediante el cual estas abonar&aacute;n a los respectivos entes territoriales y a los Corpes el monto correspondiente. </p><p>PARAGRAFO 1o. Al Distrito Capital le corresponde la totalidad del impuesto recaudado en su jurisdicci&oacute;n. </p><p>PARAGRAFO 2o. Del ochenta por ciento (80%) correspondiente a los departamentos, el cuatro por ciento (4%) se girar&aacute; al Corpes respectivo. </p> </td></tr></tbody>";
var z=document.getElementById('Table281').rows[0];
if (z==null) {
	var x=document.getElementById('Table281').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table281').style.display = "block";
	}
else {
	document.getElementById('Table281').deleteRow(0);
	document.getElementById('Table281').style.display = "none";
	}
}
function insRow282()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Apartes subrayados contenidos en el inciso 1o. y 2o. declarados EXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-987_1999.htm#1' >C-987-99</A> de 9 de diciembre de 1999, Magistrado Ponente Dr. Alejandro Mart&iacute;nez Caballero. </p> </td></tr></tbody>";
var z=document.getElementById('Table282').rows[0];
if (z==null) {
	var x=document.getElementById('Table282').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table282').style.display = "block";
	}
else {
	document.getElementById('Table282').deleteRow(0);
	document.getElementById('Table282').style.display = "none";
	}
}
function insRow283()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 685 de 2001; Art. <A href='ley_0685_2001.htm#227' >227</A> </p><p>Ley 6 de 1992; Art. <A href='ley_0006_1992.htm#122' >122</A></p><p>Decreto <A href='decreto_1631_2006.htm#1' >1631</A> de 2006</p> </td></tr></tbody>";
var z=document.getElementById('Table283').rows[0];
if (z==null) {
	var x=document.getElementById('Table283').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table283').style.display = "block";
	}
else {
	document.getElementById('Table283').deleteRow(0);
	document.getElementById('Table283').style.display = "none";
	}
}
function insRow284()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional:</span> </p><p>- Sentencia No. <A href='c-065_1998.htm#1' >C-065-98</A>, 1998/03/05, M.P. Dr. Fabio Mor&oacute;n D&iacute;az </p> </td></tr></tbody>";
var z=document.getElementById('Table284').rows[0];
if (z==null) {
	var x=document.getElementById('Table284').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table284').style.display = "block";
	}
else {
	document.getElementById('Table284').deleteRow(0);
	document.getElementById('Table284').style.display = "none";
	}
}
function insRow285()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='concepto_tributario_dian_0018452_2003.htm#1' >18452</A> de 2003</p><p>Desde la declaratoria de inexequiblidad del art&iacute;culo 9&deg; de la Ley 366 de 1997 y hasta la expedici&oacute;n de la Ley 488 de 1998, la actividad de explotaci&oacute;n y comercializaci&oacute;n de oro y platino en minas de propiedad privada, estuvo gravada, por encontrarse vigente el art&iacute;culo <A href='ley_0006_1992.htm#122' >122</A> de la Ley 6&ordf; de 1992.</p> </td></tr></tbody>";
var z=document.getElementById('Table285').rows[0];
if (z==null) {
	var x=document.getElementById('Table285').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table285').style.display = "block";
	}
else {
	document.getElementById('Table285').deleteRow(0);
	document.getElementById('Table285').style.display = "none";
	}
}
function insRow286()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado por el art&iacute;culo <A href='ley_1607_2012.htm#198' >198</A> de la Ley 1607 de 2012, 'por la cual se expiden normas en materia tributaria y se dictan otras disposiciones', publicada en el Diario Oficial No. 48.655 de 26 de diciembre de 2012.</p> </td></tr></tbody>";
var z=document.getElementById('Table286').rows[0];
if (z==null) {
	var x=document.getElementById('Table286').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table286').style.display = "block";
	}
else {
	document.getElementById('Table286').deleteRow(0);
	document.getElementById('Table286').style.display = "none";
	}
}
function insRow287()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado EXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-569_2000.htm#1' >C-569-00</A> de 17 de mayo de 2000, Magistrado Ponente Dr. Carlos Gaviria D&iacute;az. </p> </td></tr></tbody>";
var z=document.getElementById('Table287').rows[0];
if (z==null) {
	var x=document.getElementById('Table287').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table287').style.display = "block";
	}
else {
	document.getElementById('Table287').deleteRow(0);
	document.getElementById('Table287').style.display = "none";
	}
}
function insRow288()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Seci&oacute;n Cuarta, Expediente No. 25000-23-37-000-2014-00320-01(<A href='25000-23-37-000-2014-00320-01(23877)_20221207.htm#inicio' >23877</A>) de 7 de diciembre de 2022, C.P. Dra. Stella Jeannette Carvajal Basto.</p> </td></tr></tbody>";
var z=document.getElementById('Table288').rows[0];
if (z==null) {
	var x=document.getElementById('Table288').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table288').style.display = "block";
	}
else {
	document.getElementById('Table288').deleteRow(0);
	document.getElementById('Table288').style.display = "none";
	}
}
function insRow289()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 488 de 1998:</span></p><p>ART&Iacute;CULO 153. Todo aumento del capital suscrito de las sociedades por acciones, inscritas en el Registro Mercantil, est&aacute; sometido al pago del impuesto de registro que establece el art&iacute;culo <A href='ley_0223_1995.htm#226' >226</A> de la Ley 223 de 1995.</p> </td></tr></tbody>";
var z=document.getElementById('Table289').rows[0];
if (z==null) {
	var x=document.getElementById('Table289').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table289').style.display = "block";
	}
else {
	document.getElementById('Table289').deleteRow(0);
	document.getElementById('Table289').style.display = "none";
	}
}
