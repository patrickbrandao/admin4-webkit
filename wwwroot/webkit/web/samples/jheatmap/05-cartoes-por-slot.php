<?php
	// @title: Blocos pequenos em cartões
	// @description: O mesmo mapa em miniatura: 60 células por cartão, na proporção de cada categoria. Em espaço menor ainda, a legenda em faixa dispensa a colmeia.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _kinds = {
		0: {label: 'VRAM'},
		1: {label: 'Vizinha'},
		4: {label: 'PCIe'},
		2: {label: 'CPU'}
	};
	var _slots = [
		{0: 94, 1: 3, 4: 0, 2: 3},
		{0: 71, 1: 14, 4: 6, 2: 9},
		{0: 48, 1: 22, 4: 12, 2: 18}
	];

	for(var _i=0; _i<_slots.length; _i++){
		jheatmap('slot' + _i, {
			type: 'split',
			count: 60, columns: 15, height: 'auto',
			title: 'Slot ' + (_i + 1),
			legend: 'bar',
			kinds: _kinds,
			shares: _slots[_i]
		});
	}

	// so titulo e legenda, sem a colmeia
	jheatmap('slot_bar', {
		type: 'split', height: 0,
		title: 'Todos os slots', subtitle: 'média',
		legend: 'bar', kinds: _kinds,
		shares: {0: 71, 1: 13, 4: 6, 2: 10}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:start;">
	<div id="slot0"></div>
	<div id="slot1"></div>
	<div id="slot2"></div>
</div>
<div style="margin-top:16px;" id="slot_bar"></div>

<!-- //@html-end -->
