function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span> </p><p>3. Derogada por el art&iacute;culo <a href='ley_1004_2005.htm#13' title='Ley 1004 de 2005 - Por la cual se modifican un régimen especial para estimular la inversión y se dictan otras disposiciones, 13' >13</a> de la Ley 1004 de 2005, 'por la cual se modifican un r&eacute;gimen especial para estimular la inversi&oacute;n y se dictan otras disposiciones', publicada en el Diario Oficial No. 46.138 de 31 de diciembre de 2005.</p><p>2. Modificada por la Ley <a href='ley_0863_2003.htm#1' title='Ley 863 de 2003 - Por la cual se establecen normas tributarias, aduaneras, fiscales y de control para estimular el crecimiento económico y el ..., 1' >863</a> de 2003, 'por la cual se establecen normas tributarias, aduaneras, fiscales y de control para estimular el crecimiento econ&oacute;mico y el saneamiento de las finanzas p&uacute;blicas', publicada en el Diario Oficial No. 45.415 de 29 de diciembre de 2003. </p><p>1. Modificada por el Art&iacute;culo 30 la Ley 7 de 1991, 'por la cual se dictan normas generales a las cuales debe sujetarse el Gobierno Nacional para regular el comercio exterior del pa&iacute;s, se crea el Ministerio de Comercio Exterior, se determina la composici&oacute;n y funciones del Consejo Superior de Comercio Exterior, se crean el Banco de Comercio Exterior y el Fondo de Modernizaci&oacute;n Econ&oacute;mica, se confieren unas autorizaciones y se dictan otras disposiciones', publicada en el Diario Oficial No. 39.632 de 16 de enero de 1991.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Art&iacute;culo derogado en lo referente a usuarios industriales de bienes de las zonas francas, a partir del 31 de diciembre de 2006, por el art&iacute;culo <a href='ley_0863_2003.htm#69' title='Ley 863 de 2003 - Por la cual se establecen normas tributarias, aduaneras, fiscales y de control para estimular el crecimiento económico y el ..., 69' >69</a> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415 de 29 de diciembre de 2003.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto Tributario DIAN <a href='concepto_tributario_dian_0043487_2004.htm#1' title='Cto. 43487 de 2004 DIAN - (Tributario) ¿Cuál es el efecto de la declaratoria de nulidad del inciso tercero y parágrafo del artículo 56 del decreto ..., 1' >43487</a> de 2004</p> </td></tr></tbody>";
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
