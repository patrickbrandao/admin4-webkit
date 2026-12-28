<?php
	// @title: Ajustes do calor
	// @description: Faíscas, ondas e halo podem ser desligados em separado. Por padrão a célula acende por estar mais ativa que as outras; com heat_range a escala passa a ser fixa.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('tune', {
		title: 'Atividade',
		loadmethod: 'json',
		url: '/web/samples/jheatmap/json-jheatmap.php',
		data: {console: 'map', count: 576},
		interval: 1
	});

	var _options = {sparks: true, ripples: true, glow: true, range: false};
	var _toggle = function(_name){
		stdlib.getdom('tune_' + _name).onchange = function(){
			_options[_name] = this.checked;
			jheatmap_refresh('tune', {
				sparks: _options.sparks, ripples: _options.ripples, glow: _options.glow,
				heat_range: (_options.range ? [5, 40] : false)
			});
		};
	};
	for(var _name in _options) _toggle(_name);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-row" style="gap:18px;">
	<label><input type="checkbox" id="tune_sparks" checked> Faíscas</label>
	<label><input type="checkbox" id="tune_ripples" checked> Ondas</label>
	<label><input type="checkbox" id="tune_glow" checked> Halo</label>
	<label><input type="checkbox" id="tune_range"> Escala fixa de 5 a 40 por segundo</label>
</div>
<div id="tune"></div>

<!-- //@html-end -->
