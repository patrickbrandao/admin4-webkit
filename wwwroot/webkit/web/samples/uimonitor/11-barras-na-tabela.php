<?php
	// @title: Barra de uso dentro da tabela
	// @description: A coluna de uso combina a porcentagem com uma barra do jprogress_static(), e os contadores grandes usam int_sep_color(), que pinta cada grupo de três dígitos para facilitar a leitura.
	// @stage: 420
	// Tela de origem: admin4-system, jrpc/numa.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _counter = function(_field){
		return function(_nid, _row_id, _row){ return stdlib.int_sep_color(stdlib.toint(_row[_field])); };
	};

	wide('numa', {
		title: 'Memória por nó', icon: 'master-red',
		width: 1000, min_width: 800,
		height: 240, min_height: 180,
		html: stdlib.cut_html('numa_html'),
		onload: function(){
			ubuttons('numa_btns', {
				style: 'win7',
				menu: { refresh: { label: 'Atualizar', icon: 'refresh-blue', onclick: function(){ jtable_reload('numa_list'); } } }
			});
			jtable('numa_list', {
				style: 'win7', show_selector: false, selmode: 1, index: 'id',
				loadmethod: 'json', url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'numa' },
				interval: 3,
				cols: {
					id: { visible: false },
					node: { label: 'Nó', icon: 'zone', fix_image: 'zone', width: 70 },
					total: { label: 'Total (kB)', icon: 'memory-ddr', align: 'right', width: 110 },
					free: { label: 'Livre (kB)', icon: 'memory-ddr', align: 'right', width: 110 },
					usage: { label: 'Uso', icon: 'glass', width: 260 },
					cpus: { label: 'Núcleos', icon: 'processor', align: 'center', width: 90 },
					hit: { label: 'Acertos', icon: 'zone-medium', align: 'right' },
					miss: { label: 'Falhas', icon: 'zone-medium', align: 'right' }
				},
				celltemplate: {
					total: _counter('total'), free: _counter('free'), hit: _counter('hit'), miss: _counter('miss'),
					usage: function(_nid, _row_id, _row){
						return '<span style="float:left;width:44px;text-align:right;margin-right:8px;">'+_row.usage+'%</span>'
							+'<div style="float:left;">'+jprogress_static({ style: 'vgreen', width: 190, perc: _row.usage })+'</div>';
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

<div id="numa_html">
	<div id="numa_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>
	<div class="jtable_frame" style="top:26px;"><div id="numa_list"></div></div>
</div>

<!-- //@html-end -->
