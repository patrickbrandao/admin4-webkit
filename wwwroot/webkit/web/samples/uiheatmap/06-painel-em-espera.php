<?php
	// @title: Painel em espera que acorda
	// @description: Sem ocorrências, o monitor de parede mostra o relógio sobre o campo de pedra. Simule um alerta: jheatmap_refresh() troca o mesmo componente para o mapa ao vivo; ao encerrar, ele volta à espera.
	// @layout: full
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('wall', {style: 'stone', type: 'field', height: 560, emblem: true});

	// relogio
	var _clock = function(){
		if(!stdlib.getdom('wall_clock')){ window.clearInterval(_timer); return; }
		stdlib.set_html('wall_clock', new Date().toLocaleTimeString('pt-BR').substr(0, 5));
	};
	var _timer = window.setInterval(_clock, 1000);
	_clock();

	var _alert = false;
	stdlib.getdom('wall_button').onclick = function(){
		_alert = !_alert;
		stdlib.getdom('wall_info').style.display = (_alert ? 'none' : '');
		stdlib.set_html('wall_button', _alert ? 'Encerrar ocorrência' : 'Simular ocorrência');
		if(!_alert){
			jheatmap_refresh('wall', {style: 'stone', type: 'field', title: '', subtitle: '', legend: 'none', count: 1, kind: [0], value: [0], rate: [0], height: 560});
			return;
		}
		// quedas concentradas em uma regiao
		var _kind = [], _value = [], _rate = [];
		for(var _i=0; _i<576; _i++){
			var _x = _i % 36, _y = Math.floor(_i / 36);
			var _near = Math.exp(-((_x - 24) * (_x - 24) + (_y - 7) * (_y - 7) * 2) / 22);
			_kind.push(0);
			_rate.push(Math.round(_near * 22 + Math.random()));
			_value.push(_rate[_i]);
		}
		jheatmap_refresh('wall', {
			style: 'basalt', type: 'heat', align: 'center', columns: 36, height: 466,
			title: 'Quedas de conexão', subtitle: 'região Leste, últimos 5 minutos',
			kinds: {0: {label: 'Clientes', legend: false}},
			kind: _kind, value: _value, rate: _rate
		});
	};

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="position:relative;min-height:560px;background:#090B0D;">
	<div id="wall"></div>
	<div id="wall_info" style="position:absolute;left:0;right:0;top:350px;text-align:center;pointer-events:none;color:#E9ECEE;">
		<div id="wall_clock" style="font:500 64px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:-.045em;"></div>
		<div style="margin-top:10px;color:#A7B0B8;font-size:14px;">Nenhuma ocorrência</div>
	</div>
	<button id="wall_button" type="button" style="position:absolute;right:20px;bottom:20px;padding:8px 14px;border:1px solid #56616C;border-radius:6px;background:#12161A;color:#E9ECEE;font-size:12.5px;cursor:pointer;">Simular ocorrência</button>
</div>

<!-- //@html-end -->
