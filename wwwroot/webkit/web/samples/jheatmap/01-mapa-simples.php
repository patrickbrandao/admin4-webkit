<?php
	// @title: Mapa simples
	// @description: Uma lista de células com categoria (cor), intensidade (brilho) e atividade. Sem tipo nem estilo informados, vale o estilo basalt com o calor animado.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 240 celulas: a maioria calma, algumas muito ativas
	var _cells = [];
	for(var _i=0; _i<240; _i++){
		var _busy = Math.pow(Math.random(), 6) * 20;
		_cells.push({
			label: 'Célula ' + (_i + 1),
			kind: (_i % 17 == 0 ? 2 : (_i % 11 == 0 ? 1 : 0)),
			value: _busy * 4,
			rate: _busy
		});
	}

	jheatmap('heat1', {
		title: 'Atividade',
		kinds: {
			0: {label: 'Local'},
			1: {label: 'Vizinho'},
			2: {label: 'Remoto'}
		},
		cells: _cells,
		note: '240 células',
		note_right: 'Brilho: mais ativa que as outras'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="heat1"></div>

<!-- //@html-end -->
