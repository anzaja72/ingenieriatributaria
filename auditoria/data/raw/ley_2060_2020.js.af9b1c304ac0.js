function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n MINHACIENDA <a href='resolucion_minhacienda_0360_2021.htm#INICIO' title='Resoluci&oacute;n 360 de 2021 MH - Por medio de la cual se subroga la Resolución 1361 del 2 de julio de 2020 y sus modificaciones que definieron el ...' >360</a> de 2021 &#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n MINHACIENDA <a href='resolucion_minhacienda_0360_2021.htm#INICIO' title='Resoluci&oacute;n 360 de 2021 MH - Por medio de la cual se subroga la Resolución 1361 del 2 de julio de 2020 y sus modificaciones que definieron el ...' >360</a> de 2021 &#160;</p> </td></tr></tbody>";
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
