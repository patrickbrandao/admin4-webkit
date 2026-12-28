<?php
	// @title: Cores e escala próprias
	// @description: Cada categoria aceita label, color, hollow (vazada), solid (sempre cheia) e mark (contorno durante a atividade). Com value_max o brilho fica proporcional ao valor, ideal para porcentagens. Células com kind false ficam só no contorno.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _cells = [];
	for(var _i=0; _i<200; _i++){
		// 8 posicoes sem equipamento
		if(_i > 190){ _cells.push({kind: false, label: 'Vaga ' + (_i + 1)}); continue; }
		var _use = Math.round(Math.random() * 100);
		_cells.push({kind: _use > 92 ? 2 : (_use > 75 ? 1 : 0), value: _use, label: 'Disco ' + (_i + 1) + ': ' + _use + '%'});
	}

	jheatmap('colors', {
		type: 'map',
		cells: _cells,
		value_max: 100,
		title: 'Ocupação dos discos',
		kinds: {
			0: {label: 'Normal', color: '#A3B84B'},
			1: {label: 'Atenção', color: '#E9C341'},
			2: {label: 'Crítico', color: '#D93A5B'}
		},
		legend_format: function(_kind, _share){ return _share + ' discos'; },
		note: 'Brilho: ocupação de 0 a 100%'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="colors"></div>

<!-- //@html-end -->
