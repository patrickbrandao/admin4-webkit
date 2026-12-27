<?php
	// @title: Sensores dentro da tabela
	// @description: Uma linha por servidor e todos os sensores dele em uma única célula, desenhados pelo celltemplate. O seletor do topo alterna entre a visão em bolinhas e a visão com nome e valor.
	// @stage: 560
	// Tela de origem: admin4-beeping, jrpc/hosts_sensors.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _classes = { 0: 'ok', 1: 'warn', 2: 'fail' };

	wide('cells', {
		title: 'Sensores por servidor', icon: 'eye',
		width: 860, min_width: 500,
		height: 440, min_height: 240,
		html: stdlib.cut_html('cells_html'),
		onload: function(){
			wide_store('cells', 'mode', 0);
			uform('cells_form', {
				style: 'win7',
				values: { mode: 0 },
				fields: {
					mode: {
						type: 'radio', layout: 'horizontal',
						menu: {
							a: { label: 'Bolinhas', icon: 'traffic-light', value: 0, width: 110 },
							b: { label: 'Nome e valor', icon: 'page-green', value: 1, width: 130 }
						}
					}
				},
				onchange: function(_nid, _values){
					wide_store('cells', 'mode', stdlib.toint(_values.mode));
					jtable_reload('cells_list');
				}
			});
			jtable('cells_list', {
				style: 'win7', show_selector: false, selmode: 0, index: 'id',
				loadmethod: 'json', url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'sensors' },
				interval: 5,
				cols: {
					id: { visible: false },
					name: { label: 'Servidor', icon: 'server', fix_image: 'server', width: 160 },
					sensors: { label: 'Sensores', icon: 'eye', ordenable: false }
				},
				celltemplate: {
					sensors: function(_nid, _row_id, _row){
						var _html = '';
						var _mode = stdlib.toint(wide_store('cells', 'mode'));
						for(var _k in _row.sensors){
							var _s = _row.sensors[_k];
							var _title = _s.name+': '+_s.value;
							if(_mode) _html += '<span class="cell-tag cell-'+_classes[_s.status]+'">'+_title+'</span>';
							else _html += '<span class="cell-ball cell-'+_classes[_s.status]+'" title="'+_title+'"></span>';
						}
						return _html;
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

<style>
	.cell-ball { float: left; width: 12px; height: 12px; margin: 2px; border-radius: 50%; box-shadow: inset 0px -2px 3px rgba(0,0,0,.25); }
	.cell-tag { float: left; margin: 1px 4px 1px 0px; padding: 0px 6px; border-radius: 3px; font-size: 10px; line-height: 15px; color: #fff; }
	.cell-ok { background-color: #2e9e4f; }
	.cell-warn { background-color: #c77700; }
	.cell-fail { background-color: #d1242f; }
</style>
<div id="cells_html">
	<div style="position:absolute;top:2px;left:8px;"><div id="cells_form_mode"></div></div>
	<div class="jtable_frame" style="top:32px;"><div id="cells_list"></div></div>
</div>

<!-- //@html-end -->
