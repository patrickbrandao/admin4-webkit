<?php
	// @title: Gráfico em janela
	// @description: A forma mais curta de uma tela de monitoramento: uma janela com um único jchart dentro, em fundo escuro, com três séries de memória atualizadas a cada segundo.
	// @stage: 500
	// Telas de origem: admin4-system, jrpc/rambasic.php; admin4-network, jrpc/netdev.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _serie = function(_label, _type, _color){
		return { label: _label, type: _type, linecolor: _color, areacolor: _color+'44', linewidth: 1.5, shadow: 0 };
	};

	wide('ramchart', {
		title: 'Memória RAM (GB)', icon: 'memory-ddr',
		style: 'sblack',
		bstyle: 'background-color:#14181d;',
		width: 660, height: 350,
		resizable: false, scroll: false,
		html: '<div id="ramchart_view" style="margin-left:14px;"></div>',
		onload: function(){
			jchart('ramchart_view', {
				loadmethod: 'json',
				url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'ram' },
				interval: 1,
				width: 620, height: 330,
				color: '#aaa', bgcolor: '#14181d',
				type: 'rate', dataformat: 'number', fixedsize: 1,
				chart: { gradient: palette.gradient({ type: 'horizontal', colors: { 0: '#222a33', 1: '#14181d' } }) },
				columns: 30,
				series: {
					used: _serie('Usada', 'area', '#ff5533'),
					cached: _serie('Cache', 'line', '#ff9900'),
					shared: _serie('Compartilhada', 'line', '#00bbbb')
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<!-- a janela e o grafico sao criados pelo javascript -->

<!-- //@html-end -->
