<?php
	// @title: Contêineres por servidor
	// @description: Um cartão por servidor e uma célula por contêiner, com brilho proporcional ao uso de processador (value_max: 100). Contorno vazio é contêiner parado; passe o mouse para ver o nome.
	// @layout: full
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _servers = ['srv1', 'srv2', 'srv3', 'srv4'];
	for(var _i=0; _i<_servers.length; _i++){
		jheatmap(_servers[_i], {
			type: 'map', height: 150,
			title: 'srv-' + (_i + 1) + '.example.com',
			value_max: 100, opacity: [0.18, 1],
			legend: 'bar',
			kinds: {
				0: {label: 'Normal', color: '#6E9CC9'},
				1: {label: 'Acima de 60%', color: '#E9C341'},
				2: {label: 'Acima de 85%', color: '#D93A5B'}
			},
			legend_format: function(_kind, _share){ return _share; },
			oncellclick: function(_nid, _index, _cell){
				stdlib.set_html('box_log', _cell.label);
			}
		});
	}

	uajax('box_engine', {
		anchor: 'box_log', datatype: 'json',
		url: '/web/samples/uiheatmap/json-uiheatmap.php', data: {console: 'containers'},
		interval: 2,
		onreply: function(_nid, _json){
			for(var _id in _json) jheatmap_set(_id, _json[_id]);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="box-sizing:border-box;min-height:100vh;padding:28px;background:#0E1114;color:#E9ECEE;">
	<div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 24px;margin-bottom:20px;">
		<div style="font-size:20px;font-weight:600;">Contêineres</div>
		<div style="color:#A7B0B8;font:12.5px/1.4 ui-monospace,Menlo,Consolas,monospace;">Selecionado: <span id="box_log">clique em uma célula</span></div>
	</div>
	<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:16px;">
		<div id="srv1"></div><div id="srv2"></div><div id="srv3"></div><div id="srv4"></div>
	</div>
</div>

<!-- //@html-end -->
