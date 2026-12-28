<?php
	// @title: Central de operações
	// @description: Painel de parede: tráfego total, a atividade de todos os enlaces e a situação de cada ponto de presença em blocos pequenos. Uma requisição a cada dois segundos alimenta tudo.
	// @layout: full
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('noc_main', {
		type: 'heat', frame: false, height: '100%',
		title: 'Enlaces', subtitle: 'atividade agora',
		legend: 'none',
		kinds: {0: {label: 'Fibra'}, 1: {label: 'Rádio'}, 2: {label: 'Satélite'}},
		note: '480 enlaces', note_right: 'Brilho: mais tráfego que os outros'
	});

	var _ready = false;
	uajax('noc_engine', {
		anchor: 'noc_main', datatype: 'json',
		url: '/web/samples/uiheatmap/json-uiheatmap.php', data: {console: 'pops'},
		interval: 2,
		onreply: function(_nid, _json){
			stdlib.set_html('noc_traffic', stdlib.number_format(_json.traffic, 1, ',', '.'));
			stdlib.set_html('noc_alerts', _json.alerts);
			jheatmap_set('noc_main', _json.main);

			for(var _i=0; _i<_json.pops.length; _i++){
				var _pop = _json.pops[_i];
				if(_ready){ jheatmap_set('noc_pop' + _i, {shares: _pop.shares}); continue; }
				jheatmap('noc_pop' + _i, {
					type: 'split', count: 60, columns: 15, height: 'auto', frame: false,
					title: _pop.name, legend: 'bar',
					kinds: {0: {label: 'No ar', color: '#A3B84B'}, 1: {label: 'Lento', color: '#E9C341'}, 2: {label: 'Fora', color: '#D93A5B'}},
					legend_format: function(_kind, _share){ return _share; },
					shares: _pop.shares
				});
			}
			_ready = true;
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	.noc { box-sizing: border-box; min-height: 100vh; padding: 32px; background: #090B0D; color: #E9ECEE; }
	.noc-top { display: grid; grid-template-columns: 260px minmax(0,1fr); gap: 40px; }
	.noc-name { color: #A7B0B8; font: 500 11.5px/1.2 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .12em; text-transform: uppercase; }
	.noc-number { margin: 14px 0 32px 0; font: 500 64px/.9 ui-monospace, Menlo, Consolas, monospace; letter-spacing: -.045em; }
	.noc-number small { margin-left: 8px; color: #7E8993; font-size: 13px; letter-spacing: 0; }
	.noc-pops { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 28px 32px; margin-top: 36px; padding-top: 28px; border-top: 1px solid #1A2026; }
	@media (max-width: 760px) { .noc { padding: 20px; } .noc-top { grid-template-columns: minmax(0,1fr); gap: 8px; } .noc-pops { grid-template-columns: repeat(auto-fit, minmax(220px,1fr)); } .noc-number { font-size: 48px; } }
</style>
<div class="noc">
	<div class="noc-top">
		<div>
			<div class="noc-name">Tráfego</div>
			<div class="noc-number"><span id="noc_traffic">-</span><small>Gbps</small></div>
			<div class="noc-name">Alertas</div>
			<div class="noc-number" style="margin-bottom:0;color:#D93A5B;"><span id="noc_alerts">-</span></div>
		</div>
		<div id="noc_main" style="height:320px;"></div>
	</div>
	<div class="noc-pops">
		<div id="noc_pop0"></div><div id="noc_pop1"></div><div id="noc_pop2"></div>
		<div id="noc_pop3"></div><div id="noc_pop4"></div><div id="noc_pop5"></div>
	</div>
</div>

<!-- //@html-end -->
