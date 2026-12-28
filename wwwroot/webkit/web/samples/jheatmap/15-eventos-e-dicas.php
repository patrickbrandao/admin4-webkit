<?php
	// @title: Eventos e dicas
	// @description: Clique, entrada e saída do mouse recebem o número e os dados da célula, inclusive os campos extras de cells. ontip escreve a dica e jheatmap_set_cell() altera uma célula só.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _cells = [];
	for(var _i=0; _i<180; _i++)
		_cells.push({kind: _i % 13 == 0 ? 2 : 0, value: (_i * 7) % 30, name: 'servico-' + (100 + _i), owner: _i % 2 ? 'Ana' : 'Bruno'});

	jheatmap('events', {
		style: 'glass',
		cells: _cells,
		title: 'Serviços',
		kinds: {0: {label: 'Ativo'}, 2: {label: 'Suspenso'}},
		oncellclick: function(_nid, _index, _cell){
			// alternar entre ativo e suspenso
			jheatmap_set_cell(_nid, _index, {kind: _cell.kind == 0 ? 2 : 0});
			stdlib.set_html('events_log', 'clique em ' + _cell.name + ' (' + _cell.owner + ')');
		},
		onmouseover: function(_nid, _index, _cell){
			stdlib.set_html('events_over', _cell.name);
		},
		onmouseout: function(){
			stdlib.set_html('events_over', '-');
		},
		ontip: function(_nid, _index, _cell){
			return _cell.name + '\nResponsável: ' + _cell.owner;
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="events"></div>
<p class="demo-output">Sob o mouse: <span id="events_over">-</span></p>
<p class="demo-output">Evento: <span id="events_log">-</span></p>

<!-- //@html-end -->
