function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Par&aacute;grafo declarado CONDICIONALMENTE EXEQUIBLE, por los cargos analizados, por la Corte Constitucional mediante Sentencia C-327-19 de 24 de julio de 2019, Magistrado Ponente Dr. Antonio Jos&eacute; Lizarazo Ocampo, <span class='i_aj'>'en el entendido de que el 1% de las viviendas construidas o la &uacute;nica unidad en los proyectos con menos de 100 viviendas para personas en situaci&oacute;n de discapacidad, es la cantidad m&iacute;nima que las autoridades municipales y distritales estar&aacute;n en la obligaci&oacute;n de exigir a todos los proyectos de vivienda que se construyan en su jurisdicci&oacute;n'. </span></p><p>- Expresi&oacute;n &#8220;poblaci&oacute;n minusv&aacute;lida&#8221; declarada CONDICIONALMENTE exequible por La Corte Constitucional mediante Sentencia C-458-15 de 22 de julio de 2015, Magistrada Ponente Dra. Gloria Stella Ortiz Delgado, en el entendido de que deber&aacute; reemplazarse por &#8220;personas en situaci&oacute;n de discapacidad&#8221;.</p><p>- Par&aacute;grafo declarado EXEQUIBLE, por el cargo analizado, por la Corte Constitucional mediante Sentencia C-536-12 de 11 de julio de 2012, Magistrada Ponente Dra. Adriana Mar&iacute;a Guill&eacute;n Arango.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Estatuto Tributario; Art. <A href='estatuto_tributario.htm#126-4' >126-4</A> </p><p>Ley 633 de 2000; Art. <A href='ley_0633_2000.htm#23' >23</A> </p><p>Ley 488 de 1998; Art. <A href='ley_0488_1998.htm#23' >23</A> </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <A href='oficio_dian_2554_2023.htm#INICIO' >2554</A> de 2023</p><p>Oficio Tributario DIAN <A href='oficio_dian_6883_2008.htm#1' >6883</A> de 2008</p> </td></tr></tbody>";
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
