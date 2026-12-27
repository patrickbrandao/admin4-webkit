<?php
	// @title: Atualização via JSON
	// @description: Barras jprogress (estilos sblue, sred, vblue, vgreen, vyellow) atualizadas a cada 0,5s por um endpoint JSON, 40 repetições.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// -------------------------------------------------- xa1
	var opt = {
			style: "sblue",
			width: 300,
			total: 200,
			value: 21,
			loadmethod: 'json',
			url: '/web/samples/jprogress/json-jprogress.php',
			data: { console: 't1' },
			interval: 0.5,
			timeout: 2,
			repeat: 40,
	};
	jprogress('xa1', opt);

	// -------------------------------------------------- xa2
	var opt = {
			style: "sred",
			width: 300,
			total: 200,
			value: 21,
			loadmethod: 'json',
			url: '/web/samples/jprogress/json-jprogress.php',
			data: { console: 't2' },
			interval: 0.5,
			timeout: 2,
			repeat: 40,
	};
	jprogress('xa2', opt);

	// -------------------------------------------------- xa3
	var opt = {
			style: "vblue",
			width: 300,
			total: 200,
			value: 21,
			loadmethod: 'json',
			url: '/web/samples/jprogress/json-jprogress.php',
			data: { console: 't3' },
			interval: 0.5,
			timeout: 2,
			repeat: 40,
	};
	jprogress('xa3', opt);


	// -------------------------------------------------- xa4
	var opt = {
			style: "vgreen",
			width: 300,
			total: 200,
			value: 21,
			loadmethod: 'json',
			url: '/web/samples/jprogress/json-jprogress.php',
			data: { console: 't4' },
			interval: 0.5,
			timeout: 2,
			repeat: 40,
	};
	jprogress('xa4', opt);

	// -------------------------------------------------- xa5
	var opt = {
			style: "vyellow",
			width: 300,
			total: 200,
			value: 21,
			loadmethod: 'json',
			url: '/web/samples/jprogress/json-jprogress.php',
			data: { console: 't5' },
			interval: 0.5,
			timeout: 2,
			repeat: 40,
	};
	jprogress('xa5', opt);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 520px;">
	<table border="0" width="100%">
		<tr>
			<td height="20"> xa1 sblue</td>
			<td> <div id="xa1"></div> </td>
		</tr>
		<tr>
			<td height="20"> xa2 sred</td>
			<td> <div id="xa2"></div> </td>
		</tr>
		<tr>
			<td height="20"> xa3 vblue</td>
			<td> <div id="xa3"></div> </td>
		</tr>
		<tr>
			<td height="20"> xa4 vgreen</td>
			<td> <div id="xa4"></div> </td>
		</tr>
		<tr>
			<td height="20"> xa5 vyellow</td>
			<td> <div id="xa5"></div> </td>
		</tr>
	</table>
</div>

<!-- //@html-end -->
