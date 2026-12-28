<?php
	// @title: Painel clássico, primeira versão do Basalt
	// @description: O desenho original: 640 células de uma amostra, cor pelo lugar, brilho pelo uso recente e contorno em brasa quando a consulta sai da placa principal. Sem canvas: só SVG com transição CSS.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('classic_map', {
		style: 'glass',
		frame: false,
		height: 280,
		title: 'Experts',
		kinds: {
			0: {label: 'VRAM'},
			1: {label: 'Via PCIe'},
			2: {label: 'CPU · RAM'}
		},
		note: '640 de 10.240 exibidas',
		note_right: 'Brilho: recente · <i>Contorno</i>: da RAM',
		loadmethod: 'json',
		url: '/web/samples/jheatmap/json-jheatmap.php',
		data: {console: 'map', count: 640},
		interval: 1
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="padding:32px 40px 40px 40px;background:#0E1114;">
	<div id="classic_map"></div>
</div>

<!-- //@html-end -->
