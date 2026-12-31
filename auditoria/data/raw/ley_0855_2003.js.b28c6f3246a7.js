function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Acuerdo DNP 13 de 2012; Art. <a href='acuerdo_dnp_0013_2012.htm#21' title='A. 13 de 2012 DNP - (DEROGADA) - Por el cual se establecen los requisitos para la viabilización, aprobación y ejecución de los proyectos de inversión ..., 21' >21</a> &#160;</p> </td></tr></tbody>";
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
