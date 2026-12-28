<?php
	// @title: Painel ao vivo, como no Basalt atual
	// @description: Reprodução do console do Basalt: ritmo de geração, ritmo de leitura e o mapa de experts com brasa, faíscas e ondas. Uma requisição por segundo alimenta tudo; a cada 40 segundos há uma pausa de 8.
	// @stage: 620
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// grafico de linha com preenchimento, 60 leituras
	var _chart = function(_domid, _list, _color, _fill){
		var _max = Math.max.apply(null, _list) * 1.25 || 1;
		var _points = _list.map(function(_value, _i){
			return (_i / (_list.length - 1) * 100).toFixed(2) + ',' + (97 - _value / _max * 90).toFixed(2);
		}).join(' ');
		stdlib.set_html(_domid, '<svg viewBox="0 0 100 100" preserveAspectRatio="none">'
			+ '<polygon points="0,97 ' + _points + ' 100,97" fill="' + _fill + '"/>'
			+ '<polyline points="' + _points + '" fill="none" stroke="' + _color + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>');
	};

	jheatmap('panel_map', {
		style: 'basalt',
		frame: false,
		height: '100%',
		title: 'Experts',
		subtitle: 'última requisição',
		legend: 'inline',
		kinds: {
			0: {label: 'VRAM'},
			1: {label: 'Placa vizinha'},
			2: {label: 'CPU'}
		},
		note: '18 experts por célula · Brilho: mais usados que o normal'
	});

	uajax('panel_engine', {
		anchor: 'panel_map', datatype: 'json',
		url: '/web/samples/jheatmap/json-jheatmap.php', data: {console: 'panel'},
		interval: 1,
		onreply: function(_nid, _json){
			var _dec = stdlib.getdom('panel_decode');
			_dec.innerHTML = _json.decode.toFixed(1);
			// em atividade, o numero usa a mesma escala de brasa do mapa
			_dec.style.color = (_json.busy ? jheatmap_color(Math.max(0.56, _json.decode / 400)) : '');
			stdlib.set_html('panel_decode_sub', _json.busy ? '1 slot · em uso' : '1 slot · livre');
			stdlib.set_html('panel_prefill', stdlib.number_format(_json.prefill, 0, ',', '.'));
			_chart('panel_decode_chart', _json.decode_history, _json.busy ? '#FF7A3D' : '#A7B0B8', _json.busy ? 'rgba(255,122,61,.14)' : 'rgba(154,164,173,.08)');
			_chart('panel_prefill_chart', _json.prefill_history, '#A7B0B8', 'rgba(154,164,173,.08)');
			_json.map.shares = _json.shares;
			jheatmap_set('panel_map', _json.map);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<style>
	.panel { box-sizing: border-box; min-height: 620px; padding: 40px; background: #090B0D; color: #E9ECEE; display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,1fr) minmax(340px,34%); gap: 40px 56px; }
	.panel-col { display: flex; flex-direction: column; min-width: 0; }
	.panel .panel-name { color: #A7B0B8; font: 500 11.5px/1.2 ui-monospace, Menlo, Consolas, monospace; letter-spacing: .12em; text-transform: uppercase; }
	.panel .panel-number { margin-top: 20px; font: 500 clamp(44px, 7vw, 92px)/.9 ui-monospace, Menlo, Consolas, monospace; letter-spacing: -.045em; white-space: nowrap; }
	.panel .panel-number small { margin-left: 10px; color: #7E8993; font-size: 13px; letter-spacing: 0; }
	.panel .panel-sub { margin-top: 16px; color: #7E8993; font-size: 12px; }
	.panel .panel-chart { flex: 1; min-height: 140px; margin-top: 34px; }
	.panel .panel-chart svg { display: block; width: 100%; height: 100%; }
	@media (max-width: 980px) { .panel { grid-template-columns: minmax(0,1fr) minmax(0,1fr); padding: 24px; } .panel-map { grid-column: 1 / -1; height: 400px; } }
	@media (max-width: 560px) { .panel { grid-template-columns: minmax(0,1fr); } }
</style>
<div class="panel">
	<div class="panel-col">
		<div class="panel-name">Geração</div>
		<div class="panel-number"><span id="panel_decode">-</span><small>tok/s</small></div>
		<div class="panel-sub" id="panel_decode_sub"></div>
		<div class="panel-chart" id="panel_decode_chart"></div>
	</div>
	<div class="panel-col">
		<div class="panel-name">Leitura</div>
		<div class="panel-number"><span id="panel_prefill">-</span><small>tok/s</small></div>
		<div class="panel-sub">último pedido</div>
		<div class="panel-chart" id="panel_prefill_chart"></div>
	</div>
	<div class="panel-map" id="panel_map"></div>
</div>

<!-- //@html-end -->
