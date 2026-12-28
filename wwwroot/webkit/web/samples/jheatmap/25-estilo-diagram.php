<?php
	// @title: Estilo diagram
	// @description: Células grandes de ardósia com marcador, nome e valor. O marcador assume a cor da categoria e active destaca a célula em brasa. Clique para mudar o destaque.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _cells = [
		{label: 'Internet', text: '10 Gbps', kind: 1},
		{label: 'Roteador', text: '42% de uso', kind: 4, active: true},
		{label: 'Servidores', text: '18 ativos', kind: 4},
		{label: 'Banco de dados', text: '2 réplicas', kind: 3},
		{label: 'Cópias', text: 'há 3 horas', kind: 2}
	];

	jheatmap('style_diagram', {
		style: 'diagram',
		columns: 3,
		height: 380,
		kinds: {1: {label: 'Externo'}, 2: {label: 'Arquivo'}, 3: {label: 'Dados'}, 4: {label: 'Operação'}},
		legend: 'none',
		cells: _cells,
		oncellclick: function(_nid, _index){
			for(var _i=0; _i<_cells.length; _i++) jheatmap_set_cell(_nid, _i, {active: _i == _index});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="style_diagram"></div>

<!-- //@html-end -->
