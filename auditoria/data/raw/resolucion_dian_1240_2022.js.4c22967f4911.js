function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_6960_2024.htm#0' >6960</A> de 2024</p> </td></tr></tbody>";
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
