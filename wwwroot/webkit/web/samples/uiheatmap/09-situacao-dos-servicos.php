<?php
	// @title: Situação dos serviços
	// @description: Página pública de situação: a malha discreta fica no fundo e cada serviço traz uma faixa de 90 células, uma por dia, com os dias de falha em destaque.
	// @layout: full
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('status_back', {style: 'honeycomb', height: '100%'});

	// dias com problema: {dia: categoria}, 1 = instabilidade, 2 = fora do ar
	var _services = {
		status_net:   {title: 'Internet', days: {12: 1, 41: 2, 42: 1}},
		status_mail:  {title: 'Correio', days: {63: 1}},
		status_phone: {title: 'Telefonia', days: {}},
		status_panel: {title: 'Área do cliente', days: {7: 2, 55: 1, 88: 1}}
	};
	var _states = ['sem falhas', 'instabilidade', 'fora do ar'];

	for(var _id in _services){
		var _cells = [], _good = 0;
		for(var _day=0; _day<90; _day++){
			var _state = _services[_id].days[_day] || 0;
			if(!_state) _good++;
			_cells.push({kind: _state, value: 1, label: (89 - _day ? 'há ' + (89 - _day) + ' dias' : 'hoje') + ': ' + _states[_state]});
		}
		jheatmap(_id, {
			style: 'glass', type: 'map', height: 'auto', columns: 45, frame: false, align: 'left',
			opacity: [0.75, 0.75],
			title: _services[_id].title,
			subtitle: stdlib.number_format(_good * 100 / 90, 1, ',', '.') + '% dos dias sem falhas',
			legend: 'none',
			kinds: {0: {color: '#A3B84B'}, 1: {color: '#E9C341'}, 2: {color: '#D93A5B', mark: false}},
			cells: _cells
		});
	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="position:relative;min-height:100vh;overflow:hidden;background:#0E1114;color:#E9ECEE;">
	<div id="status_back" style="position:absolute;top:0;left:0;right:0;bottom:0;"></div>
	<div style="position:relative;box-sizing:border-box;max-width:760px;padding:56px 40px;">
		<div style="font-size:28px;font-weight:700;letter-spacing:-.03em;">Todos os serviços no ar</div>
		<div style="margin:8px 0 36px 0;color:#A7B0B8;font-size:14px;">Últimos 90 dias, do mais antigo ao mais recente</div>
		<div style="display:grid;gap:28px;">
			<div id="status_net"></div><div id="status_mail"></div><div id="status_phone"></div><div id="status_panel"></div>
		</div>
	</div>
</div>

<!-- //@html-end -->
