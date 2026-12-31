function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Resoluci&oacute;n compilada en la Resoluci&oacute;n <A href='resolucion_dian_0227_2025.htm#0' >227</A> de 23 de septiembre de 2025, 'por la cual se expide la resoluci&oacute;n &Uacute;nica en Materia Tributaria, Aduanera y Cambiaria en lo de competencia de la Unidad Administrativa Especial Direcci&oacute;n de Impuestos y Aduanas Nacionales -DIAN', publicada en el Diario Oficial No. 53.254 de 25 de septiembre de 2025. </p><p>- Mediante la Resoluci&oacute;n <A href='resolucion_dian_0004_2019.htm#inicio' >4</A> de 2019, 'se prescriben y habilitan unos formularios para el cumplimiento de las obligaciones tributarias en el a&ntilde;o 2019', publicada en el Diario Oficial No. 50.844 de 22 de enero de 2019.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n DIAN <A href='resolucion_dian_0040_2018.htm#INICIO' >40</A> de 2018</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n DIAN 23 de 2022; Art. <A href='resolucion_dian_0023_2022.htm#1' >1</A> &#160;</p><p>Resoluci&oacute;n DIAN 23 de 2022; Art. <A href='resolucion_dian_0023_2022.htm#1' >1</A> &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_1930_2019.htm#INICIO' >1930</A> de 2019 &#160;</p> </td></tr></tbody>";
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
