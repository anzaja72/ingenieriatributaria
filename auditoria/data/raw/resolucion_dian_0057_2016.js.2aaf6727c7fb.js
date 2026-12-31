function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Resoluci&oacute;n derogada por el art&iacute;culo <A href='resolucion_dian_0004_2022.htm#3' >3</A> de la Resoluci&oacute;n 4 de 2022, 'por la cual se establece el listado de Bolsas de Valores de reconocida idoneidad internacional para efectos del art&iacute;culo <A href='estatuto_tributario.htm#12-1' >12-1</A> del Estatuto Tributario', publicada en el Diario Oficial No. 51.920 de 17 de enero de 2022.</p> </td></tr></tbody>";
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
