function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto DIAN <A href='oficio_dian_10450_2025.htm#0' >10450</A> de 2025</p> </td></tr></tbody>";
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
