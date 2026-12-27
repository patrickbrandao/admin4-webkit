<?php
	// @title: Colmeia com filtros e contador
	// @description: Três seletores em linha filtram a colmeia no instante da troca, sem botão de enviar: o onchange do uform repassa os valores ao jgrid_refresh(). O contador grande vem do evento onprefill.
	// @stage: 560
	// Tela de origem: admin4-xrouter, jrpc/report_nshive.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _all = { label: 'Todos', icon: 'bamboos', value: 'all' };

	wide('report', {
		title: 'Servidores por técnico', icon: 'hive',
		width: 820, min_width: 700,
		height: 420, min_height: 260,
		html: stdlib.cut_html('report_html'),
		onload: function(){
			jstab('report_tab', {
				style: 'win7',
				tabs: {
					grid: {
						label: 'Servidores', icon: 'hive',
						html: stdlib.cut_html('report_tab_grid'),
						onload: function(){
							uform('report_form', {
								style: 'win7',
								values: { tech: 'all', kind: 'all', state: 'all' },
								fields: {
									tech: {
										type: 'select', autoselect: true, width: 130,
										menu: { all: _all, ana: { label: 'Ana', icon: 'user-white', value: 'ana' }, bruno: { label: 'Bruno', icon: 'user-white', value: 'bruno' }, carla: { label: 'Carla', icon: 'user-white', value: 'carla' } }
									},
									kind: {
										type: 'select', autoselect: true, width: 130,
										menu: { all: _all, fibra: { label: 'Fibra', icon: 'bamboo', value: 'fibra' }, radio: { label: 'Rádio', icon: 'zone', value: 'radio' }, vpn: { label: 'VPN', icon: 'key', value: 'vpn' } }
									},
									state: {
										type: 'select', autoselect: true, width: 150,
										menu: { all: _all, on: { label: 'Em operação', icon: 'ball-green', value: 'on' }, off: { label: 'Fora do ar', icon: 'ball-red', value: 'off' } }
									}
								},
								onchange: function(_nid, _values){
									jgrid_refresh('report_grid', { data: { console: 'hosts', limit: 400, tech: _values.tech, kind: _values.kind, state: _values.state } });
								}
							});
							jgrid('report_grid', {
								style: 'hexagon', style_size: 'mic',
								palette: 1, collimit: 31,
								stdcell: { id: 0, status: 0, name: '', tech: '' },
								loadmethod: 'json', url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'hosts', limit: 400 },
								interval: 3,
								onprefill: function(_nid, _total){ stdlib.set_html('report_count', 'Servidores: '+_total); }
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

<div id="report_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="report_tab"></div></div>
</div>
<div id="report_tab_grid">
	<table cellpadding="2" style="position:absolute;top:0px;left:4px;">
		<tr>
			<td>Técnico:</td><td><div id="report_form_tech"></div></td>
			<td style="padding-left:14px;">Acesso:</td><td><div id="report_form_kind"></div></td>
			<td style="padding-left:14px;">Situação:</td><td><div id="report_form_state"></div></td>
		</tr>
	</table>
	<div class="jtable_frame" id="report_count" style="top:32px;height:42px;bottom:auto;padding:0px 10px;font-size:28px;line-height:42px;"></div>
	<div class="jtable_frame" style="top:82px;padding:10px;"><div id="report_grid" style="width:100%;"></div></div>
</div>

<!-- //@html-end -->
