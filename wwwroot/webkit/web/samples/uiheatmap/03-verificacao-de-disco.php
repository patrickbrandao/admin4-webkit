<?php
	// @title: Verificação de disco
	// @description: A varredura mostra que a leitura está em andamento e as células mudam de cor conforme os setores são conferidos. Pause e continue pelo botão do rodapé.
	// @stage: 540
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _count = 480, _done = 0, _slow = 0, _bad = 0, _timer = 0;
	var _kind = [];
	for(var _i=0; _i<_count; _i++) _kind.push(false);

	var _state = function(_running){
		jheatmap_set('disk_map', {
			sweep: {active: _running},
			note: _done + ' de ' + _count + ' faixas conferidas',
			note_right: _running ? '<i>Lendo</i>' : (_done >= _count ? 'Concluída' : 'Em pausa')
		});
		stdlib.set_html('disk_button', _running ? 'Pausar' : (_done >= _count ? 'Verificar de novo' : 'Continuar'));
	};

	// cada passo confere quatro faixas; algumas respondem devagar e duas falham
	var _step = function(){
		if(!jheatmap_obj('disk_map')){ window.clearInterval(_timer); return; }
		for(var _n=0; _n<4 && _done<_count; _n++, _done++){
			_kind[_done] = (_done == 171 || _done == 172 ? 3 : (_done % 37 == 5 ? 4 : 0));
			if(_kind[_done] == 3) _bad++;
			if(_kind[_done] == 4) _slow++;
		}
		jheatmap_set('disk_map', {kind: _kind});
		stdlib.set_html('disk_percent', Math.floor(_done * 100 / _count) + '%');
		stdlib.set_html('disk_bad', _bad);
		stdlib.set_html('disk_slow', _slow);
		if(_done >= _count) _toggle(); else _state(true);
	};
	var _toggle = function(){
		if(_timer){ window.clearInterval(_timer); _timer = 0; _state(false); return; }
		if(_done >= _count){ _done = _slow = _bad = 0; for(var _i=0; _i<_count; _i++) _kind[_i] = false; }
		_timer = window.setInterval(_step, 250);
		_state(true);
	};

	wide('disk', {
		title: 'Verificação de superfície: disco 2', icon: 'drive',
		width: 760, height: 460, min_width: 520, min_height: 360,
		html: stdlib.cut_html('disk_html'),
		onload: function(){
			jheatmap('disk_map', {
				type: 'sweep', height: '100%', frame: false,
				kind: _kind,
				kinds: {
					0: {label: 'Boa'},
					4: {label: 'Lenta', color: '#E9C341', slow: true},
					3: {label: 'Com defeito', color: '#D93A5B', solid: true}
				},
				opacity: [0.45, 0.45],
				legend: 'none',
				sweep: {active: false, speed: 120, band: 1}
			});
			stdlib.getdom('disk_button').onclick = _toggle;
			_toggle();
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="disk_html">
	<style>
		.disk-head { display: flex; gap: 40px; padding: 18px 18px 0 18px; }
		.disk-head div { color: #A7B0B8; font-size: 12.5px; }
		.disk-head b { display: block; margin-top: 4px; color: #E9ECEE; font: 500 26px/1 ui-monospace, Menlo, Consolas, monospace; }
		#disk_button { padding: 7px 14px; border: 1px solid #262E36; border-radius: 6px; background: #12161A; color: #E9ECEE; font-size: 12.5px; cursor: pointer; }
		#disk_button:hover { border-color: #56616C; }
	</style>
	<div style="position:absolute;top:0;left:0;right:0;bottom:0;background:#090B0D;">
		<div class="disk-head">
			<div>Conferido<b id="disk_percent">0%</b></div>
			<div>Faixas lentas<b id="disk_slow">0</b></div>
			<div>Com defeito<b id="disk_bad">0</b></div>
		</div>
		<div id="disk_map" style="position:absolute;top:84px;left:18px;right:18px;bottom:62px;"></div>
		<div style="position:absolute;left:18px;right:18px;bottom:14px;text-align:right;"><button id="disk_button" type="button">Iniciar</button></div>
	</div>
</div>

<!-- //@html-end -->
