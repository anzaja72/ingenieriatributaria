function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>NOTAS DE VIGENCIA:</span> </p><p>- Modificada por el Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, 'Por el cual se liquida el Presupuesto General de la Naci&oacute;n para la vigencia fiscal de 2006, se detallan las apropiaciones y se clasifican y definen los gastos'</p><p>- Modificada por la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005, 'Por la cual se decreta el presupuesto de rentas y recursos de capital y la ley de apropiaciones para la vigencia fiscal del 1o de enero al 31 de diciembre de 2006'</p><p>- Modificada por la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004, 'Por medio de la cual se prorroga la vigencia de la Ley <A href='ley_0716_2001.htm#1' >716</A> de 2001, prorrogada y modificada por la Ley <A href='ley_0863_2003.htm#1' >863</A> de 2003 y se modifican algunas de sus disposiciones'</p><p>- Modificada por la Ley <A href='ley_0863_2003.htm#66' >863</A> de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003, 'Por la cual se establecen normas tributarias, aduaneras, fiscales y de control para estimular el crecimiento econ&oacute;mico y el saneamiento de las finanzas p&uacute;blicas'.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'.</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 79 -INEXEQUIBLE- de la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001 &lt;sic&gt;, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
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
function insRow4()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table4').rows[0];
if (z==null) {
	var x=document.getElementById('Table4').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table4').style.display = "block";
	}
else {
	document.getElementById('Table4').deleteRow(0);
	document.getElementById('Table4').style.display = "none";
	}
}
function insRow5()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este art&iacute;culo por carencia actual del objeto, mediante Sentencia <A href='c-112_2006.htm#1' >C-112-06</A> de 22 de febrero de 2006, Magistrado Ponente Dr. &Aacute;lvaro Tafur Galvis. </p> </td></tr></tbody>";
var z=document.getElementById('Table5').rows[0];
if (z==null) {
	var x=document.getElementById('Table5').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table5').style.display = "block";
	}
else {
	document.getElementById('Table5').deleteRow(0);
	document.getElementById('Table5').style.display = "none";
	}
}
function insRow6()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_1282_2002.htm#1' >1282</A> de 2002 </p> </td></tr></tbody>";
var z=document.getElementById('Table6').rows[0];
if (z==null) {
	var x=document.getElementById('Table6').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table6').style.display = "block";
	}
else {
	document.getElementById('Table6').deleteRow(0);
	document.getElementById('Table6').style.display = "none";
	}
}
function insRow7()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table7').rows[0];
if (z==null) {
	var x=document.getElementById('Table7').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table7').style.display = "block";
	}
else {
	document.getElementById('Table7').deleteRow(0);
	document.getElementById('Table7').style.display = "none";
	}
}
function insRow8()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table8').rows[0];
if (z==null) {
	var x=document.getElementById('Table8').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table8').style.display = "block";
	}
else {
	document.getElementById('Table8').deleteRow(0);
	document.getElementById('Table8').style.display = "none";
	}
}
function insRow9()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 863 de 2003; Art. <A href='ley_0863_2003.htm#65' >65</A></p> </td></tr></tbody>";
var z=document.getElementById('Table9').rows[0];
if (z==null) {
	var x=document.getElementById('Table9').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table9').style.display = "block";
	}
else {
	document.getElementById('Table9').deleteRow(0);
	document.getElementById('Table9').style.display = "none";
	}
}
function insRow10()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1066 de 2006; Art. <A href='ley_1066_2006.htm#19' >19</A></p> </td></tr></tbody>";
var z=document.getElementById('Table10').rows[0];
if (z==null) {
	var x=document.getElementById('Table10').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table10').style.display = "block";
	}
else {
	document.getElementById('Table10').deleteRow(0);
	document.getElementById('Table10').style.display = "none";
	}
}
function insRow11()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-1083-05, &#160;mediante Sentencia C-651-06 de 9 de agosto de 2006, Magistrada Ponente Dra. Clara In&eacute;s Vargas Hern&aacute;ndez. Fallo inhibitorio con respecto a los dem&aacute;s cargos.</p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este inciso, mediante Sentencia <A href='c-324_2006.htm#1' >C-324-06</A> de 24 de abril de 2006, Magistrado Ponente Dr. Marco Gerardo Monroy Cabra &lt;por haber perdido su fundamento l&oacute;gico: declaratoria de inexequibilidad de los incisos segundo y cuarto del par&aacute;grafo 3&deg; del art&iacute;culo 2&deg; de la Ley 901 de 2004&gt;.</p> </td></tr></tbody>";
var z=document.getElementById('Table11').rows[0];
if (z==null) {
	var x=document.getElementById('Table11').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table11').style.display = "block";
	}
else {
	document.getElementById('Table11').deleteRow(0);
	document.getElementById('Table11').style.display = "none";
	}
}
function insRow12()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-1083-05, &#160;mediante Sentencia C-651-06 de 9 de agosto de 2006, Magistrada Ponente Dra. Clara In&eacute;s Vargas Hern&aacute;ndez. </p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-1083-05, mediante Sentencia <A href='c-324_2006.htm#1' >C-324-06</A> de 24 de abril de 2006, Magistrado Ponente Dr. Marco Gerardo Monroy Cabra.</p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este inciso por carencia actual del objeto, mediante Sentencia <A href='c-112_2006.htm#1' >C-112-06</A> de 22 de febrero de 2006, Magistrado Ponente Dr. &Aacute;lvaro Tafur Galvis.</p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-1083-05, mediante Sentencia <A href='c-1178_2005.htm#1' >C-1178-05</A> de 17 de noviembre de 2005, Magistrado Ponente Dr. Jaime Ara&uacute;jo Renter&iacute;a.</p><p>- Inciso 2. declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1083_2005.htm#1' >C-1083-05</A> de 24 de octubre de 2005, Magistrado Ponente Dr. Jaime Ara&uacute;jo Renter&iacute;a.</p> </td></tr></tbody>";
var z=document.getElementById('Table12').rows[0];
if (z==null) {
	var x=document.getElementById('Table12').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table12').style.display = "block";
	}
else {
	document.getElementById('Table12').deleteRow(0);
	document.getElementById('Table12').style.display = "none";
	}
}
function insRow13()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 901 de 2004</span></p><p>&lt;INCISO 2&gt; Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos, hasta tanto demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p> </td></tr></tbody>";
var z=document.getElementById('Table13').rows[0];
if (z==null) {
	var x=document.getElementById('Table13').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table13').style.display = "block";
	}
else {
	document.getElementById('Table13').deleteRow(0);
	document.getElementById('Table13').style.display = "none";
	}
}
function insRow14()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este inciso, mediante Sentencia <A href='c-324_2006.htm#1' >C-324-06</A> de 24 de abril de 2006, Magistrado Ponente Dr. Marco Gerardo Monroy Cabra &lt;por haber perdido su fundamento l&oacute;gico: declaratoria de inexequibilidad de los incisos segundo y cuarto del par&aacute;grafo 3&deg; del art&iacute;culo 2&deg; de la Ley 901 de 2004&gt;.</p> </td></tr></tbody>";
var z=document.getElementById('Table14').rows[0];
if (z==null) {
	var x=document.getElementById('Table14').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table14').style.display = "block";
	}
else {
	document.getElementById('Table14').deleteRow(0);
	document.getElementById('Table14').style.display = "none";
	}
}
function insRow15()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1066 de 2006; Art. <A href='ley_1066_2006.htm#2' >2</A>o. Num. 5o.</p> </td></tr></tbody>";
var z=document.getElementById('Table15').rows[0];
if (z==null) {
	var x=document.getElementById('Table15').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table15').style.display = "block";
	}
else {
	document.getElementById('Table15').deleteRow(0);
	document.getElementById('Table15').style.display = "none";
	}
}
function insRow16()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-1083-05, mediante Sentencia <A href='c-324_2006.htm#1' >C-324-06</A> de 24 de abril de 2006, Magistrado Ponente Dr. Marco Gerardo Monroy Cabra.</p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-1083-05, mediante Sentencia <A href='c-1178_2005.htm#1' >C-1178-05</A> de 17 de noviembre de 2005, Magistrado Ponente Dr. Jaime Ara&uacute;jo Renter&iacute;a.</p><p>- Inciso 4. declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-1083_2005.htm#1' >C-1083-05</A> de 24 de octubre de 2005, Magistrado Ponente Dr. Jaime Ara&uacute;jo Renter&iacute;a.</p> </td></tr></tbody>";
var z=document.getElementById('Table16').rows[0];
if (z==null) {
	var x=document.getElementById('Table16').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table16').style.display = "block";
	}
else {
	document.getElementById('Table16').deleteRow(0);
	document.getElementById('Table16').style.display = "none";
	}
}
function insRow17()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto modificado por la Ley 901 de 2004</span></p><p>&lt;INCISO 4&gt; La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p> </td></tr></tbody>";
var z=document.getElementById('Table17').rows[0];
if (z==null) {
	var x=document.getElementById('Table17').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table17').style.display = "block";
	}
else {
	document.getElementById('Table17').deleteRow(0);
	document.getElementById('Table17').style.display = "none";
	}
}
function insRow18()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre este inciso, mediante Sentencia <A href='c-324_2006.htm#1' >C-324-06</A> de 24 de abril de 2006, Magistrado Ponente Dr. Marco Gerardo Monroy Cabra 'por haber perdido su fundamento l&oacute;gico: declaratoria de inexequibilidad de los incisos segundo y cuarto del par&aacute;grafo 3&deg; del art&iacute;culo 2&deg; de la Ley 901 de 2004'.</p> </td></tr></tbody>";
var z=document.getElementById('Table18').rows[0];
if (z==null) {
	var x=document.getElementById('Table18').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table18').style.display = "block";
	}
else {
	document.getElementById('Table18').deleteRow(0);
	document.getElementById('Table18').style.display = "none";
	}
}
function insRow19()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Par&aacute;grafo 3. modificado por la Ley 901 de 2004 declarado EXEQUIBLE, por el cargo analizado, salvo los incisos 2 y 4 declarados INEXEQUIBLES por la Corte Constitucional mediante Sentencia <A href='c-1083_2005.htm#1' >C-1083-05</A> de 24 de octubre de 2005, Magistrado Ponente Dr. Jaime Ara&uacute;jo Renter&iacute;a. </p><p>La misma Sentencia declar&oacute; estarse a lo resuelto en la Sentencia C-877-05, por el cargo de violaci&oacute;n de la reserva de ley estatutaria. </p><p>- Par&aacute;grafo 3o. modificado por la Ley 901 de 2004, declarado EXEQUIBLE por el cargo analizado, por la Corte Constitucional mediante Sentencia <A href='c-877_2005.htm#1' >C-877-05</A> de 23 de agosto de 2005, Magistrado Ponente Dr. Jaime C&oacute;rdoba Trivi&ntilde;o.</p> </td></tr></tbody>";
var z=document.getElementById('Table19').rows[0];
if (z==null) {
	var x=document.getElementById('Table19').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table19').style.display = "block";
	}
else {
	document.getElementById('Table19').deleteRow(0);
	document.getElementById('Table19').style.display = "none";
	}
}
function insRow20()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- El editor destaca lo dispuesto en el art&iacute;culo <A href='ley_1066_2006.htm#2' >2</A>, numeral 5 de la Ley 1066 de 2006, publicada en el Diario Oficial No. 46.344 de 29 de julio de 2006, 'Por la cual se dictan normas para la normalizaci&oacute;n de la cartera p&uacute;blica y se dictan otras disposiciones', el cual dispone:</p><p><span class='i_aj'>'ART&Iacute;CULO <A href='ley_1066_2006.htm#2' >2</A>o. OBLIGACIONES DE LAS ENTIDADES P&Uacute;BLICAS QUE TENGAN CARTERA A SU FAVOR. Cada una de las entidades p&uacute;blicas que de manera permanente tengan a su cargo el ejercicio de las actividades y funciones administrativas o la prestaci&oacute;n de servicios del Estado y que dentro de estas tengan que recaudar rentas o caudales p&uacute;blicos del nivel nacional o territorial deber&aacute;n:</span></p><p><span class='i_aj'>...</span></p><p><span class='i_aj'>5. Reportar a la Contadur&iacute;a General de la Naci&oacute;n, en las mismas condiciones establecidas en la Ley 901 de 2004, aquellos deudores que hayan incumplido los acuerdos de pagos con ellas realizadas, con el fin de que dicha entidad los identifique por esa causal en el Bolet&iacute;n de Deudores Morosos del Estado.'</span></p><p>- En criterio del editor para la interpretaci&oacute;n de este Art&iacute;culo debe tenerse en cuenta lo dispuesto por el Art&iacute;culo 11 de la Ley 901 de 2004, 'por medio de la cual se prorroga la vigencia de la Ley 716 de 2001, prorrogada y modificada por la Ley 863 de 2003 y se modifican algunas de sus disposiciones', publicada en el Diario Oficial No. 45.622 de 27 de julio de 2004.</p><p>El texto original del Art&iacute;culo 11 de la Ley 901 de 2004 establece (subrayas del editor):</p><p>'ART&Iacute;CULO 11. VIGENCIA Y DEROGATORIAS. La presente ley rige a partir de la fecha de su publicaci&oacute;n, su vigencia ser&aacute; hasta el treinta y uno (31) de diciembre de dos mil cinco (2005), <U>con excepci&oacute;n del par&aacute;grafo 3o del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>o</U> y el art&iacute;culo <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001 y los art&iacute;culos 10 y 11 de la presente ley y deroga las dem&aacute;s normas que le sean contrarias'.</p><p>- En criterio del editor para la interpretaci&oacute;n de este Art&iacute;culo debe tenerse en cuenta lo dispuesto por el Art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, 'por la cual se establecen normas tributarias, aduaneras, fiscales y de control para estimular el crecimiento econ&oacute;mico y el saneamiento de las finanzas p&uacute;blicas', publicada en el Diario Oficial No. 45.415 de 29 de diciembre de 2003.</p><p>El texto original del Art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> mencionado, establece:</p><p>'ART&Iacute;CULO <A href='ley_0863_2003.htm#66' >66</A>. INFORMACI&Oacute;N CONTABLE DEPURADA. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los Art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el Par&aacute;grafo 3&ordm;-, <A href='ley_0716_2001.htm#5' >5</A>&ordm;, <A href='ley_0716_2001.htm#6' >6</A>&ordm;, <A href='ley_0716_2001.htm#7' >7</A>&ordm;, <A href='ley_0716_2001.htm#8' >8</A>&ordm; y <A href='ley_0716_2001.htm#9' >9</A>&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>'PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>'Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>'El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>'La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>'Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico'.</p> </td></tr></tbody>";
var z=document.getElementById('Table20').rows[0];
if (z==null) {
	var x=document.getElementById('Table20').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table20').style.display = "block";
	}
else {
	document.getElementById('Table20').deleteRow(0);
	document.getElementById('Table20').style.display = "none";
	}
}
function insRow21()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- Art&iacute;culo modificado por el Art&iacute;culo 2 de Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004.</p><p>El art&iacute;culo 1 de la Ley 901 de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>El art&iacute;culo 11 de la Ley 901 de 2004 dispone:</p><p>'ART&Iacute;CULO 11. La presente ley rige a partir de la fecha de su publicaci&oacute;n, su vigencia ser&aacute; hasta el treinta y uno (31) de diciembre de dos mil cinco (2005), con excepci&oacute;n del par&aacute;grafo 3o del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>o y el art&iacute;culo <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001 y los art&iacute;culos 10 y 11 de la presente ley y deroga las dem&aacute;s normas que le sean contrarias. </p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#65' >65</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 65. Con el prop&oacute;sito de lograr la depuraci&oacute;n de las bases de datos de los contribuyentes y responsables de informaci&oacute;n tributaria, prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#10' >10</A> y <A href='ley_0716_2001.htm#11' >11</A> de la Ley 716 de 2001.</p><p>Cuando en el marco de lo previsto en el literal b) del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>&ordm; de la Ley 716 de 2001, se den los presupuestos relacionados con la terminaci&oacute;n del proceso de jurisdicci&oacute;n coactiva por prescripci&oacute;n de la acci&oacute;n, esta podr&aacute; ser decretada de oficio y se archivar&aacute; el expediente respectivo'. </p> </td></tr></tbody>";
var z=document.getElementById('Table21').rows[0];
if (z==null) {
	var x=document.getElementById('Table21').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table21').style.display = "block";
	}
else {
	document.getElementById('Table21').deleteRow(0);
	document.getElementById('Table21').style.display = "none";
	}
}
function insRow22()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p><p>- La Corte Constitucional se declar&oacute; INHIBIDA de fallar sobre el &#160;Inciso 2o. del Par&aacute;grafo del Art&iacute;culo 66 de la Ley 863 de 2003 por carencia actual del objeto, mediante Sentencia <A href='c-153_2005.htm#1' >C-153-05</A> de 22 de febrero de 2005, Magistrado Ponente Dr. &#160;&Aacute;lvaro Tafur Galvis. En las razones de su fallo, expresa la Corte: 'La Corte verific&oacute; que las disposiciones que actualmente regulan el Bolet&iacute;n de deudores morosos del estado est&aacute;n contenidas en el par&aacute;grafo 3 del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>&ordm; de la Ley 716 de 2001, tal como qued&oacute; modificado por el art&iacute;culo 2&ordm; de la Ley 901 de 2004, que &#160;a su vez, subrog&oacute; las disposiciones que en el mismo sentido se conten&iacute;an en el par&aacute;grafo del art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, las cuales, en consecuencia, actualmente no se encuentran produciendo efectos jur&iacute;dicos'.</p> </td></tr></tbody>";
var z=document.getElementById('Table22').rows[0];
if (z==null) {
	var x=document.getElementById('Table22').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table22').style.display = "block";
	}
else {
	document.getElementById('Table22').deleteRow(0);
	document.getElementById('Table22').style.display = "none";
	}
}
function insRow23()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 863 de 2003; Art. <A href='ley_0863_2003.htm#66' >66</A> </p> </td></tr></tbody>";
var z=document.getElementById('Table23').rows[0];
if (z==null) {
	var x=document.getElementById('Table23').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table23').style.display = "block";
	}
else {
	document.getElementById('Table23').deleteRow(0);
	document.getElementById('Table23').style.display = "none";
	}
}
function insRow24()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <A href='oficio_dian_2854_2006.htm#1' >2854</A> de 2006</p> </td></tr></tbody>";
var z=document.getElementById('Table24').rows[0];
if (z==null) {
	var x=document.getElementById('Table24').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table24').style.display = "block";
	}
else {
	document.getElementById('Table24').deleteRow(0);
	document.getElementById('Table24').style.display = "none";
	}
}
function insRow25()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 4. Las entidades p&uacute;blicas depurar&aacute;n los valores contables que resulten de la actuaci&oacute;n anterior, cuando corresponda a alguna de las siguientes condiciones:</p><p>a) Los valores que afectan la situaci&oacute;n patrimonial y no representan derechos, bienes u obligaciones ciertos para la entidad;</p><p>b) Los derechos u obligaciones que no obstante su existencia no es posible ejercer los derechos por jurisdicci&oacute;n coactiva;</p><p>c) Que correspondan a derechos u obligaciones con una antig&uuml;edad tal que no es posible ejercer su exigibilidad, por cuanto operan los fen&oacute;menos de prescripci&oacute;n o caducidad;</p><p>d) Los derechos u obligaciones que carecen de documentos soporte id&oacute;neos que permitan adelantar los procedimientos pertinentes para su cobro o pago;</p><p>e) Cuando no haya sido posible legalmente imputarle a persona alguna el valor por p&eacute;rdida de los bienes o derechos;</p><p>f) Cuando evaluada y establecida la relaci&oacute;n costo beneficio resulte m&aacute;s oneroso adelantar el proceso de que se trate.</p><p>PAR&Aacute;GRAFO 1o. Para efectos del cumplimiento de lo dispuesto en este art&iacute;culo, las entidades podr&aacute;n contratar con contadores p&uacute;blicos, firmas de contadores o con universidades que tengan facultad de contadur&iacute;a p&uacute;blica debidamente reconocida por el Gobierno Nacional, la realizaci&oacute;n del proceso de depuraci&oacute;n contable.</p><p>PAR&Aacute;GRAFO 2o. Los derechos y obligaciones de que trata el presente art&iacute;culo se depurar&aacute;n de los registros contables de las entidades p&uacute;blicas hasta por una cuant&iacute;a igual a cinco (5) salarios m&iacute;nimos legales mensuales vigentes, para lo cual s&oacute;lo se requerir&aacute; de prueba sumaria de su existencia.</p><p>En las entidades del sector central el Gobierno Nacional se&ntilde;alar&aacute; los topes para cada entidad de acuerdo con el monto de los valores contables objeto de depuraci&oacute;n y las condiciones para que dicha depuraci&oacute;n proceda. Para las entidades descentralizadas, la competencia para el efecto recae en el m&aacute;ximo organismo colegiado de direcci&oacute;n.</p><p>PAR&Aacute;GRAFO 3o. &lt;La vigencia de este par&aacute;grafo no es prorrogada por la Ley 863 de 2003. Ver Notas de Vigencia&gt; Cada entidad deber&aacute; publicar semestralmente un bolet&iacute;n, en medios impresos o magn&eacute;ticos, que contenga la relaci&oacute;n de todos los deudores morosos que no tengan acuerdo de pago vigente de conformidad con las normas establecidas para el efecto. Las personas que aparezcan relacionadas en el Bolet&iacute;n de deudores morosos no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos, hasta tanto no demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das con el Estado o acrediten la vigencia de un acuerdo de pago. La vigilancia del cumplimiento de lo aqu&iacute; estipulado estar&aacute; a cargo de la Contralor&iacute;a General de la Rep&uacute;blica.</p> </td></tr></tbody>";
var z=document.getElementById('Table25').rows[0];
if (z==null) {
	var x=document.getElementById('Table25').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table25').style.display = "block";
	}
else {
	document.getElementById('Table25').deleteRow(0);
	document.getElementById('Table25').style.display = "none";
	}
}
function insRow26()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- Art&iacute;culo modificado por el art&iacute;culo 8 de Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table26').rows[0];
if (z==null) {
	var x=document.getElementById('Table26').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table26').style.display = "block";
	}
else {
	document.getElementById('Table26').deleteRow(0);
	document.getElementById('Table26').style.display = "none";
	}
}
function insRow27()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table27').rows[0];
if (z==null) {
	var x=document.getElementById('Table27').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table27').style.display = "block";
	}
else {
	document.getElementById('Table27').deleteRow(0);
	document.getElementById('Table27').style.display = "none";
	}
}
function insRow28()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 5. La responsabilidad sobre la depuraci&oacute;n de los valores contables estar&aacute; a cargo del Jefe o Director de la entidad; trat&aacute;ndose de entidades del sector central de conformidad con la reglamentaci&oacute;n que para el efecto expida el Gobierno Nacional.</p><p>En los organismos descentralizados de los distintos &oacute;rdenes la competencia recaer&aacute; sobre el m&aacute;ximo organismo colegiado de direcci&oacute;n, ll&aacute;mese consejo directivo, junta directiva, consejo superi or o quienes hagan sus veces y por el director, el gerente o el presidente, seg&uacute;n se denomine.</p><p>PAR&Aacute;GRAFO 1o. Los Jefes o Directores de entidades y los comit&eacute;s, juntas o consejos directivos deber&aacute;n informar detalladamente una vez finalizado el proceso de depuraci&oacute;n al Congreso de la Rep&uacute;blica, asambleas departamentales y concejos municipales y distritales sobre el resultado de la gesti&oacute;n realizada para el cumplimiento de la presente ley, cuando se deriven de actuaciones en el sector nacional, departamental, distrital y municipal respectivamente.</p><p>PAR&Aacute;GRAFO 2o. Los servidores p&uacute;blicos competentes ser&aacute;n responsables administrativa y disciplinariamente en el evento en que la entidad p&uacute;blica que representan, no haya utilizado o haya utilizado indebidamente, las facultades otorgadas por la presente ley para sanear la informaci&oacute;n contable p&uacute;blica y revelar en forma fidedigna su realidad econ&oacute;mica y financiera.</p> </td></tr></tbody>";
var z=document.getElementById('Table28').rows[0];
if (z==null) {
	var x=document.getElementById('Table28').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table28').style.display = "block";
	}
else {
	document.getElementById('Table28').deleteRow(0);
	document.getElementById('Table28').style.display = "none";
	}
}
function insRow29()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table29').rows[0];
if (z==null) {
	var x=document.getElementById('Table29').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table29').style.display = "block";
	}
else {
	document.getElementById('Table29').deleteRow(0);
	document.getElementById('Table29').style.display = "none";
	}
}
function insRow30()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table30').rows[0];
if (z==null) {
	var x=document.getElementById('Table30').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table30').style.display = "block";
	}
else {
	document.getElementById('Table30').deleteRow(0);
	document.getElementById('Table30').style.display = "none";
	}
}
function insRow31()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table31').rows[0];
if (z==null) {
	var x=document.getElementById('Table31').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table31').style.display = "block";
	}
else {
	document.getElementById('Table31').deleteRow(0);
	document.getElementById('Table31').style.display = "none";
	}
}
function insRow32()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table32').rows[0];
if (z==null) {
	var x=document.getElementById('Table32').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table32').style.display = "block";
	}
else {
	document.getElementById('Table32').deleteRow(0);
	document.getElementById('Table32').style.display = "none";
	}
}
function insRow33()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- Art&iacute;culo modificado por el art&iacute;culo 9 de Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table33').rows[0];
if (z==null) {
	var x=document.getElementById('Table33').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table33').style.display = "block";
	}
else {
	document.getElementById('Table33').deleteRow(0);
	document.getElementById('Table33').style.display = "none";
	}
}
function insRow34()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table34').rows[0];
if (z==null) {
	var x=document.getElementById('Table34').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table34').style.display = "block";
	}
else {
	document.getElementById('Table34').deleteRow(0);
	document.getElementById('Table34').style.display = "none";
	}
}
function insRow35()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 8. Las oficinas y Jefes de Control Interno, Auditores o quien haga sus veces de conformidad con lo establecido en los art&iacute;culos 2o., 3o. y 12, de la Ley 87 de 1993, deber&aacute;n evaluar en forma separada, independiente y objetiva el cumplimiento de la presente ley, informando a la m&aacute;xima autoridad competente del organismo o entidad sobre las deficiencias o irregularidades encontradas.</p><p>Los Organos de control fiscal, en el &aacute;mbito de su jurisdicci&oacute;n, revisar&aacute;n y evaluar&aacute;n la gesti&oacute;n, los estudios, documentos y resultados que amparan las acciones y decisiones de las entidades P&uacute;blicas en aplicaci&oacute;n de la presente ley.</p> </td></tr></tbody>";
var z=document.getElementById('Table35').rows[0];
if (z==null) {
	var x=document.getElementById('Table35').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table35').style.display = "block";
	}
else {
	document.getElementById('Table35').deleteRow(0);
	document.getElementById('Table35').style.display = "none";
	}
}
function insRow36()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#66' >66</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 66. La informaci&oacute;n financiera, econ&oacute;mica y social de los diversos entes p&uacute;blicos, base para el cumplimiento de sus obligaciones tributarias, debe ser depurada a fin de que refleje razonablemente su situaci&oacute;n y resultados, para lo cual se prorroga la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>&ordm;, <A href='ley_0716_2001.htm#2' >2</A>&ordm;, <A href='ley_0716_2001.htm#3' >3</A>&ordm;, <A href='ley_0716_2001.htm#4' >4</A>&ordm; -excepto el par&aacute;grafo 3&ordm;-, 5&ordm;, 6&ordm;, 7&ordm;, 8&ordm; y 9&ordm; de la Ley 716 del 24 de diciembre de 2001, hasta el 31 de diciembre del 2005.</p><p>PAR&Aacute;GRAFO. Las entidades estatales para relacionar las acreencias a su favor pendientes de pago, deber&aacute;n permanentemente en forma semestral, elaborar un bolet&iacute;n de deudores morosos, cuando el valor de las acreencias supere un plazo de seis (6) meses y una cuant&iacute;a mayor a cinco (5) salarios m&iacute;nimos legales vigentes. Este bolet&iacute;n deber&aacute; contener la identificaci&oacute;n plena del deudor moroso, bien sea persona natural o jur&iacute;dica, la identificaci&oacute;n del acto generador de la obligaci&oacute;n, el concepto y monto de la obligaci&oacute;n, su fecha de vencimiento y el t&eacute;rmino de extinci&oacute;n de la misma.</p><p>Las personas que aparezcan relacionadas en este bolet&iacute;n no podr&aacute;n celebrar contratos con el Estado, ni tomar posesi&oacute;n de cargos p&uacute;blicos hasta tanto no se demuestren la cancelaci&oacute;n de la totalidad de las obligaciones contra&iacute;das o acrediten la vigencia de un acuerdo de pago.</p><p>El bolet&iacute;n ser&aacute; remitido al Contador General de la Naci&oacute;n durante los primeros diez (10) d&iacute;as calendario de los meses de junio y diciembre de cada anualidad fiscal. La Contadur&iacute;a General de la Naci&oacute;n consolidar&aacute; y posteriormente publicar&aacute; en su p&aacute;gina Web el bolet&iacute;n de deudores morosos del Estado, los d&iacute;as 30 de julio y 30 de enero del a&ntilde;o correspondiente.</p><p>La Contadur&iacute;a General de la Naci&oacute;n expedir&aacute; los certificados de que trata el presente Par&aacute;grafo a cualquier persona natural o jur&iacute;dica que lo requiera. Para la expedici&oacute;n del certificado el interesado deber&aacute; pagar un derecho igual al tres por ciento (3%) del salario m&iacute;nimo legal mensual vigente. Para efectos de celebrar contratos con el Estado o para tomar posesi&oacute;n del cargo ser&aacute; suficiente el pago de derechos del certificado e indicar bajo la gravedad del juramento, no encontrarse en situaci&oacute;n de deudor moroso con el erario o haber suscrito acuerdos de pago vigentes.</p><p>Para el cumplimiento de las obligaciones inherentes al proceso del saneamiento contable p&uacute;blico se realizar&aacute; el fortalecimiento de la UAE-Contadur&iacute;a General de la Naci&oacute;n mediante la apropiaci&oacute;n de las partidas presupuestales y la asignaci&oacute;n del c&oacute;digo de identificaci&oacute;n rent&iacute;stica por parte del Ministerio de Hacienda y Cr&eacute;dito P&uacute;blico.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table36').rows[0];
if (z==null) {
	var x=document.getElementById('Table36').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table36').style.display = "block";
	}
else {
	document.getElementById('Table36').deleteRow(0);
	document.getElementById('Table36').style.display = "none";
	}
}
function insRow37()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table37').rows[0];
if (z==null) {
	var x=document.getElementById('Table37').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table37').style.display = "block";
	}
else {
	document.getElementById('Table37').deleteRow(0);
	document.getElementById('Table37').style.display = "none";
	}
}
function insRow38()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>El art&iacute;culo 11 de la Ley 901 de 2004 dispone:</p><p>'ART&Iacute;CULO 11. La presente ley rige a partir de la fecha de su publicaci&oacute;n, su vigencia ser&aacute; hasta el treinta y uno (31) de diciembre de dos mil cinco (2005), con excepci&oacute;n del par&aacute;grafo 3o del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>o y el art&iacute;culo <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001 y los art&iacute;culos 10 y 11 de la presente ley y deroga las dem&aacute;s normas que le sean contrarias. </p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#65' >65</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 65. Con el prop&oacute;sito de lograr la depuraci&oacute;n de las bases de datos de los contribuyentes y responsables de informaci&oacute;n tributaria, prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#10' >10</A> y <A href='ley_0716_2001.htm#11' >11</A> de la Ley 716 de 2001.</p><p>Cuando en el marco de lo previsto en el literal b) del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>&ordm; de la Ley 716 de 2001, se den los presupuestos relacionados con la terminaci&oacute;n del proceso de jurisdicci&oacute;n coactiva por prescripci&oacute;n de la acci&oacute;n, esta podr&aacute; ser decretada de oficio y se archivar&aacute; el expediente respectivo.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table38').rows[0];
if (z==null) {
	var x=document.getElementById('Table38').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table38').style.display = "block";
	}
else {
	document.getElementById('Table38').deleteRow(0);
	document.getElementById('Table38').style.display = "none";
	}
}
function insRow39()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table39').rows[0];
if (z==null) {
	var x=document.getElementById('Table39').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table39').style.display = "block";
	}
else {
	document.getElementById('Table39').deleteRow(0);
	document.getElementById('Table39').style.display = "none";
	}
}
function insRow40()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Concepto Aduanero DIAN <A href='concepto_aduanero_dian_0000091_2003.htm#1' >91</A> de 2003</p> </td></tr></tbody>";
var z=document.getElementById('Table40').rows[0];
if (z==null) {
	var x=document.getElementById('Table40').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table40').style.display = "block";
	}
else {
	document.getElementById('Table40').deleteRow(0);
	document.getElementById('Table40').style.display = "none";
	}
}
function insRow41()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>El art&iacute;culo 11 de la Ley 901 de 2004 dispone:</p><p>'ART&Iacute;CULO 11. La presente ley rige a partir de la fecha de su publicaci&oacute;n, su vigencia ser&aacute; hasta el treinta y uno (31) de diciembre de dos mil cinco (2005), con excepci&oacute;n del par&aacute;grafo 3o del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>o y el art&iacute;culo <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001 y los art&iacute;culos 10 y 11 de la presente ley y deroga las dem&aacute;s normas que le sean contrarias. </p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#65' >65</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 65. Con el prop&oacute;sito de lograr la depuraci&oacute;n de las bases de datos de los contribuyentes y responsables de informaci&oacute;n tributaria, prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#10' >10</A> y <A href='ley_0716_2001.htm#11' >11</A> de la Ley 716 de 2001.</p><p>Cuando en el marco de lo previsto en el literal b) del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>&ordm; de la Ley 716 de 2001, se den los presupuestos relacionados con la terminaci&oacute;n del proceso de jurisdicci&oacute;n coactiva por prescripci&oacute;n de la acci&oacute;n, esta podr&aacute; ser decretada de oficio y se archivar&aacute; el expediente respectivo.'.</p> </td></tr></tbody>";
var z=document.getElementById('Table41').rows[0];
if (z==null) {
	var x=document.getElementById('Table41').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table41').style.display = "block";
	}
else {
	document.getElementById('Table41').deleteRow(0);
	document.getElementById('Table41').style.display = "none";
	}
}
function insRow42()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table42').rows[0];
if (z==null) {
	var x=document.getElementById('Table42').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table42').style.display = "block";
	}
else {
	document.getElementById('Table42').deleteRow(0);
	document.getElementById('Table42').style.display = "none";
	}
}
function insRow43()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_1915_2003.htm#1' >1915</A> de 2003 </p> </td></tr></tbody>";
var z=document.getElementById('Table43').rows[0];
if (z==null) {
	var x=document.getElementById('Table43').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table43').style.display = "block";
	}
else {
	document.getElementById('Table43').deleteRow(0);
	document.getElementById('Table43').style.display = "none";
	}
}
function insRow44()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-886_2002.htm#1' >C-886-02</A> de 22 de octubre de 2002, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
var z=document.getElementById('Table44').rows[0];
if (z==null) {
	var x=document.getElementById('Table44').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table44').style.display = "block";
	}
else {
	document.getElementById('Table44').deleteRow(0);
	document.getElementById('Table44').style.display = "none";
	}
}
function insRow45()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 12. Modif&iacute;case el art&iacute;culo <A href='estatuto_tributario.htm#499' >499</A> del Estatuto Tributario, el cual quedar&aacute; as&iacute;: </p><p>Art&iacute;culo <A href='estatuto_tributario.htm#499' >499.</A> R&eacute;gimen simplificado para comerciantes minoristas. Para todos los efectos del Impuesto sobre las Ventas, IVA, deben inscribirse en el r&eacute;gimen simplificado las personas naturales comerciantes minoristas o detallistas cuyas ventas est&eacute;n gravadas, cuando hayan obtenido en el a&ntilde;o inmediatamente anterior ingresos brutos provenientes de su actividad comercial por un valor inferior a cuatrocientos (400) salarios m&iacute;nimos legales mensuales vigentes y tengan un establecimiento de comercio, oficina, sede, local o negocio donde ejerzan su actividad.</p> </td></tr></tbody>";
var z=document.getElementById('Table45').rows[0];
if (z==null) {
	var x=document.getElementById('Table45').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table45').style.display = "block";
	}
else {
	document.getElementById('Table45').deleteRow(0);
	document.getElementById('Table45').style.display = "none";
	}
}
function insRow46()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-886_2002.htm#1' >C-886-02</A> de 22 de octubre de 2002, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
var z=document.getElementById('Table46').rows[0];
if (z==null) {
	var x=document.getElementById('Table46').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table46').style.display = "block";
	}
else {
	document.getElementById('Table46').deleteRow(0);
	document.getElementById('Table46').style.display = "none";
	}
}
function insRow47()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 13 Se incluye un art&iacute;culo nuevo al estatuto tributario, as&iacute;:</p><p>Art&iacute;culo <A href='estatuto_tributario.htm#499-1' >499-1.</A> R&eacute;gimen simplificado para prestadores de servicios. Para todos los efectos del Impuesto sobre las Ventas, IVA, deben inscribirse en el r&eacute;gimen simplificado las personas naturales que presten servicios gravados, cuando hayan obtenido en el a&ntilde;o inmediatamente anterior ingresos brutos provenientes de su actividad por un valor inferior a doscientos sesenta y siete (267) salarios m&iacute;nimos legales mensuales vigentes y tengan un establecimiento de comercio, oficina, sede, local o negocio donde ejerzan su actividad.</p><p><span class='b_aj'>PAR&Aacute;GRAFO.</span> Los profesionales independientes, que realicen operaciones excluidas del impuesto sobre las ventas, deben cumplir con las obligaciones formales previstas en el art&iacute;culo <A href='estatuto_tributario.htm#506' >506</A> del Estatuto tributario.</p> </td></tr></tbody>";
var z=document.getElementById('Table47').rows[0];
if (z==null) {
	var x=document.getElementById('Table47').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table47').style.display = "block";
	}
else {
	document.getElementById('Table47').deleteRow(0);
	document.getElementById('Table47').style.display = "none";
	}
}
function insRow48()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-886_2002.htm#1' >C-886-02</A> de 22 de octubre de 2002, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
var z=document.getElementById('Table48').rows[0];
if (z==null) {
	var x=document.getElementById('Table48').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table48').style.display = "block";
	}
else {
	document.getElementById('Table48').deleteRow(0);
	document.getElementById('Table48').style.display = "none";
	}
}
function insRow49()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 14. Se adiciona un par&aacute;grafo transitorio al art&iacute;culo <A href='estatuto_tributario.htm#505' >505</A> del Estatuto Tributario, en los siguientes t&eacute;rminos:</p><p><span class='b_aj'>PAR&Aacute;GRAFO</span> <span class='b_aj'>TRANSITORIO</span>. Los responsables del Impuesto sobre las Ventas que durante el a&ntilde;o 2001 se hayan inscrito como pertenecientes al r&eacute;gimen com&uacute;n, y hayan obtenido durante dicho a&ntilde;o ingresos brutos provenientes de su actividad por un valor inferior a los previstos en los art&iacute;culos <A href='estatuto_tributario.htm#499' >499</A> y <A href='estatuto_tributario.htm#499-1' >499-1</A> del Estatuto Tributario, podr&aacute;n solicitar antes del 31 de marzo del a&ntilde;o 2002 a la Administraci&oacute;n de Impuestos Nacionales de su jurisdicci&oacute;n, su reclasificaci&oacute;n al r&eacute;gimen simplificado, sin perjuicio de la facultad que tienen las autoridades tributarias de hacer las comprobaciones pertinentes. Una vez presentada la solicitud, la Direcci&oacute;n de Impuestos y Aduanas Nacionales, DIAN, tendr&aacute; seis (6) meses para reclasificar al contribuyente si a ello hubiere lugar. Si transcurrido este t&eacute;rmino no se ha proferido el acto administrativo pertinente operar&aacute; el silencio administrativo positivo.</p> </td></tr></tbody>";
var z=document.getElementById('Table49').rows[0];
if (z==null) {
	var x=document.getElementById('Table49').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table49').style.display = "block";
	}
else {
	document.getElementById('Table49').deleteRow(0);
	document.getElementById('Table49').style.display = "none";
	}
}
function insRow50()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-886_2002.htm#1' >C-886-02</A> de 22 de octubre de 2002, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
var z=document.getElementById('Table50').rows[0];
if (z==null) {
	var x=document.getElementById('Table50').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table50').style.display = "block";
	}
else {
	document.getElementById('Table50').deleteRow(0);
	document.getElementById('Table50').style.display = "none";
	}
}
function insRow51()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 15. Adici&oacute;nase el art&iacute;culo <A href='estatuto_tributario.htm#618-1' >618-1</A> del Estatuto Tributario con el siguiente par&aacute;grafo transitorio:</p><p><span class='b_aj'>PAR&Aacute;GRAFO</span> <span class='b_aj'>TRANSITORIO</span>. Hasta el 31 de diciembre del a&ntilde;o 2002, la Direcci&oacute;n de Impuestos y Aduanas Nacionales podr&aacute; realizar rifas, sorteos o concursos dirigidos a los responsables del r&eacute;gimen simplificado, que durante los a&ntilde;os 2001 y 2002 cumplan con las obligaciones legalmente previstas para dicho r&eacute;gimen.</p><p>El procedimiento para la realizaci&oacute;n de estos concursos, rifas o sorteos se sujetar&aacute; a lo previsto en el presente art&iacute;culo.</p> </td></tr></tbody>";
var z=document.getElementById('Table51').rows[0];
if (z==null) {
	var x=document.getElementById('Table51').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table51').style.display = "block";
	}
else {
	document.getElementById('Table51').deleteRow(0);
	document.getElementById('Table51').style.display = "none";
	}
}
function insRow52()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-886_2002.htm#1' >C-886-02</A> de 22 de octubre de 2002, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
var z=document.getElementById('Table52').rows[0];
if (z==null) {
	var x=document.getElementById('Table52').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table52').style.display = "block";
	}
else {
	document.getElementById('Table52').deleteRow(0);
	document.getElementById('Table52').style.display = "none";
	}
}
function insRow53()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto 1282 de 2002; Art. <A href='decreto_1282_2002.htm#12' >12</A>; Art. <A href='decreto_1282_2002.htm#13' >13</A>; Art. <A href='decreto_1282_2002.htm#14' >14</A>; &#160;Art. <A href='decreto_1282_2002.htm#15' >15</A> </p> </td></tr></tbody>";
var z=document.getElementById('Table53').rows[0];
if (z==null) {
	var x=document.getElementById('Table53').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table53').style.display = "block";
	}
else {
	document.getElementById('Table53').deleteRow(0);
	document.getElementById('Table53').style.display = "none";
	}
}
function insRow54()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 16. Adici&oacute;nase el art&iacute;culo <A href='estatuto_tributario.htm#555-1' >555-1</A> del Estatuto Tributario con los siguientes incisos y un par&aacute;grafo transitorio:</p><p>Las c&aacute;maras de comercio, una vez asignada la matr&iacute;cula mercantil, deber&aacute;n solicitar a m&aacute;s tardar dentro de los dos (2) d&iacute;as calendario siguientes la expedici&oacute;n del N&uacute;mero de Identificaci&oacute;n Tributaria, NIT, del matriculado a la Administraci&oacute;n de Impuestos Nacionales competente, con el fin de incorporar, para todos los efectos legales, dicha identificaci&oacute;n a la matr&iacute;cula mercantil. En las certificaciones de existencia y representaci&oacute;n y en los certificados de matr&iacute;cula siempre se indicar&aacute; el n&uacute;mero de identificaci&oacute;n tributaria. </p><p>El incumplimiento de esta obligaci&oacute;n por parte de las c&aacute;maras de comercio acarrear&aacute; la sanci&oacute;n prevista en el art&iacute;culo <A href='estatuto_tributario.htm#651' >651</A> del Estatuto Tributario.</p><p>Las personas no obligadas a inscribirse en el registro mercantil, y que de acuerdo con la ley tributaria tengan obligaciones con la Administraci&oacute;n de Impuestos Nacionales de su jurisdicci&oacute;n, deber&aacute;n tramitar su inscripci&oacute;n en el Registro Unico Tributario (RUT) y obtener su N&uacute;mero de Identificaci&oacute;n Tributaria (NIT) ante la respectiva Administraci&oacute;n Tributaria. </p><p>La Direcci&oacute;n de Impuestos y Aduanas Nacionales podr&aacute; celebrar convenios con las c&aacute;maras de comercio con el fin de asignar a trav&eacute;s de medios electr&oacute;nicos el N&uacute;mero de Identificaci&oacute;n Tributaria (NIT).</p><p>PAR&Aacute;GRAFO TRANSITORIO. Dentro de los tres meses siguientes a la vigencia de la presente ley, todas las personas actualmente inscritas en el registro mercantil, deber&aacute;n informar a la c&aacute;mara de comercio donde se encuentren inscritas el n&uacute;mero de identificaci&oacute;n tributaria (NIT) que le haya asignado la Direcci&oacute;n de Impuestos y Aduanas Nacionales. El incumplimiento de esta obligaci&oacute;n da lugar a la imposici&oacute;n de la sanci&oacute;n prevista en el art&iacute;culo 37 del C&oacute;digo de Comercio.</p> </td></tr></tbody>";
var z=document.getElementById('Table54').rows[0];
if (z==null) {
	var x=document.getElementById('Table54').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table54').style.display = "block";
	}
else {
	document.getElementById('Table54').deleteRow(0);
	document.getElementById('Table54').style.display = "none";
	}
}
function insRow55()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>- Vigencia prorrogada por el art&iacute;culo 82 -INEXEQUIBLE por consecuencia- del Decreto 4731 de 2005, publicado en el Diario Oficial No. 46.135 de 28 de diciembre de 2005, cuyo texto original establece:</p><p>'ART&Iacute;CULO 82. .... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006. Inexequible por consecuencia.</p><p>- El art&iacute;culo 79 de la la Ley 998 de 2005, publicada en el Diario Oficial No. 46.109 de 01 de diciembre de 2005 dispone:</p><p>'ART&Iacute;CULO 79. ... Prorr&oacute;guese hasta el 31 de diciembre de 2006, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1o</A>, <A href='ley_0716_2001.htm#2' >2o</A>, <A href='ley_0716_2001.htm#3' >3o</A>, <A href='ley_0716_2001.htm#4' >4o</A>, <A href='ley_0716_2001.htm#5' >5o</A>, <A href='ley_0716_2001.htm#6' >6o</A>, <A href='ley_0716_2001.htm#7' >7o</A>, <A href='ley_0716_2001.htm#8' >8o</A>, <A href='ley_0716_2001.htm#9' >9o</A>, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.'</p><p>Surte efectos fiscales a partir del 1 de enero de 2006.</p><p>- El art&iacute;culo 1 de la la Ley 901 de 2004, publicada en el Diario Oficial No. 45.622, de 27 de julio de 2004 dispone:</p><p>'ART&Iacute;CULO 1. Prorr&oacute;guese hasta el 31 de diciembre de 2005, la vigencia de los art&iacute;culos <A href='ley_0716_2001.htm#1' >1</A>o, <A href='ley_0716_2001.htm#2' >2</A>o, <A href='ley_0716_2001.htm#3' >3</A>o, <A href='ley_0716_2001.htm#4' >4</A>o, <A href='ley_0716_2001.htm#5' >5</A>o, <A href='ley_0716_2001.htm#6' >6</A>o, <A href='ley_0716_2001.htm#7' >7</A>o, <A href='ley_0716_2001.htm#8' >8</A>o, <A href='ley_0716_2001.htm#9' >9</A>o, <A href='ley_0716_2001.htm#10' >10</A>, <A href='ley_0716_2001.htm#11' >11</A> y <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001.</p><p>PAR&Aacute;GRAFO. La Procuradur&iacute;a General de la Naci&oacute;n y dem&aacute;s autoridades disciplinarias realizar&aacute;n, en el marco de lo dispuesto por la Ley 734 de 2001, las correspondientes investigaciones en contra de los representantes legales y miembros del m&aacute;ximo &oacute;rgano colegiado direcci&oacute;n, donde aplique, por no haber adelantado el proceso de saneamiento contable de las entidades y organismos p&uacute;blicos bajo su direcci&oacute;n en la vigencia inicial de la ley, con base en los informes remitidos por la Contadur&iacute;a General de la Naci&oacute;n, la Contralor&iacute;a General de la Rep&uacute;blica o por la autoridad fiscal correspondiente.'</p><p>El art&iacute;culo 11 de la Ley 901 de 2004 dispone:</p><p>'ART&Iacute;CULO 11. La presente ley rige a partir de la fecha de su publicaci&oacute;n, su vigencia ser&aacute; hasta el treinta y uno (31) de diciembre de dos mil cinco (2005), con excepci&oacute;n del par&aacute;grafo 3o del art&iacute;culo <A href='ley_0716_2001.htm#4' >4</A>o y el art&iacute;culo <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001 y los art&iacute;culos 10 y 11 de la presente ley y deroga las dem&aacute;s normas que le sean contrarias. </p><p>- El art&iacute;culo <A href='ley_0863_2003.htm#67' >67</A> de la Ley 863 de 2003, publicada en el Diario Oficial No. 45.415, de 29 de diciembre de 2003 dispone:</p><p>'ART&Iacute;CULO 67. Prorr&oacute;gase la vigencia del art&iacute;culo <A href='ley_0716_2001.htm#17' >17</A> de la Ley 716 de 2001, hasta el 31 de diciembre de 2005'.</p> </td></tr></tbody>";
var z=document.getElementById('Table55').rows[0];
if (z==null) {
	var x=document.getElementById('Table55').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table55').style.display = "block";
	}
else {
	document.getElementById('Table55').deleteRow(0);
	document.getElementById('Table55').style.display = "none";
	}
}
function insRow56()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo 79 de la Ley 998 de 2005 declarado INEXEQUIBLE -por violaci&oacute;n al principio de unidad de materia- por la Corte Constitucional mediante Sentencia <A href='c-457_2006.htm#1' >C-457-06</A> de 7 de junio de 2006, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra, 'por violaci&oacute;n del principio de unidad de materia consagrado en el art&iacute;culo 158 de la Constituci&oacute;n Pol&iacute;tica'.</p> </td></tr></tbody>";
var z=document.getElementById('Table56').rows[0];
if (z==null) {
	var x=document.getElementById('Table56').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table56').style.display = "block";
	}
else {
	document.getElementById('Table56').deleteRow(0);
	document.getElementById('Table56').style.display = "none";
	}
}
function insRow57()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-886_2002.htm#1' >C-886-02</A> &#160;de 22 de octubre de 2002, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
var z=document.getElementById('Table57').rows[0];
if (z==null) {
	var x=document.getElementById('Table57').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table57').style.display = "block";
	}
else {
	document.getElementById('Table57').deleteRow(0);
	document.getElementById('Table57').style.display = "none";
	}
}
function insRow58()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Decreto <A href='decreto_0324_2002.htm#1' >324</A> de 2002</p> </td></tr></tbody>";
var z=document.getElementById('Table58').rows[0];
if (z==null) {
	var x=document.getElementById('Table58').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table58').style.display = "block";
	}
else {
	document.getElementById('Table58').deleteRow(0);
	document.getElementById('Table58').style.display = "none";
	}
}
function insRow59()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 18. Modif&iacute;quese el par&aacute;grafo 2o. del art&iacute;culo <A href='estatuto_tributario.htm#424' >424</A> del Estatuto Tributario, el cual quedar&aacute; as&iacute;: </p><p><span class='b_aj'>PAR&Aacute;GRAFO 2o.</span> Las materias primas qu&iacute;micas con destino a la producci&oacute;n de medicamentos de las posiciones 29.36, 29.41, 30.01, 30.03, 30.04 y 30.06, as&iacute; como las materias primas qu&iacute;micas de los plaguicidas e insecticidas de la partida 38.08 quedar&aacute;n excluidas del IVA.</p> </td></tr></tbody>";
var z=document.getElementById('Table59').rows[0];
if (z==null) {
	var x=document.getElementById('Table59').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table59').style.display = "block";
	}
else {
	document.getElementById('Table59').deleteRow(0);
	document.getElementById('Table59').style.display = "none";
	}
}
function insRow60()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-687-02, mediante Sentencia <A href='c-160_2003.htm#1' >C-160-03</A> de 25 de febrero de 2003, Magistrado Ponente Dr. Alvaro Tafur Galvis.</p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-687-02, mediante Sentencia <A href='c-154_2003.htm#1' >C-154-03</A> de febrero de 2003, Magistrado Ponente Dr. Marco Gerardo Monroy Cabra.</p><p>- Mediante Sentencia <A href='c-735_2002.htm#1' >C-735-02</A> de 10 de septiembre de 2002, Magistrada Ponente Dra. Clara In&eacute;s Vargas Hern&aacute;ndez, la Corte Constitucional &#160;declar&oacute; estese a lo resuelto en la Sentencia C-687-02.</p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-687_2002.htm#1' >C-687-02</A> de 27 de agosto de 2002, Magistrado Ponente Dr. Eduardo Montealegre Lynett.</p> </td></tr></tbody>";
var z=document.getElementById('Table60').rows[0];
if (z==null) {
	var x=document.getElementById('Table60').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table60').style.display = "block";
	}
else {
	document.getElementById('Table60').deleteRow(0);
	document.getElementById('Table60').style.display = "none";
	}
}
function insRow61()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 19. Las personas que dentro del a&ntilde;o siguiente a la vigencia de la presente ley se pongan al d&iacute;a en obligaciones por cuya causa hubieren sido reportadas a los bancos de datos de que trata este art&iacute;culo tendr&aacute;n un alivio consistente en la caducidad inmediata de la informaci&oacute;n negativa hist&oacute;rica, sin importar el monto de la obligaci&oacute;n e independientemente de si el pago se produce judicial o extrajudicialmente. </p><p>La Defensor&iacute;a del Pueblo velar&aacute; por el cumplimiento de esta norma.</p> </td></tr></tbody>";
var z=document.getElementById('Table61').rows[0];
if (z==null) {
	var x=document.getElementById('Table61').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table61').style.display = "block";
	}
else {
	document.getElementById('Table61').deleteRow(0);
	document.getElementById('Table61').style.display = "none";
	}
}
function insRow62()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Corte Constitucional</span></p><p>- La Corte Constitucional declar&oacute; estarse a lo resuelto en la Sentencia C-886-02, mediante Sentencia <A href='c-433_2003.htm#1' >C-433-03</A> de 27 de mayo de 2003, Magistrado Ponente Dr. Alfredo Beltr&aacute;n Sierra.</p><p>- Art&iacute;culo declarado INEXEQUIBLE por la Corte Constitucional mediante Sentencia <A href='c-886_2002.htm#1' >C-886-02</A> &#160;de 22 de octubre de 2002, Magistrado Ponente Dr. Rodrigo Escobar Gil.</p> </td></tr></tbody>";
var z=document.getElementById('Table62').rows[0];
if (z==null) {
	var x=document.getElementById('Table62').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table62').style.display = "block";
	}
else {
	document.getElementById('Table62').deleteRow(0);
	document.getElementById('Table62').style.display = "none";
	}
}
function insRow63()
{
var description = new Array();
description[0] = "<tbody><tr><td><p><span class='b_aj'>Texto original de la Ley 716 de 2001:</span></p><p>ART&Iacute;CULO 20. Adici&oacute;nese un par&aacute;grafo al art&iacute;culo <A href='estatuto_tributario.htm#147' >147</A> del Estatuto Tributario, el cual quedar&aacute; as&iacute;: </p><p><span class='b_aj'>PAR&Aacute;GRAFO 2o.</span> En casos especiales el Director de Impuestos y Aduanas Nacionales podr&aacute; autorizar a las sociedades la compensaci&oacute;n de las p&eacute;rdidas fiscales sufridas en cualquier a&ntilde;o o periodo gravable, con las rentas l&iacute;quidas que obtuvieren dentro de los siete periodos gravables siguientes, en ning&uacute;n caso, ser&aacute;n deducibles las p&eacute;rdidas originadas en la venta de activos fijos, a los que se les ampl&iacute;a el plazo por dos a&ntilde;os.</p><p>Las p&eacute;rdidas de las sociedades adem&aacute;s de no ser trasladables a los socios, tampoco lo ser&aacute;n respecto de las sociedades absorbentes o de las que resulten de una fusi&oacute;n cuando la actividad generadora de renta de la sociedad absorbida o fusionada sea distinto. En todo caso para que las p&eacute;rdidas, sean admitidas tendr&aacute;n que cumplir con todos los requisitos legales y en particular con la condici&oacute;n de tener relaci&oacute;n de causalidad con la actividad productora de rentas.</p><p>En todos los casos en que la Administraci&oacute;n de Impuestos Nacionales encuentre indicios sobre la improcedencia de las p&eacute;rdidas fiscales declaradas o compensadas por el contribuyente, el t&eacute;rmino de firmeza de las declaraciones de rentas correspondientes a los a&ntilde;os gravables en que se originen y compensen las p&eacute;rdidas, ser&aacute; de cinco a&ntilde;os siempre y cuando se compruebe la improcedencia.</p> </td></tr></tbody>";
var z=document.getElementById('Table63').rows[0];
if (z==null) {
	var x=document.getElementById('Table63').insertRow(0);
	var y=x.insertCell(0);
	y.innerHTML=description;
	document.getElementById('Table63').style.display = "block";
	}
else {
	document.getElementById('Table63').deleteRow(0);
	document.getElementById('Table63').style.display = "none";
	}
}
