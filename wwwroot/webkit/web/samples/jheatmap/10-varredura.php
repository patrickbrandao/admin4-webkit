<?php
	// @title: Varredura de uma leitura
	// @description: A faixa acesa percorre o mapa linha a linha enquanto a leitura está ativa e desacelera onde predominam células lentas. O ritmo usa escala logarítmica; a banda define quantas linhas acendem juntas.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _kind = [];
	for(var _i=0; _i<576; _i++) _kind.push(_i >= 430 && _i < 520 ? 2 : 0);

	jheatmap('sweep', {
		type: 'sweep',
		title: 'Pesos do modelo',
		subtitle: 'varredura por camada',
		kinds: {0: {label: 'Na placa'}, 2: {label: 'Na memória'}},
		kind: _kind,
		sweep: {active: true, speed: 60, band: 1}
	});

	var _bind = function(_domid, _sweep){
		stdlib.getdom(_domid).onclick = function(){ jheatmap_set('sweep', {sweep: _sweep}); };
	};
	_bind('sweep_on', {active: true});
	_bind('sweep_off', {active: false});
	_bind('sweep_slow', {speed: 25});
	_bind('sweep_fast', {speed: 600});
	_bind('sweep_one', {band: 1});
	_bind('sweep_three', {band: 3});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-row">
	<button class="demo-button" id="sweep_on">Iniciar</button>
	<button class="demo-button" id="sweep_off">Parar</button>
	<button class="demo-button" id="sweep_slow">Lenta</button>
	<button class="demo-button" id="sweep_fast">Rápida</button>
	<button class="demo-button" id="sweep_one">1 linha</button>
	<button class="demo-button" id="sweep_three">3 linhas</button>
</div>
<div id="sweep"></div>

<!-- //@html-end -->
