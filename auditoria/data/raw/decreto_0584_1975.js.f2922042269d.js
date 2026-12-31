function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Art&iacute;culos compilados en el Decreto &Uacute;nico Reglamentario 1625 de 2016, por medio del cual se expide el Decreto &Uacute;nico Reglamentario en materia tributaria, publicado en el Diario Oficial No. 50.023 de 11 de octubre de 2016. Debe tenerse en cuenta lo dispuesto por el art&iacute;culo <a href='decreto_1625_2016.htm#3.2.1.1' title='Decreto 1625 de 2016 - Por medio del cual se expide el Decreto Único Reglamentario en materia tributaria, 3.2.1.1' >3.2.1.1</a> del mismo Decreto 1625 de 2016.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <a href='oficio_dian_2487_2017.htm#inicio' title='Of. 2487 de 2017 DIAN - (Tributario) Consideración de industria básica en minería metalurgia extractiva' >2487</a> de 2017</p><p>Concepto Tributario DIAN <a href='concepto_dian_c070217_2002.htm#INICIO' title='Cto. 70217 de 2002 DIAN - (Tributario) ¿Cuáles son los requisitos para la procedencia del descuento en el impuesto sobre la Renta, del impuesto sobre ...' >70217</a> de 2002 &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Consejo de Estado</span></p><p>- Art&iacute;culo declarado NULO por el Consejo de Estado, Secci&oacute;n Cuarta, mediante Sentencia de 16 de diciembre de 1979, Expediente No. 5840, Consejero Ponente Dr. Enrique Low Murtra.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original del Decreto 584 de 1975:</span></p><p>ART&Iacute;CULO 5. Los veh&iacute;culos autom&oacute;viles destinados al servicio p&uacute;blico de taxis que est&aacute;n exentos, son los importados por la Corporaci&oacute;n Financiera del Transporte o con autorizaci&oacute;n de la misma, y los producidos por ensambladoras nacionales de acuerdo a los programas fijados por la Superintendencia de Industria y Comercio.</p> </td></tr></tbody>";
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
