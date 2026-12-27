<?php
	// @title: Estilo green
	// @description: Grade semanal no estilo green (verde): edição com leitura do valor e versão somente leitura com linha de feriado.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// uma sequencia de 24 horas por dia, de domingo a sabado, mais o feriado
	var _value = '000000000000000000000000:000000001111011111000000:000000001111011111000000:000000001111011111000000:000000001111011111000000:000000001111011111000000:000000001111000000000000:000000000000000000000000';

	// 1. editavel: clique nas celulas, nos dias, nas horas ou nos icones do topo
	jwtable('wt_edit', { style: 'green', value: _value });

	// 2. somente leitura, com a linha de feriado
	jwtable('wt_read', { style: 'green', value: _value, readonly: true, holiday: true });

	// ler o valor atual da grade
	wt_show = function(){
		stdlib.set_html('wt_log', jwtable_get('wt_edit').split(':').join('<br>'));
	};

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-flow">
	<div class="demo-card demo-scroll">
		<p class="demo-label">Editável</p>
		<div id="wt_edit"></div>
		<div class="demo-row" style="margin: 16px 0 0 0;"><button type="button" class="demo-button" onclick="wt_show();">Ler valor</button></div>
		<div class="demo-output" id="wt_log"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">Somente leitura, com feriado</p>
		<div id="wt_read"></div>
	</div>
</div>

<!-- //@html-end -->
