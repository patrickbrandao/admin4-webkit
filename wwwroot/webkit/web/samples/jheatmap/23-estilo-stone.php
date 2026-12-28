<?php
	// @title: Estilo stone
	// @description: Tons de pedra da tela ociosa do Basalt. O tipo padrão é o campo, mas as cores valem também para os mapas com dados.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('style_stone', {
		style: 'stone',
		height: 260
	});

	var _value = [], _kind = [];
	for(var _i=0; _i<400; _i++){
		_value.push(Math.pow(Math.random(), 2) * 30);
		_kind.push(_i % 29 == 0 ? 3 : _i % 3);
	}
	jheatmap('style_stone_map', {
		style: 'stone', type: 'map',
		title: 'Com dados', subtitle: "type: 'map'",
		kind: _kind, value: _value,
		kinds: {0: {label: 'Clara'}, 1: {label: 'Média'}, 2: {label: 'Escura'}, 3: {label: 'Brasa'}}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-stack">
	<div id="style_stone"></div>
	<div id="style_stone_map"></div>
</div>

<!-- //@html-end -->
