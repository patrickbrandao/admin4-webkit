<?php
	// @title: Histórico por período
	// @description: Gráfico gerado no servidor, recebido como conteúdo pronto por uajax (datatype text). O período vem de duas datas com botão Enviar ou dos atalhos de um clique, e cada escolha recarrega o mesmo motor com uajax_reload().
	// @stage: 560
	// Telas de origem: admin4-system, jrpc/conntrack.php, cpu.php e loadavg.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _pad = function(_number){ return (_number<10 ? '0' : '')+_number; };
	var _date = function(_days){
		var _d = new Date(Date.now() - _days * 86400000);
		return _pad(_d.getDate())+'/'+_pad(_d.getMonth() + 1)+'/'+_d.getFullYear();
	};
	// trocar o periodo do motor que ja esta rodando
	var _reload = function(_edata){ uajax_reload('history_engine', { edata: _edata }); };

	wide('history', {
		title: 'Uso do processador', icon: 'processor',
		width: 780, height: 400,
		resizable: false, scroll: false,
		html: stdlib.cut_html('history_html'),
		onload: function(){
			jstab('history_tab', {
				style: 'win7',
				tabs: {
					graph: {
						label: 'Gráficos', icon: 'chart-curve', scroll: false,
						html: stdlib.cut_html('history_tab_graph'),
						onload: function(){
							uform('history_form', {
								style: 'win7',
								fields: {
									start: { type: 'date', value: _date(4), width: 120 },
									end: { type: 'date', value: _date(0), width: 120 },
									_s: { domid: 'history_submit', type: 'submit', label: 'Enviar', icon: 'tick', style: 'win7' }
								},
								onsubmit: function(_nid, _values){
									_reload({ start: _values.start, end: _values.end });
									return false;
								}
							});

							var _menu = {};
							var _periods = { '2y': '2 anos', '1y': '1 ano', '6m': '6 meses', '3m': '3 meses', '1m': '1 mês', '2d': '2 dias', '1d': '1 dia', '8h': '8 horas' };
							for(var _k in _periods) _menu[_k] = { label: _periods[_k], icon: 'clock-back' };
							ubuttons('history_fast', {
								style: 'win7', menu: _menu,
								onclick: function(_nid, _btn_id){ _reload({ period: _periods[_btn_id] }); }
							});

							uajax('history_engine', {
								anchor: 'history_view', datatype: 'text',
								url: '/web/samples/uimonitor/json-uimonitor.php',
								data: { console: 'graph', width: 730, height: 210 },
								edata: { period: '1 dia' },
								interval: 60,
								onreply: function(_nid, _content){ stdlib.set_html('history_view', _content); }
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

<div id="history_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="history_tab"></div></div>
</div>
<div id="history_tab_graph">
	<fieldset style="margin:2px 10px;">
		<legend><span class="uform_legend_icon sm-chart-curve"></span><span class="uform_legend_text">Opções do gráfico</span></legend>
		<table cellpadding="3" style="margin:4px auto;">
			<tr>
				<td align="right">Início:</td><td><div id="history_form_start"></div></td>
				<td align="right" width="80">Término:</td><td><div id="history_form_end"></div></td>
				<td><div id="history_submit"></div></td>
			</tr>
		</table>
		<div id="history_fast" style="height:26px;"></div>
	</fieldset>
	<div id="history_view" style="margin:8px 12px;height:210px;"></div>
</div>

<!-- //@html-end -->
