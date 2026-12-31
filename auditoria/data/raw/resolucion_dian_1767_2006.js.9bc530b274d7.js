function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Resoluci&oacute;n compilada en la Resoluci&oacute;n <A href='resolucion_dian_0227_2025.htm#0' >227</A> de 23 de septiembre de 2025, 'por la cual se expide la resoluci&oacute;n &Uacute;nica en Materia Tributaria, Aduanera y Cambiaria en lo de competencia de la Unidad Administrativa Especial Direcci&oacute;n de Impuestos y Aduanas Nacionales -DIAN', publicada en el Diario Oficial No. 53.254 de 25 de septiembre de 2025. </p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Resoluci&oacute;n DIAN 33 de 2019; Art. <A href='resolucion_dian_0033_2019.htm#5' >5</A>o. Inc. 2o. &#160;&#160;&#160;</p><p>Resoluci&oacute;n DIAN 70 de 2012; Art. <A href='resolucion_dian_0070_2012.htm#3' >3</A>o. Inc. 2o. &#160;</p><p>Resoluci&oacute;n DIAN 12889 de 2007; Art. <A href='resolucion_dian_12889_2007.htm#7' >7</A>o. Par. 5o. &#160;</p><p>Resoluci&oacute;n DIAN 3859 de 2006; Art. <A href='resolucion_dian_3859_2006.htm#5' >5</A>o. Par. 2o</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Concepto Aduanero DIAN <A href='concepto_aduanero_dian_0000021_2008.htm#1' >21</A> de 2008 &#160;</p> </td></tr></tbody>";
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
