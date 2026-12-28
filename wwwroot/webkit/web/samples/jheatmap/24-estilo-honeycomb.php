<?php
	// @title: Estilo honeycomb
	// @description: A malha discreta do site do Basalt, feita para ficar atrás do conteúdo. Com dados, o contorno das células vazias continua quase invisível.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('style_honeycomb', {
		style: 'honeycomb',
		height: 300
	});

	var _kind = [];
	for(var _i=0; _i<320; _i++) _kind.push(_i % 23 == 0 ? 2 : (_i % 7 == 0 ? 0 : false));
	jheatmap('style_honeycomb_map', {
		style: 'honeycomb', type: 'map',
		title: 'Com dados', subtitle: "type: 'map'",
		kind: _kind,
		opacity: [1, 1],
		kinds: {0: {label: 'Ocupada'}, 2: {label: 'Em destaque'}}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack">
	<div id="style_honeycomb"></div>
	<div id="style_honeycomb_map"></div>
</div>

<!-- //@html-end -->
