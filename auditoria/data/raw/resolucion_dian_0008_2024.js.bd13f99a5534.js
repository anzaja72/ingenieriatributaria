function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_8661_2024.htm#0' >8661</A> de 2024</p><p>Concepto DIAN <A href='oficio_dian_6260_2024.htm#0' >6260</A> de 2024</p><p>Concepto DIAN <A href='oficio_dian_6259_2024.htm#0' >6259</A> de 2024</p><p>Concepto DIAN <A href='oficio_dian_5990_2024.htm#0' >5990</A> de 2024</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_8661_2024.htm#0' >8661</A> de 2024</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_1563_2024.htm#0' >1563</A> de 2024</p><p>Concepto DIAN <A href='oficio_dian_1531_2024.htm#0' >1531</A> de 2024</p> </td></tr></tbody>";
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
