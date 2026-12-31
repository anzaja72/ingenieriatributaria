function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Modificada por la Resoluci&oacute;n <A href='resolucion_dian_1096_2022.htm#inicio' >1096</A> de 2022, 'por la cual se modifica el instructivo del formulario No. 160 &#8220;Declaraci&oacute;n Anual de Activos en el Exterior&#8221; prescrito mediante Resoluci&oacute;n 00<A href='resolucion_dian_0013_2017.htm#INICIO' >0013</A> de marzo 3 de 2017 y habilitado con la Resoluci&oacute;n 0<A href='resolucion_dian_0004_2019.htm#INICIO' >0004</A> del 15 de enero de 2019 y modificado con la Resoluci&oacute;n 00<A href='resolucion_dian_0023_2022.htm#INICIO' >0023</A> del 1 de febrero de 2022', publicada en el Diario Oficial No. 52.103 de 22 de julio de 2022.</p><p>- Modificada por la Resoluci&oacute;n <A href='resolucion_dian_0023_2022.htm#INICIO' >23</A> de 2022, 'por la cual se modifica el instructivo del Formulario n&uacute;mero 160 &#8220;Declaraci&oacute;n Anual de Activos en el Exterior&#8221; prescrito mediante Resoluci&oacute;n 00<A href='resolucion_dian_0013_2017.htm#INICIO' >0013</A> de marzo 3 de 2017 y habilitado con la Resoluci&oacute;n 0<A href='resolucion_dian_0004_2019.htm#INICIO' >0004</A> del 15 de enero de 2019 y se habilita para el a&ntilde;o gravable 2022 el Formulario n&uacute;mero 445 &#8220;Impuesto Complementario de Normalizaci&oacute;n Tributaria&#8221; prescrito mediante Resoluci&oacute;n 00<A href='resolucion_dian_0045_2020.htm#INICIO' >0045</A> del 7 de mayo de 2020', publicada en el Diario Oficial No. 51.936 de 2 de febrero de 2022.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n DIAN 2 de 2018; Art. <A href='resolucion_dian_0002_2018.htm#5' >5</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n DIAN 2 de 2018; Art. <A href='resolucion_dian_0002_2018.htm#6' >6</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n DIAN <A href='resolucion_dian_0002_2018.htm#inicio' >2</A> de 2018; Art. </p> </td></tr></tbody>";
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
