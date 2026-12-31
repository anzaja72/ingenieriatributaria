function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Resoluci&oacute;n compilada en la Resoluci&oacute;n <A href='resolucion_dian_0227_2025.htm#0' >227</A> de 23 de septiembre de 2025, 'por la cual se expide la resoluci&oacute;n &Uacute;nica en Materia Tributaria, Aduanera y Cambiaria en lo de competencia de la Unidad Administrativa Especial Direcci&oacute;n de Impuestos y Aduanas Nacionales -DIAN', publicada en el Diario Oficial No. 53.254 de 25 de septiembre de 2025. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Las facultades deben entenderse a los numerales 2 y 20 del art&iacute;culo <A href='decreto_1742_2020.htm#8' >8</A> del Decreto 1742 de 2020 </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_11801_2025.htm#0' >11801</A> de 2025</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_14610_2025.htm#0' >14610</A> de 2025</p> </td></tr></tbody>";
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
