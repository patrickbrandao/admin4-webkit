<?php
	// @title: Estilo vyellow
	// @description: Barra de progresso no estilo vyellow (amarelo com brilho animado): espera pelo primeiro valor, valor alterado por código, atualização por JSON e HTML estático.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 1. sem valor ainda: barra de espera
	jprogress('pg_wait', { style: 'vyellow', width: 300, value: 0 });

	// 2. valor alterado por codigo
	jprogress('pg_set', {
		style: 'vyellow',
		width: 300,
		total: 100, value: 45,
		onchange: function(_nid, _value, _total){
			stdlib.set_html('pg_log', 'onchange: ' + _value + ' de ' + _total);
		}
	});
	pg_step = function(_diff){
		var _value = jprogress_list[stdlib.importxid('pg_set')].value + _diff;
		jprogress_set('pg_set', Math.max(5, Math.min(100, _value)));
	};

	// 3. valor buscado no servidor a cada segundo
	jprogress('pg_json', {
		style: 'vyellow',
		width: 300,
		loadmethod: 'json',
		url: '/web/samples/jprogress/json-jprogress.php',
		data: { console: 't1' },
		interval: 1, timeout: 2, repeat: 60
	});

	// 4. HTML pronto, para tabelas e listas
	stdlib.set_html('pg_10', jprogress_static({ style: 'vyellow', width: 140, perc: 10 }));
	stdlib.set_html('pg_50', jprogress_static({ style: 'vyellow', width: 140, perc: 50 }));
	stdlib.set_html('pg_100', jprogress_static({ style: 'vyellow', width: 140, perc: 100 }));

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 560px;">
	<div class="demo-form">
		<span>Aguardando valor</span>
		<div id="pg_wait"></div>
		<span>Por código</span>
		<div id="pg_set"></div>
		<span></span>
		<div class="demo-row" style="margin: 0;">
			<button type="button" class="demo-button" onclick="pg_step(-10);">Menos 10</button>
			<button type="button" class="demo-button" onclick="pg_step(10);">Mais 10</button>
		</div>
		<span>Por JSON</span>
		<div id="pg_json"></div>
		<span>Estático, 10%</span>
		<div id="pg_10"></div>
		<span>Estático, 50%</span>
		<div id="pg_50"></div>
		<span>Estático, 100%</span>
		<div id="pg_100"></div>
	</div>
	<div class="demo-output" id="pg_log">Use os botões para mudar o valor.</div>
</div>

<!-- //@html-end -->
