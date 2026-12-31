function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Destaca el editor que el el par&aacute;grafo del art&iacute;culo <a href='decreto_0806_2020.htm#9' title='Decreto 806 de 2020 - Por el cual se adoptan medidas para implementar las tecnologías de la información y las comunicaciones en las actuaciones ..., 9' >9</a> del Decreto Legislativo <a href='decreto_0806_2020.htm#inicio' title='Decreto 806 de 2020 - Por el cual se adoptan medidas para implementar las tecnologías de la información y las comunicaciones en las actuaciones ...' >806</a> de 2020 que establecia: <span class='i_aj'>'Cuando una parte acredite haber enviado un escrito del cual deba correrse traslado a los dem&aacute;s sujetos procesales, mediante la remisi&oacute;n de la copia por un canal digital, se prescindir&aacute; del traslado por Secretar&iacute;a, el cual se entender&aacute; realizado a los dos (2) d&iacute;as h&aacute;biles siguientes al del env&iacute;o del mensaje y el t&eacute;rmino respectivo empezar&aacute; a correr a partir del d&iacute;a siguiente'. Fu&eacute; </span>declarado CONDICIONALMENTE exequible, <span class='i_aj'>'en el entendido de que el t&eacute;rmino all&iacute; dispuesto empezar&aacute; a contarse cuando el iniciador recepcione acuse de recibo o se pueda por otro medio constatar el acceso del destinatario al mensaje'</span>, por la Corte Constitucional mediante Sentencia <a href='c-420_2020.htm#INICIO' >C-420-20</a> de 24 de septiembre de 2020, Magistrado Ponente Dr. Richard Ram&iacute;rez Grisales.</p> </td></tr></tbody>";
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
