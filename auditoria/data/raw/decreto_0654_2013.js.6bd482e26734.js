function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span></p><p>- Art&iacute;culos compilados en el Decreto &Uacute;nico Reglamentario 1625 de 2016, por medio del cual se expide el Decreto &Uacute;nico Reglamentario en materia tributaria, publicado en el Diario Oficial No. 50.023 de 11 de octubre de 2016. Debe tenerse en cuenta lo dispuesto por el art&iacute;culo <A href='decreto_1625_2016.htm#3.2.1.1' >3.2.1.1</A> del mismo Decreto 1625 de 2016.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- En criterio del editor para la interpretaci&oacute;n de este par&aacute;grafo debe tenerse en cuenta que el par&aacute;grafo 2 del art&iacute;culo 5 del Decreto 4956 de 2011 (por este decreto derogado) fue declarado NULO por el Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. 19715 de 9 de marzo de 2017, Consejero Ponente Dr. Hugo Fernando Bastidas B&aacute;rcenas. </p><p>Sostiene la Sala:</p><p><span class='i_aj'>'Pero s&iacute; resulta contrario a la Ley anti tr&aacute;mites que el par&aacute;grafo del art&iacute;culo 5&ordm; del Decreto 4956 de 2011 exija el RUT peri&oacute;dicamente porque, conforme lo precisa el par&aacute;grafo del art&iacute;culo <A href='decreto_0019_2012.htm#9' >9</A> del Decreto Ley 019 de 2012, a partir del primero de enero de 2013, ninguna entidad puede exigir a los particulares, para efectos de tr&aacute;mites y procedimientos, el suministro de informaci&oacute;n que repose en los archivos de otra entidad. En consecuencia, la Sala anular&aacute; esta disposici&oacute;n.</span></p><p><span class='i_aj'>La Sala aclara, adem&aacute;s, que el usuario industrial tendr&aacute; derecho a gozar de la exenci&oacute;n a partir de la vigencia de la ley, pues, se reitera, el beneficio tributario nace a partir de la publicaci&oacute;n de la Ley <A href='ley_1450_2011.htm#INICIO' >1450</A> de 2011 en favor de quienes ostenten la condici&oacute;n de usuarios industriales del servicio de gas natural domiciliario, cuya actividad econ&oacute;mica principal corresponda a los c&oacute;digos 011 a 456 de la Resoluci&oacute;n 432 de 2008. De manera que, no es constitucionalmente plausible interpretar que la medida de exigir el RUT se hace para obtener el beneficio o para conservarlo. Se exige, simplemente, para verificar una condici&oacute;n que exige la ley: la de ser usuario industrial del servicio de gas'</span></p> </td></tr></tbody>";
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
