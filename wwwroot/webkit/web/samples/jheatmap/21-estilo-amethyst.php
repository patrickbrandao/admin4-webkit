<?php
	// @title: Estilo amethyst
	// @description: Primeira versão animada do Basalt: fundo grafite, células vazadas em cinza azulado e bloco fixo de 36 colunas por 16 linhas, centrado.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('style_amethyst', {
		style: 'amethyst',
		columns: 36,
		height: 300,
		title: 'Experts',
		kinds: {0: {label: 'VRAM'}, 1: {label: 'Placa vizinha'}, 2: {label: 'CPU · RAM'}},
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

<div id="style_amethyst"></div>

<!-- //@html-end -->
