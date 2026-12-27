<?php
	// @title: Ping estático
	// @description: Gráfico de ping com loadmethod static e fila vazia (sem carga remota).
?>
<script language="javascript">

	function widget_boot(){

//@script-start

		jchart('zchart', {
			// fonte de dados
			loadmethod: 'static',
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
			queue: { },
			columns: 30
		});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-fit demo-scroll">
	<p class="demo-label">Latência sem amostras</p>
	<div id="zchart"></div>
</div>

<!-- //@html-end -->
