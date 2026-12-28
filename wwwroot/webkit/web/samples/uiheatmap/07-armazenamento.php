<?php
	// @title: Armazenamento por volume
	// @description: As células grandes são os volumes do servidor. Clique em um deles para ver, na colmeia ao lado, do que ele é feito: cada célula vale uma fração do espaço.
	// @stage: 540
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _volumes = [
		{label: 'Sistema', text: '120 GB', size: 120, shares: {0: 34, 1: 6, 2: 12, 3: 68}},
		{label: 'Máquinas', text: '4,0 TB', size: 4000, shares: {0: 2310, 1: 640, 2: 180, 3: 870}, active: true},
		{label: 'Arquivos', text: '8,0 TB', size: 8000, shares: {0: 5200, 1: 900, 2: 320, 3: 1580}},
		{label: 'Cópias', text: '12 TB', size: 12000, shares: {0: 1100, 1: 9400, 2: 0, 3: 1500}},
		{label: 'Registros', text: '500 GB', size: 500, shares: {0: 60, 1: 20, 2: 310, 3: 110}}
	];

	// mostrar a composicao de um volume
	var _open = function(_index){
		var _volume = _volumes[_index];
		jheatmap_refresh('store_map', {
			title: _volume.label, subtitle: _volume.text, shares: _volume.shares,
			note: 'Cada célula: ' + stdlib.number_format(_volume.size / 400, 1, ',', '.') + ' GB'
		});
	};

	wide('store', {
		title: 'Armazenamento: srv-1.example.com', icon: 'drive',
		width: 900, height: 420, min_width: 700, min_height: 360,
		html: stdlib.cut_html('store_html'),
		onload: function(){
			jheatmap('store_list', {
				style: 'diagram', height: '100%', columns: 2,
				title: 'Volumes', cells: _volumes,
				oncellclick: function(_nid, _index){
					for(var _i=0; _i<_volumes.length; _i++) jheatmap_set_cell(_nid, _i, {active: _i == _index});
					_open(_index);
				}
			});
			jheatmap('store_map', {
				style: 'glass', type: 'split', height: '100%', count: 400,
				legend: 'columns',
				kinds: {0: {label: 'Dados'}, 1: {label: 'Cópias'}, 2: {label: 'Registros', color: '#E9C341'}, 3: {label: 'Livre', color: '#2A333C'}},
				legend_format: function(_kind, _share){
					return (_share >= 1000 ? stdlib.number_format(_share / 1000, 1, ',', '.') + ' TB' : _share + ' GB');
				}
			});
			_open(1);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="store_html">
	<div style="position:absolute;top:0;left:0;right:0;bottom:0;background:#0E1114;">
		<div id="store_list" style="position:absolute;top:0;left:0;width:340px;bottom:0;"></div>
		<div id="store_map" style="position:absolute;top:0;left:340px;right:0;bottom:0;border-left:1px solid #262E36;"></div>
	</div>
</div>

<!-- //@html-end -->
