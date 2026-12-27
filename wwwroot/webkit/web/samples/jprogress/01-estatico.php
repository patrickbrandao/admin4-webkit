<?php
	// @title: Barras estáticas
	// @description: HTML de barras de progresso gerado por jprogress_static em vários estilos, com percentual aleatório.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _start = 70;
	var _end = 80;
	stdlib.set_html('ex1', jprogress_static( { style: "sblue", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex2', jprogress_static( { style: "sred", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex3', jprogress_static( { style: "vblue", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex4', jprogress_static( { style: "vgreen", width: 100, perc: stdlib.rrandom(_start,_end) }));
	//stdlib.set_html('ex5', jprogress_static( { style: "vred", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex6', jprogress_static( { style: "sblue", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex7', jprogress_static( { style: "sred", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex8', jprogress_static( { style: "vblue", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex9', jprogress_static( { style: "vgreen", width: 100, perc: stdlib.rrandom(_start,_end) }));
	//stdlib.set_html('ex10', jprogress_static( { style: "vred", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex11', jprogress_static( { style: "sblue", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex12', jprogress_static( { style: "sred", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex13', jprogress_static( { style: "vgreen", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex14', jprogress_static( { style: "vblue", width: 100, perc: stdlib.rrandom(_start,_end) }));

	stdlib.set_html('ex15', jprogress_static( { style: "vyellow", width: 100, perc: stdlib.rrandom(_start,_end) }));
	stdlib.set_html('ex16', jprogress_static( { style: "yellow", width: 100, perc: stdlib.rrandom(_start,_end) }));


	// teste estatico
	var _h = jprogress_static({
		style: "sblue",
		width: 100,
		perc: 50
	});
	stdlib.set_html('static', _h);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 520px;">
	<table border="0" width="100%">
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex1:&nbsp;</td>
			<td width="80%"><div id="ex1"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex2:&nbsp;</td>
			<td width="80%"><div id="ex2"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex3:&nbsp;</td>
			<td width="80%"><div id="ex3"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex4:&nbsp;</td>
			<td width="80%"><div id="ex4"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex6:&nbsp;</td>
			<td width="80%"><div id="ex6"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex7:&nbsp;</td>
			<td width="80%"><div id="ex7"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex8:&nbsp;</td>
			<td width="80%"><div id="ex8"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex9:&nbsp;</td>
			<td width="80%"><div id="ex9"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex11:&nbsp;</td>
			<td width="80%"><div id="ex11"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex12:&nbsp;</td>
			<td width="80%"><div id="ex12"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex13:&nbsp;</td>
			<td width="80%"><div id="ex13"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex14:&nbsp;</td>
			<td width="80%"><div id="ex14"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex15:&nbsp;</td>
			<td width="80%"><div id="ex15"></div></td>
		</tr>
		<tr>
			<td width="20%" height="20" align="right" valign="top" style="padding-top: 6px;">Ex16:&nbsp;</td>
			<td width="80%"><div id="ex16"></div></td>
		</tr>
		<tr>
			<td height="20" align="right"> Static&nbsp;</td>
			<td> <div id="static"></div> </td>
		</tr>
	</table>
</div>

<!-- //@html-end -->
