<?php
	// @title: Paleta colorida
	// @description: Gráfico de linhas com a paleta 0: cores variadas, a paleta padrão (a de número 3 é igual).
	// @debug: 0
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// sdata: uma chave por serie, com o valor de cada categoria
	chart('gl_chart', {
		width: 640, height: 300,
		chart: {
			palette: 0,
			caption: 'Atendimentos por mês',
			subcaption: 'Dados fictícios',
			xaxisname: 'Mês',
			yaxisname: 'Chamados'
		},
		series_text: { fone: 'Telefone', mail: 'E-mail', chat: 'Chat', site: 'Site' },
		sdata: {
			fone: { Jan: 82, Fev: 74, Mar: 91, Abr: 66, Mai: 58, Jun: 49 },
			mail: { Jan: 35, Fev: 42, Mar: 38, Abr: 47, Mai: 51, Jun: 44 },
			chat: { Jan: 12, Fev: 21, Mar: 34, Abr: 45, Mai: 62, Jun: 78 },
			site: { Jan: 5, Fev: 9, Mar: 14, Abr: 13, Mai: 19, Jun: 26 }
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-fit demo-scroll"><div id="gl_chart"></div></div>

<!-- //@html-end -->
