function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Resoluci&oacute;n compilada en la Resoluci&oacute;n <A href='resolucion_dian_0227_2025.htm#0' >227</A> de 23 de septiembre de 2025, 'por la cual se expide la resoluci&oacute;n &Uacute;nica en Materia Tributaria, Aduanera y Cambiaria en lo de competencia de la Unidad Administrativa Especial Direcci&oacute;n de Impuestos y Aduanas Nacionales -DIAN', publicada en el Diario Oficial No. 53.254 de 25 de septiembre de 2025. </p><p>- Modificada por la Resoluci&oacute;n 162 de 2021, 'por la cual se adopta un formato para el env&iacute;o de informaci&oacute;n a cargo de las entidades autorizadas para recaudar y se modifica el Formato 050 de que trata el art&iacute;culo <A href='resolucion_dian_0478_2000.htm#38' >38</A> de la Resoluci&oacute;n 0478 del 2000, modificado por el art&iacute;culo <A href='resolucion_dian_3083_2007.htm#1' >1o</A> de la Resoluci&oacute;n 03083 del 16 de marzo de 2007', publicada en el Diario Oficial No. 51.900 de 27 de diciembre de 2021.</p><p>- Modificada por la Resoluci&oacute;n 83 de 2014, 'por la cual se modifica el art&iacute;culo <A href='resolucion_dian_3083_2007.htm#3' >3</A>o de la Resoluci&oacute;n n&uacute;mero 3083 de 2007', publicada en el Diario Oficial No. 49.105 de 27 de marzo de 2014.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Art&iacute;culo modificado por el art&iacute;culo 1 de la Resoluci&oacute;n 83 de 2014, 'por la cual se modifica el art&iacute;culo <A href='resolucion_dian_3083_2007.htm#3' >3</A>o de la Resoluci&oacute;n n&uacute;mero 3083 de 2007', publicada en el Diario Oficial No. 49.105 de 27 de marzo de 2014.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Resoluci&oacute;n 3083 de 2007:</span></p><p>ART&Iacute;CULO 3. Informaci&oacute;n a suministrar por las Entidades Autorizadas para Recaudar en el Formato 1188. La informaci&oacute;n que debe contener el 'Reporte de Recaudo y Consignaciones de las Entidades Autorizadas para Recaudar', Formato 1188, incluye b&aacute;sicamente: datos generales de la informaci&oacute;n reportada, datos de identificaci&oacute;n del obligado, datos de los valores recaudados y determinaci&oacute;n del saldo pendiente por consignar. </p><p>La informaci&oacute;n a que se refiere el presente art&iacute;culo deber&aacute; enviarse teniendo en cuenta las especificaciones t&eacute;cnicas definidas por la Direcci&oacute;n de Impuestos y Aduanas Nacionales, las cuales estar&aacute;n dispuestas en la p&aacute;gina web de la Direcci&oacute;n de Impuestos y Aduanas Nacionales, en la direcci&oacute;n www.dian.gov.co.</p> </td></tr></tbody>";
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
