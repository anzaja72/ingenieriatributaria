function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo <A href='ley_0006_1992.htm#106' >106</A> de la Ley 6 de 1992, publicada en el Diario Oficial No 40.490, de 30 de junio de 1992, 'por la cual se expiden normas en materia tributaria, se otorgan facultades para emitir t&iacute;tulos de deuda p&uacute;blica interna, se dispone un ajuste de pensiones del sector p&uacute;blico nacional y se dictan otras disposiciones', el cual establece que se adicione las funciones del Director de Aduanas Nacionales, previstas en este art&iacute;culo, con las facultades de que trata el art&iacute;culo 106 de la Ley 6 de 1992. </p> </td></tr></tbody>";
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
