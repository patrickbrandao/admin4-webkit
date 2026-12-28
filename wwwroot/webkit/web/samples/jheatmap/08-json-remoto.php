<?php
	// @title: Carga remota por JSON
	// @description: O motor cm_* busca os dados a cada segundo. Para mapas grandes, a resposta leva uma lista por medida (kind, value e rate). A primeira requisição espera 2 segundos para mostrar o indicador de espera.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('remote', {
		title: 'Leitura remota',
		kinds: {0: {label: 'Local'}, 1: {label: 'Vizinho'}, 2: {label: 'Remoto'}},
		loadmethod: 'json',
		url: '/web/samples/jheatmap/json-jheatmap.php',
		data: {console: 'map', count: 576},
		wait: 2,
		interval: 1,
		onreply: function(_nid, _json){
			var _sum = _json.rate.reduce(function(_a, _b){ return _a + _b; }, 0);
			stdlib.set_html('remote_log', _sum + ' consultas no último segundo');
		}
	});

	// o mesmo indicador pode ser usado fora do mapa
	stdlib.set_html('remote_wait', jheatmap_wait_html());

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="remote"></div>
<p class="demo-output">Resposta: <span id="remote_log">aguardando</span></p>
<p class="demo-output">Indicador avulso: <span id="remote_wait"></span></p>

<!-- //@html-end -->
