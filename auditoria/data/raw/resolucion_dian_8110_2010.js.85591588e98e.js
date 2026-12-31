function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Modificada por la Resoluci&oacute;n 7788 de 2011, publicada en el Diario Oficial No. 48.130 de 14 de julio de 2011, 'Por la cual se adiciona transitoriamente la Resoluci&oacute;n <A href='resolucion_dian_8110_2010.htm#1' >0008110</A> de agosto 19 de 2010'.</p> </td></tr></tbody>";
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
