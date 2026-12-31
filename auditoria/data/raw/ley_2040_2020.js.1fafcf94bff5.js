function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 2040 de 2020; Art. <A href='ley_2040_2020.htm#8' >8</A> Par. 2 </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por ineptitud de la demanda, mediante Sentencia C-270-21 de 11 de agosto de 2021, Magistrada Ponente Dra. Cristina Pardo Schlesinger.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Decreto 1415 de 2021; (DUR 1083 de 2015; Art. &#160;<A href='decreto_1083_2015.htm#2.2.12.1.2.2' >2.2.12.1.2.2</A> ; Art. &#160;<A href='decreto_1083_2015.htm#2.2.12.1.2.4' >2.2.12.1.2.4</A> ; Art. <A href='decreto_1083_2015.htm#2.2.12.1.2.5' >2.2.12.1.2.5</A> ; Art. &#160;<A href='decreto_1083_2015.htm#2.2.12.1.2.6' >2.2.12.1.2.6</A>)</p> </td></tr></tbody>";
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
