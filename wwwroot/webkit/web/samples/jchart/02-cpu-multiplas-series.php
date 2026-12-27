<?php
	// @title: CPU com múltiplas séries
	// @description: Gráfico de frequência (hz) com 8 séries em linha, uma por núcleo de CPU, carga JSON a cada 1s.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

		jchart('ychart', {

			// fonte de dados
			loadmethod: 'json',
			url: '/web/samples/jchart/json-jchart.php',
			interval: 1,
			data: {console: 'cpu' },

			// ---------------------------------- grafico
			// dimensoes gerais
			width: 700,
			height: 480,
			color: '#aaa',
			bgcolor: 'transparent',

			type: 'rate',
			dataformat: 'hz',
			chart: {
				gradient: palette.gradient({
					type: 'horizontal',
					colors: {0: '#66556622', 1: '#ddddee22'}
				})	
			},
			columns: 30,
			series: {
				a: {
					label: 'CPU 0',
					type: 'line',
					linecolor: '#0B9',
					linewidth: 1.0,
					shadow: 0
				},
				b: {
					label: 'CPU 1',
					type: 'line',
					linecolor: '#00A',
					linewidth: 1.0,
					shadow: 0
				},
				c: {
					label: 'CPU 2',
					type: 'line',
					linecolor: '#B90',
					linewidth: 1.0,
					shadow: 0
				},
				d: {
					label: 'CPU 3',
					type: 'line',
					linecolor: '#0CF',
					linewidth: 1.0,
					shadow: 0
				},
				e: {
					label: 'CPU 4',
					type: 'line',
					linecolor: '#F33',
					linewidth: 1.0,
					shadow: 0
				},
				f: {
					label: 'CPU 5',
					type: 'line',
					linecolor: '#fff',
					linewidth: 1.0,
					shadow: 0
				},
				g: {
					label: 'CPU 6',
					type: 'line',
					linecolor: '#FF6',
					linewidth: 1.0,
					shadow: 0
				},
				h: {
					label: 'CPU 7',
					type: 'line',
					linecolor: '#0F0',
					linewidth: 1.0,
					shadow: 0
				}
			}
		});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-fit demo-scroll">
	<p class="demo-label">Uso por núcleo de CPU</p>
	<div id="ychart"></div>
</div>

<!-- //@html-end -->
