<?php
	// @title: Taxa de download e upload
	// @description: Dois gráficos de taxa (bit/s) com série em área e série em linha, variando o gradiente de fundo; carga JSON a cada 1s.
	// @debug: 0
?>
<script language="javascript">

	function widget_boot(){

//@script-start

		jchart('grante1_chart', {
			loadmethod: 'json',
			url: '/web/samples/jchart/json-jchart.php',
			interval: 1,
			data: {console: 'rate' },

			// ---------------------------------- grafico
			// dimensoes gerais
			width: 700,
			height: 280,
			color: '#666',
			bgcolor: 'transparent',
			type: 'rate',
			dataformat: 'bit',
			colwidth: 8,

			chart: {
				gradient: palette.gradient({
					type: 'horizontal',
					colors: {0: '#F9FFFF', 1: '#FFFFFF'},
					xcolors: {0: '#CFE2D5', 1: '#F1F7F2'}
				}),
				
			},
			onreply: function(_nid, _json){
				stdlib.logit('grate1 reply: '+stdlib.debugobj(_json));
			},

			columns: 30,
			border: 'none',
			
			// xcolors: {0: '#CFE2D5', 1: '#F1F7F2'}
			series: {
				download: {
					label: 'Download',
					type: 'area',

					linecolor: '#399d98',
					areacolor: '#399d983c',

					xlinecolor: '#3a3',
					xareacolor: '#2925',

					linewidth: 1.0,
					shadow: 0
				},
				/*
				upload: {
					label: 'Upload',
					type: 'line',
					linecolor: '#36a',
				}
				*/
				upload: {
					label: 'Upload',
					type: 'line',
					linecolor: '#ea5799',
					areacolor: '#22229911',
					linewidth: 1.5,
					shadow: 0
				},

				// total: 0b2558
			}
		});

		jchart('grante2_chart', {
			loadmethod: 'json',
			url: '/web/samples/jchart/json-jchart.php',
			interval: 1,
			data: {console: 'rate' },

			// ---------------------------------- grafico
			// dimensoes gerais
			width: 700,
			height: 280,
			color: '#666',
			bgcolor: 'transparent',
			type: 'rate',
			dataformat: 'bit',
			colwidth: 8,

			chart: {
				gradient: palette.gradient({
					type: 'horizontal',
					xcolors: {0: '#F9FFFF', 1: '#FFFFFF'},
					colors: {0: '#CFE2D5', 1: '#F1F7F2'}
				}),
				
			},

			columns: 30,
			border: 'none',
			
			// xcolors: {0: '#CFE2D5', 1: '#F1F7F2'}
			series: {
				download: {
					label: 'Download',
					type: 'area',
					linecolor: '#3a3',
					areacolor: '#2925',
					linewidth: 1.0,
					shadow: 0
				},
				upload: {
					label: 'Upload',
					type: 'line',
					linecolor: '#36a',
				}
			}
		});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-flow">
	<div class="demo-card demo-scroll">
		<p class="demo-label">Fundo com gradiente claro</p>
		<div id="grante1_chart"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">Fundo com gradiente verde</p>
		<div id="grante2_chart"></div>
	</div>
</div>

<!-- //@html-end -->
