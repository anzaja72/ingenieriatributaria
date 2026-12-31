function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Art&iacute;culos compilados en el Decreto &Uacute;nico Reglamentario 1625 de 2016, por medio del cual se expide el Decreto &Uacute;nico Reglamentario en materia tributaria, publicado en el Diario Oficial No. 50.023 de 11 de octubre de 2016. Debe tenerse en cuenta lo dispuesto por el art&iacute;culo <A href='decreto_1625_2016.htm#3.2.1.1' >3.2.1.1</A> del mismo Decreto 1625 de 2016.</p><p>- Modificado por el Decreto 207 de 1995, publicado en el Diario Oficial No. 41690 de 27 de enero de 1995, 'por el cual se aclara el art&iacute;culo <A href='decreto_2913_1991.htm#2' >2</A>o del Decreto 2913 de 1991'</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- El art&iacute;culo 1 del Decreto 207 de 1995, publicado en el Diario Oficial No. 41690 de 27 de enero de 1995, establece: </p><p>'ART&Iacute;CULO 1. Acl&aacute;rase el art&iacute;culo <A href='decreto_2913_1991.htm#2' >2</A>o del Decreto 2913 de 1991 en el sentido de que los sistemas de depreciaci&oacute;n establecidos por la Superintendencia Bancaria para las compa&ntilde;&iacute;as de leasing, tienen efecto en la determinaci&oacute;n del impuesto sobre la renta, sin perjuicio de lo previsto en normas superiores con relaci&oacute;n al r&eacute;gimen de ajustes por inflaci&oacute;n. </p><p>'De acuerdo con el par&aacute;grafo segundo del art&iacute;culo <A href='estatuto_tributario.htm#329' >329</A> de los art&iacute;culos <A href='estatuto_tributario.htm#340' >340</A>, <A href='estatuto_tributario.htm#348' >348</A> y <A href='estatuto_tributario.htm#350' >350</A> del Estatuto Tributario y <A href='decreto_2075_1992.htm#1' >1</A>o, <A href='decreto_2075_1992.htm#17' >17</A> y <A href='decreto_2075_1992.htm#33' >33</A> del Decreto 2075 de 1992, los contribuyentes del impuesto sobre la renta deben incluir en sus declaraciones de renta, como ingresos gravables o gastos deducibles, las utilidades o p&eacute;rdidas por exposici&oacute;n a la inflaci&oacute;n representadas en el saldo de la cuenta de correcci&oacute;n monetaria fiscal. '</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <A href='oficio_dian_90551_2007.htm#1' >90551</A> de 2007</p> </td></tr></tbody>";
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
