<?php
	// @title: Estilo glass
	// @description: Visual original do Basalt: todas as células cheias, vizinho em azul e contorno em brasa nas consultas que saem da placa. É o mais leve: não usa canvas.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('style_glass', {
		style: 'glass',
		title: 'Experts',
		kinds: {0: {label: 'VRAM'}, 1: {label: 'Via PCIe'}, 2: {label: 'CPU · RAM'}},
		loadmethod: 'json',
		url: '/web/samples/jheatmap/json-jheatmap.php',
		data: {console: 'map', count: 640},
		interval: 1,
		note: 'Brilho: recente',
		note_right: '<i>Contorno</i>: da RAM'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="style_glass"></div>

<!-- //@html-end -->
