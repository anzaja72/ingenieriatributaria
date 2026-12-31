function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio DIAN <a href='oficio_dian_903874_2021.htm#INICIO' title='Of. 903874 de 2021 DIAN - (Tributario) Factura electrónica de venta como título valor' >903874</a> de 2021</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <a href='oficio_dian_903874_2021.htm#INICIO' title='Of. 903874 de 2021 DIAN - (Tributario) Factura electrónica de venta como título valor' >903874</a> de 2021</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio DIAN <a href='oficio_dian_903874_2021.htm#INICIO' title='Of. 903874 de 2021 DIAN - (Tributario) Factura electrónica de venta como título valor' >903874</a> de 2021</p> </td></tr></tbody>";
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
