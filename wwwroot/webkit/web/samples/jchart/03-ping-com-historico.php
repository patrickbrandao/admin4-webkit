<?php
	// @title: Ping com histórico inicial
	// @description: Gráfico de ping com fila (queue) pré-carregada e novas amostras via JSON a cada 0,5s.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

		jchart('wchart', {

			// fonte de dados
			loadmethod: 'json',
			url: '/web/samples/jchart/json-jchart.php',
			interval: 0.5,
			data: {console: 'ping' },

			// ---------------------------------- grafico
			// dimensoes gerais
			width: 700,
			height: 280,
			color: '#444',
			type: 'ping',
			background:'transparent',
			chart: {
				xgradient: palette.gradient({ type: 'horizontal', colors: {0: '#66556622', 1: '#ddddee22'} })
			},
			queue: {
				0: {us: 500000, lost: 0},
				1:{us: 34303, lost: 0},
				2:{us: 21980, lost: 0},
				3:{us: 10930, lost: 0},
				4:{us: 8124, lost: 0},
				5:{us: 6501, lost: 0},
				6:{us: 0, lost: 1},
				7:{us: 13078, lost: 0},
				8:{us: 9169, lost: 0},
				9:{us: 30469, lost: 0},
				10:{us: 33206, lost: 0},
				11:{us: 29686, lost: 0},
				12:{us: 0, lost: 1},
				13:{us: 21700, lost: 0},
				14:{us: 5299, lost: 0},
				15:{us: 29471, lost: 0},
				16:{us: 15676, lost: 0},
				17:{us: 0, lost: 1},
				18:{us: 6820, lost: 0},
				19:{us: 15577, lost: 0},
				20:{us: 33681, lost: 0},
				21:{us: 8845, lost: 0},
				22:{us: 16442, lost: 0},
				23:{us: 17931, lost: 0},
				24:{us: 10663, lost: 0},
				25:{us: 12001, lost: 0},
				26:{us: 22071, lost: 0},
				27:{us: 32183, lost: 0},
				28:{us: 22855, lost: 0},
				29:{us: 5631, lost: 0},
				30:{us: 8037, lost: 0},
				31:{us: 10999, lost: 0},
				32:{us: 6299, lost: 0},
				33:{us: 0, lost: 1},
				34:{us: 32280, lost: 0},
				35:{us: 13677, lost: 0},
				36:{us: 29823, lost: 0},
				37:{us: 20465, lost: 0},
				38:{us: 0, lost: 1},
				39:{us: 28753, lost: 0},
				40:{us: 13858, lost: 0},
				41:{us: 32495, lost: 0},
				42:{us: 10187, lost: 0},
				43:{us: 0, lost: 1},
				44:{us: 28078, lost: 0},
				45:{us: 0, lost: 1},
				46:{us: 6775, lost: 0},
				47:{us: 17364, lost: 0},
				48:{us: 12511, lost: 0},
				49:{us: 19747, lost: 0},
				50:{us: 7418, lost: 0},
				51:{us: 15786, lost: 0},
				52:{us: 26551, lost: 0},
				53:{us: 0, lost: 1},
				54:{us: 32953, lost: 0},
				55:{us: 0, lost: 1},
				56:{us: 13094, lost: 0},
				57:{us: 0, lost: 1},
				58:{us: 15363, lost: 0},
				59:{us: 15031, lost: 0},
				60:{us: 15924, lost: 0},
				61:{us: 27559, lost: 0}
			},
			columns: 30
		});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-fit demo-scroll">
	<p class="demo-label">Latência e perda de pacotes</p>
	<div id="wchart"></div>
</div>

<!-- //@html-end -->
