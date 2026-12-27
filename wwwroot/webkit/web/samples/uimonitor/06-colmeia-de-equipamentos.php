<?php
	// @title: Colmeia que acompanha a janela
	// @description: Cada hexágono é um equipamento e a cor é a situação dele. Ao redimensionar a janela, o evento onresized recalcula quantas células cabem por linha. Um clique abre os dados do equipamento.
	// @stage: 520
	// Tela de origem: admin4-beeping, jrpc/hive_icmp.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// celulas por linha para a largura util
	var _cols = function(_width){ return stdlib.max(5, stdlib.toint((_width - 50) / 24)); };

	wide('hive', {
		title: 'Equipamentos', icon: 'hive',
		width: 740, min_width: 260,
		height: 320, min_height: 160,
		html: stdlib.cut_html('hive_html'),
		onresized: function(_nid, _width){
			jgrid_set('hive_grid', { collimit: _cols(_width) });
		},
		onload: function(){
			jstab('hive_tab', {
				style: 'win7',
				tabs: {
					grid: {
						label: 'Colmeia', icon: 'hive',
						html: stdlib.cut_html('hive_tab_grid'),
						onload: function(){
							jgrid('hive_grid', {
								style: 'hexagon', style_size: 'mic',
								palette: 1, collimit: _cols(740),
								stdcell: { id: 0, status: 0, name: '', latency: 0 },
								loadmethod: 'json', url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'hosts', limit: 240 },
								interval: 3,
								oncellclick: function(_nid, _cell_id, _cell){
									udialog({
										clear: true, type: 'info', title: _cell.name,
										text: _cell.latency ? 'Resposta em '+_cell.latency+' ms' : 'Sem resposta'
									});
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

<div id="hive_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="hive_tab"></div></div>
</div>
<div id="hive_tab_grid">
	<div class="jtable_frame" style="top:0px;padding:10px;"><div id="hive_grid" style="width:100%;"></div></div>
</div>

<!-- //@html-end -->
