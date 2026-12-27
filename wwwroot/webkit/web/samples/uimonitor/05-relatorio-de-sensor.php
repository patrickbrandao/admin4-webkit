<?php
	// @title: Relatório de um sensor
	// @description: Última leitura em destaque, com cor conforme o nível, e gráfico em um iframe trocado pelos botões de período centralizados. As opções do gráfico ficam guardadas no próprio ubuttons e são lidas com ubuttons_var().
	// @stage: 560
	// Tela de origem: admin4-beeping, jrpc/sensor_open.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _levels = {
		0: { label: 'Normal', icon: 'ball-green', color: '#080' },
		1: { label: 'Atenção', icon: 'ball-yellow', color: '#b70' },
		2: { label: 'Crítico', icon: 'ball-red', color: '#c00' }
	};

	wide('sensor', {
		title: 'Sensor Resposta :: servidor-01', icon: 'eye',
		width: 760, height: 430,
		resizable: false, scroll: false,
		html: stdlib.cut_html('sensor_html'),
		onload: function(){
			jstab('sensor_tab', {
				style: 'win7',
				tabs: {
					report: {
						label: 'Última leitura', icon: 'table-sheet', scroll: false,
						html: stdlib.cut_html('sensor_tab_report'),
						onload: function(){

							// _base e' uma propriedade criada para esta tela
							ubuttons('sensor_btns', {
								style: 'win7', align: 'center',
								_base: '/web/samples/uimonitor/graph-sensor.php?width=726&height=250&period=',
								menu: {
									'1 hora': { label: '1 hora', icon: 'time-back' },
									'4 horas': { label: '4 horas', icon: 'time-back' },
									'Hoje': { label: 'Hoje', icon: 'calendar' },
									'Ontem': { label: 'Ontem', icon: 'calendar' },
									'2 dias': { label: '2 dias', icon: 'calendar' },
									'Semana': { label: 'Semana', icon: 'calendar-select-week' }
								},
								onclick: function(_nid, _btn_id){
									stdlib.getdom('sensor_frame').src = ubuttons_var(_nid, '_base')+encodeURIComponent(_btn_id);
								}
							});
							stdlib.getdom('sensor_frame').src = ubuttons_var('sensor_btns', '_base')+'Hoje';

							uajax('sensor_engine', {
								anchor: 'sensor_value', datatype: 'json',
								url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'sensor' },
								interval: 2,
								onreply: function(_nid, _json){
									var _level = _levels[_json.level];
									if(!_level) return;
									stdlib.set_html('sensor_status', '<span class="sm-label-with-icon '+stdlib.icon_class(_level.icon, 'sm')+'" style="color:'+_level.color+';">'+_level.label+'</span>');
									stdlib.set_html('sensor_quality', _json.quality+'%');
									stdlib.set_html('sensor_value', _json.value+' ms');
									stdlib.getdom('sensor_value').style.color = _level.color;
									stdlib.set_html('sensor_time', _json.time);
								}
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

<div id="sensor_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="sensor_tab"></div></div>
</div>
<div id="sensor_tab_report">
	<table width="100%" cellpadding="3" style="margin-top:4px;">
		<tr>
			<td width="16%" align="right">Situação:</td><td width="26%" id="sensor_status"></td>
			<td rowspan="3" align="center" id="sensor_value" style="font-size:36px;"></td>
		</tr>
		<tr><td align="right">Qualidade:</td><td id="sensor_quality"></td></tr>
		<tr><td align="right">Leitura:</td><td id="sensor_time"></td></tr>
	</table>
	<iframe id="sensor_frame" style="display:block;width:726px;height:252px;margin:8px auto;border:1px solid #eee;"></iframe>
	<div id="sensor_btns" style="height:26px;"></div>
</div>

<!-- //@html-end -->
