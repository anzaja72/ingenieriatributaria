function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>C&oacute;digo de Procedimiento Administrativo y de lo Contencioso Administrativo (Ley 1437 de 2011); Art. <A href='ley_1437_2011.htm#65' >65</A> &#160;</p> </td></tr></tbody>";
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
