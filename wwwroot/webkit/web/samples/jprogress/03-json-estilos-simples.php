<?php
	// @title: Estilos simples via JSON
	// @description: Mesmo carregamento remoto com os estilos simples blue, red, green e yellow.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// -------------------------------------------------- ya1
	var opt = {
			style: "blue",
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
	jprogress('ya1', opt);

	// -------------------------------------------------- ya2
	var opt = {
			style: "red",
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
	jprogress('ya2', opt);

	// -------------------------------------------------- ya3
	var opt = {
			style: "blue",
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
	jprogress('ya3', opt);


	// -------------------------------------------------- ya4
	var opt = {
			style: "green",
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
	jprogress('ya4', opt);

	// -------------------------------------------------- ya5
	var opt = {
			style: "yellow",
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
	jprogress('ya5', opt);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 520px;">
	<table border="0" width="100%">
		<tr>
			<td height="20"> ya1 blue</td>
			<td> <div id="ya1"></div> </td>
		</tr>
		<tr>
			<td height="20"> ya2 red</td>
			<td> <div id="ya2"></div> </td>
		</tr>
		<tr>
			<td height="20"> ya3 blue</td>
			<td> <div id="ya3"></div> </td>
		</tr>
		<tr>
			<td height="20"> ya4 green</td>
			<td> <div id="ya4"></div> </td>
		</tr>
		<tr>
			<td height="20"> ya5 yellow</td>
			<td> <div id="ya5"></div> </td>
		</tr>
	</table>
</div>

<!-- //@html-end -->
