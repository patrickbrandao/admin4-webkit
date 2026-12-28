<?php
	// @title: Legendas
	// @description: Em colunas, em linha com a primeira categoria em destaque, em faixa proporcional ou nenhuma. legend_format troca a porcentagem por outro texto.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _legends = ['columns', 'inline', 'bar', 'none'];
	for(var _i=0; _i<_legends.length; _i++){
		jheatmap('legend_' + _legends[_i], {
			type: 'split', count: 240, height: 110,
			title: _legends[_i],
			legend: _legends[_i],
			kinds: {0: {label: 'Em uso'}, 1: {label: 'Reserva'}, 2: {label: 'Livre'}},
			shares: {0: 310, 1: 52, 2: 150}
		});
	}

	jheatmap('legend_format', {
		type: 'split', count: 240, height: 110,
		title: 'legend_format',
		kinds: {0: {label: 'Em uso'}, 1: {label: 'Reserva'}, 2: {label: 'Livre'}},
		shares: {0: 310, 1: 52, 2: 150},
		legend_format: function(_kind, _share, _percent){ return _share + ' GB'; }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-grid">
	<div id="legend_columns"></div>
	<div id="legend_inline"></div>
	<div id="legend_bar"></div>
	<div id="legend_format"></div>
	<div id="legend_none"></div>
</div>

<!-- //@html-end -->
