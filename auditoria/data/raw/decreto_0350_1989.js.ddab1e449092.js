function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>1. Derogado por el Art&iacute;culo <a href='ley_0222_1995.htm#242' title='Ley 222 de 1995 - Por la cual se modifica el Libro II del Código de Comercio, se expide un nuevo régimen de Procesos Concursales y se dictan otras ..., 242' >242</a> de la Ley 222 de 1995, publicada en el Diario Oficial No. 42.156 de 20 de diciembre de 1995, 'Por la cual se modifica el Libro II del C&oacute;digo de Comercio, se expide un nuevo r&eacute;gimen de procesos concursales y se dictan otras disposiciones'.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto Tributario DIAN <a href='concepto_tributario_dian_0000017_1990.htm#1' title='Cto. 17 de 1990 DIAN - (Tributario) ¿cuál es el criterio de la Dirección General de Impuestos Nacionales acerca del alcance del artículo 845 del ..., 1' >17</a> de 1990</p> </td></tr></tbody>";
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
