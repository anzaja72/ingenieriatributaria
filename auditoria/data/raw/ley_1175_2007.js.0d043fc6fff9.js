function insRow1()
{
var description = new Array();
description[0] = "<tbody><tr><td><p>Ley 1819 de 2016; Art. <A href='ley_1819_2016.htm#356' >356</A> Par. 3o. &#160;&#160;</p><p>Ley 1731 de 2014; Art. <A href='ley_1731_2014.htm#24' >24</A> </p><p>Ley 1607 de 2012, Art. <A href='ley_1607_2012.htm#148' >148</A> Par. 2o. Inc. 3o.; Art. <A href='ley_1607_2012.htm#149' >149</A> Par. 2o. &#160;</p><p>Ley 1430 de 2010; Art. <A href='ley_1430_2010.htm#48' >48</A> Par. Inc, Final. </p><p>Decreto 1123 de 2015; Art. <A href='decreto_1123_2015.htm#2' >2</A>o. Inc. 7o.; Art. <A href='decreto_1123_2015.htm#2' >2</A>o. Par. 2o. &#160;&#160;&#160;</p><p>Decreto 1694 de 2013; Art. <A href='decreto_1694_2013.htm#1' >1</A>o. Par. 4o. &#160;</p><p>Decreto 699 de 2013; Art. <A href='decreto_0699_2013.htm#6' >6</A>o. Par. 4o. &#160;&#160;</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <A href='25000-23-24-000-2012-00101-01(19711).htm#inicio' >2012-00101-01(19711)</A> de 7 de mayo de 2015, C.P. Dra. Carmen Teresa Ortiz de Rodr&iacute;guez.</p><p>- Consejo de Estado, Secci&oacute;n Cuarta, Expediente No. <A href='11001-03-27-000-2009-00021-00(17660).htm#inicio' >17660</A> de 27 de octubre de 2011, C.P. Dr. William Giraldo Giraldo.</p> </td></tr></tbody>";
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
description[0] = "<tbody><tr><td><p>Oficio Tributario DIAN <A href='oficio_dian_15280_2011.htm#1' >15280</A> de 2011 &#160;</p><p>Oficio Tributario DIAN <A href='oficio_dian_41609_2009.htm#1' >41609</A> de 2009 &#160;</p><p>Oficio Tributario DIAN <A href='oficio_dian_44707_2008.htm#1' >44707</A> de 2008 &#160;</p><p>Oficio Tributario DIAN <A href='oficio_dian_19608_2008.htm#1' >19608</A> de 2008</p><p>Oficio Tributario DIAN <A href='oficio_dian_19607_2008.htm#1' >19607</A> de 2008</p><p>Oficio Tributario DIAN <A href='oficio_dian_19604_2008.htm#1' >19604</A> de 2008</p> </td></tr></tbody>";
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
