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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Consejo de Estado</span></p><p>- Demanda de nulidad contra los renglones renglones 71, 72, 73, 74 y 79 del formulario 110. Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. 11001-03-27-000-2019-00020-00(24572). Niega suspensi&oacute;n provisional mediante Auto de 24/10/2019, Consejero Ponente Dr. &#160;Julio Roberto Piza Rodr&iacute;guez. Niega las pretensiones de la demanda mediante Fallo de 29/04/2020.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Consejo de Estado</span></p><p>- Demanda de nulidad contra este art&iacute;culo. Negada. Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. &#160;11001-03-27-000-2019-00022-00(<A href='11001-03-27-000-2019-00022-00(24580)_20211104.htm#inicio' >24580</A>) de 04/11/2021, Consejera Ponente Dra. Stella Jeannette Carvajal Basto.</p> </td></tr></tbody>";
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
