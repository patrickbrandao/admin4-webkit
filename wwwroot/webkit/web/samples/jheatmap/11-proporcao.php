<?php
	// @title: Proporção entre categorias
	// @description: No tipo split cada célula vale uma fração do total, em ordem de categoria. Serve quando só se conhecem os totais. Sem valores, todas as células ficam em contorno.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('split', {
		type: 'split',
		count: 640,
		title: 'Onde os dados foram atendidos',
		kinds: {
			0: {label: 'Memória'},
			1: {label: 'Servidor vizinho'},
			2: {label: 'Disco local'},
			3: {label: 'Arquivo remoto'}
		},
		shares: {0: 72, 1: 15, 2: 9, 3: 4},
		note: 'Cada célula vale 1/640 do total'
	});

	stdlib.getdom('split_random').onclick = function(){
		jheatmap_set('split', {shares: {0: Math.random() * 90 + 10, 1: Math.random() * 30, 2: Math.random() * 30, 3: Math.random() * 10}});
	};
	stdlib.getdom('split_empty').onclick = function(){ jheatmap_set('split', {shares: {}}); };

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-row">
	<button class="demo-button" id="split_random">Sortear valores</button>
	<button class="demo-button" id="split_empty">Sem dados</button>
</div>
<div id="split"></div>

<!-- //@html-end -->
