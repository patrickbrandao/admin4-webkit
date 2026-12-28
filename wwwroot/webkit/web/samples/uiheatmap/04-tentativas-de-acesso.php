<?php
	// @title: Tentativas de acesso em tempo real
	// @description: Cada célula é um endereço de origem. As tentativas chegam uma a uma por jheatmap_hit() e apagam aos poucos; quem insiste fica em brasa. Um clique bloqueia o endereço, que passa a vermelho.
	// @stage: 560
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 256 enderecos do bloco 203.0.113.0/24; quatro deles insistem
	var _insist = [24, 77, 141, 208];
	var _users = ['admin', 'root', 'suporte', 'teste', 'backup'];
	var _blocked = {}, _log = [], _total = 0, _denied = 0, _timer = 0;
	var _kind = [];
	for(var _i=0; _i<256; _i++) _kind.push(0);

	var _attempt = function(){
		if(!jheatmap_obj('access_map')){ window.clearInterval(_timer); return; }
		var _index = (Math.random() < 0.72 ? _insist[Math.floor(Math.random() * 4)] : Math.floor(Math.random() * 256));
		if(_blocked[_index]) _denied++;
		else{
			_total++;
			jheatmap_hit('access_map', _index);
			_log.unshift('<div><span>203.0.113.' + _index + '</span><span>' + _users[Math.floor(Math.random() * _users.length)] + '</span></div>');
			_log.length = Math.min(_log.length, 14);
			stdlib.set_html('access_log', _log.join(''));
		}
		stdlib.set_html('access_total', _total);
		stdlib.set_html('access_denied', _denied);
	};

	wide('access', {
		title: 'Acessos recusados: fw-1.example.com', icon: 'key',
		width: 880, height: 460, min_width: 640, min_height: 360,
		html: stdlib.cut_html('access_html'),
		onload: function(){
			jheatmap('access_map', {
				type: 'heat', height: '100%',
				title: 'Origem das tentativas', subtitle: '203.0.113.0/24',
				kind: _kind, value_scale: 3, decay: 0.9,
				kinds: {0: {label: 'Observado'}, 3: {label: 'Bloqueado', color: '#D93A5B', solid: true}},
				legend_format: function(_kind, _share){ return _share; },
				note: 'Clique em um endereço para bloquear ou liberar',
				ontip: function(_nid, _index){ return '203.0.113.' + _index; },
				oncellclick: function(_nid, _index){
					_blocked[_index] = !_blocked[_index];
					jheatmap_set_cell(_nid, _index, {kind: _blocked[_index] ? 3 : 0, value: 0, rate: 0});
				}
			});
			_timer = window.setInterval(_attempt, 180);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="access_html">
	<style>
		.access-side { position: absolute; top: 0; right: 0; bottom: 0; width: 240px; box-sizing: border-box; padding: 18px; overflow: hidden; border-left: 1px solid #1A2026; color: #E9ECEE; }
		.access-side p { display: flex; justify-content: space-between; margin: 0 0 8px 0; color: #A7B0B8; font-size: 12.5px; }
		.access-side b { color: #E9ECEE; font: 500 15px/1 ui-monospace, Menlo, Consolas, monospace; }
		#access_log { margin-top: 16px; padding-top: 12px; border-top: 1px solid #1A2026; }
		#access_log div { display: flex; justify-content: space-between; color: #A7B0B8; font: 12px/22px ui-monospace, Menlo, Consolas, monospace; }
		#access_log div:first-child { color: #FFB547; }
	</style>
	<div style="position:absolute;top:0;left:0;right:0;bottom:0;background:#090B0D;">
		<div id="access_map" style="position:absolute;top:0;left:0;right:240px;bottom:0;"></div>
		<div class="access-side">
			<p>Tentativas <b id="access_total">0</b></p>
			<p>Barradas pelo bloqueio <b id="access_denied">0</b></p>
			<div id="access_log"></div>
		</div>
	</div>
</div>

<!-- //@html-end -->
