<?php
	// @title: Estilo basalt
	// @description: Visual atual do Basalt: fundo preto, vizinho em ametista e células fora da placa vazadas, para não competir com a brasa. Alinhado à esquerda, com o título.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('style_basalt', {
		style: 'basalt',
		title: 'Experts',
		kinds: {0: {label: 'VRAM'}, 1: {label: 'Placa vizinha'}, 2: {label: 'CPU'}},
		loadmethod: 'json',
		url: '/web/samples/jheatmap/json-jheatmap.php',
		data: {console: 'map', count: 576},
		interval: 1
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="style_basalt"></div>

<!-- //@html-end -->
