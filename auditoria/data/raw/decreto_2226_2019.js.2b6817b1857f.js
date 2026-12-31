function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Decreto INEXEQUIBLE por consecuencia, al haber sido declarada INEXEQUIBLE la Ley 1951 de 2019 -Crea el Ministirio- y el art&iacute;culo 125 de la Ley 1955 de 2019, &#160;con efectos diferidos a dos legislaturas completas, contadas a partir del 20 de julio de 2021, por la Corte Constitucional mediante Sentencia <a href='c-047_2021.htm#INICIO' >C-047-21</a> de 4 de marzo de 2021, Magistrado Ponente Dr. Antonio Jos&eacute; Lizarazo Ocampo. </p> </td></tr></tbody>";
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
