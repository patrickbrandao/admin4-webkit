<?php
	// @title: Tamanhos e colunas
	// @description: Sem ajuste, o componente procura o número de colunas que deixa as células maiores. Também é possível fixar as colunas, a largura da célula ou a distância entre elas.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _value = [];
	for(var _i=0; _i<576; _i++) _value.push(Math.pow(Math.random(), 3) * 40);

	var _maps = {
		size_auto:    {title: 'Automático', height: 200},
		size_columns: {title: 'columns: 48', columns: 48, height: 'auto'},
		size_cell:    {title: 'cell_size: 12', cell_size: 12, height: 'auto'},
		size_gap:     {title: 'gap: 6', gap: 6, height: 200},
		size_left:    {title: "align: 'left'", align: 'left', columns: 36, height: 120},
		size_center:  {title: "align: 'center'", align: 'center', columns: 36, height: 120}
	};
	for(var _id in _maps){
		_maps[_id].style = 'glass';
		_maps[_id].value = _value;
		jheatmap(_id, _maps[_id]);
	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-grid">
	<div id="size_auto"></div>
	<div id="size_columns"></div>
	<div id="size_cell"></div>
	<div id="size_gap"></div>
	<div id="size_left"></div>
	<div id="size_center"></div>
</div>

<!-- //@html-end -->
