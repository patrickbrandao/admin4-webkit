<?php
	// @title: Estilo dashed
	// @description: Linha tracejada: dasharray define os traços e flowrate anima o fluxo entre as pontas.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// a camada SVG cobre a pagina: as coordenadas sao as do documento
	var _layer = 'position: absolute; left: 0; top: 0; border: none; pointer-events: none;';
	var _stage = document.getElementById('jl_stage').getBoundingClientRect();
	var _x = _stage.left + window.scrollX + 40;
	var _y = _stage.top + window.scrollY + 50;

	// 1. linha com texto no meio
	jline('jl_label', {
		style: 'dashed', wstyle: _layer,
		x1: _x, y1: _y, x2: _x + 360, y2: _y,
		width: 3, color: '#1a5fb4', dasharray: '10,8', flowrate: 1, flowint: 40,
		label: '1 Gbps'
	});

	// 2. pontas arrastaveis: jline_edit() cria um item em cada ponta
	jline('jl_edit', {
		style: 'dashed', wstyle: _layer,
		x1: _x, y1: _y + 70, x2: _x + 360, y2: _y + 150,
		width: 2, color: '#667085', dasharray: '6,6', flowrate: 0,
		onchange: function(_nid){
			stdlib.set_html('jl_log', 'x1=' + jline_get(_nid, 'x1') + ' y1=' + jline_get(_nid, 'y1') + ' x2=' + jline_get(_nid, 'x2') + ' y2=' + jline_get(_nid, 'y2'));
		}
	});
	jline_edit('jl_edit', 1);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" id="jl_stage" style="height: 260px;"></div>
<div class="demo-output" id="jl_log">Arraste um dos círculos.</div>

<!-- //@html-end -->
