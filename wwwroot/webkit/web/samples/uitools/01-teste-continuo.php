<?php
	// @title: Teste contínuo com gráfico
	// @description: O botão alterna entre Iniciar e Parar com uform_reload_field(), e o gráfico de respostas começa parado e só passa a consultar o servidor quando o teste inicia. Mudar as opções durante o teste vale na hora. As respostas são simuladas.
	// @stage: 640
	// Tela de origem: admin4-tools-pings, jrpc/ping.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// iniciar, parar ou aplicar as opcoes ao teste em andamento
	var _control = function(_play){
		var _values = uform_get('ping_form');
		if(_play){
			// destino novo comeca com o grafico vazio
			if(wide_store('ping', 'target')!==_values.target) jchar_clear_queue('ping_chart');
			wide_store('ping', 'target', _values.target);
			jchart_update('ping_chart', {
				loadmethod: 'json',
				url: '/web/samples/uitools/json-uitools.php',
				data: { console: 'ping' },
				edata: { target: _values.target, pktsize: _values.pktsize },
				interval: stdlib.toint(_values.fast) ? 0.3 : 1
			});
			cm_engine_play('ping_chart', 'jchart');
		}else{
			cm_engine_stop('ping_chart', 'jchart');
		}
		wide_store('ping', 'running', _play ? 1 : 0);
		uform_reload_field('ping_form', '_play', { label: _play ? 'Parar' : 'Iniciar', icon: _play ? 'stop-red' : 'play-blue' });
	};
	var _option = function(){ if(wide_store('ping', 'running')) _control(true); };

	wide('ping', {
		title: 'Teste de resposta', icon: 'target',
		width: 740, height: 480,
		resizable: false, scroll: false,
		html: stdlib.cut_html('ping_html'),
		onload: function(){
			jstab('ping_tab', {
				style: 'win7',
				tabs: {
					main: {
						label: 'Teste de resposta', icon: 'target', scroll: false,
						html: stdlib.cut_html('ping_tab_main'),
						onload: function(){
							uform('ping_form', {
								style: 'win7', entersubmit: true,
								values: { target: '192.0.2.1', pktsize: 64, fast: 0 },
								fields: {
									target: { type: 'host', icon: 'network-ip', width: 340, validation: { type: 'host', optional: false } },
									pktsize: { type: 'number', icon: 'box-share', width: 90, validation: { optional: false, min: 48, max: 16000 }, onchange: _option },
									fast: { type: 'checkbox', label: 'Modo rápido', icon: 'timeline', onchange: _option },
									_play: { domid: 'ping_play', type: 'submit', label: 'Iniciar', icon: 'play-blue', style: 'win7' }
								},
								onsubmit: function(){
									_control(!wide_store('ping', 'running'));
									return false;
								}
							});
							jchart('ping_chart', {
								loadmethod: 'static',
								width: 700, height: 330, columns: 30,
								color: '#444', type: 'ping'
							});
						}
					}
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="ping_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="ping_tab"></div></div>
</div>
<div id="ping_tab_main">
	<table cellpadding="4" style="margin:6px 0px 6px 70px;">
		<tr><td align="right">Destino:</td><td colspan="2"><div id="ping_form_target"></div></td><td><div id="ping_play"></div></td></tr>
		<tr><td align="right">Tamanho do pacote:</td><td><div id="ping_form_pktsize"></div></td><td><div id="ping_form_fast"></div></td><td></td></tr>
	</table>
	<div id="ping_chart" style="margin-left:10px;"></div>
</div>

<!-- //@html-end -->
