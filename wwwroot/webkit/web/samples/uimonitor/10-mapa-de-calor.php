<?php
	// @title: Mapa de calor
	// @description: Cruza cada interface de rede com os núcleos do processador; a cor vai do verde ao vermelho conforme o nível de 0 a 9. A tabela é montada uma vez e depois só as classes das células mudam.
	// @stage: 560
	// Tela de origem: admin4-system, jrpc/ethmap.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// montar a tabela na primeira resposta
	var _build = function(_levels){
		var _html = '<table class="heat"><tr><th></th>';
		for(var _irq in _levels){
			for(var _cpu in _levels[_irq]) _html += '<th>'+_cpu+'</th>';
			break;
		}
		_html += '</tr>';
		for(var _irq in _levels){
			_html += '<tr><th>'+_irq+'</th>';
			for(var _cpu in _levels[_irq]) _html += '<td id="heat_'+_irq+'_'+_cpu+'" title="Interrupção '+_irq+', núcleo '+_cpu+'"></td>';
			_html += '</tr>';
		}
		stdlib.set_html('heat_table', _html+'</table>');
	};

	wide('heat', {
		title: 'Uso do processador por interface de rede', icon: 'pci',
		width: 780, height: 440,
		resizable: false, scroll: false,
		html: stdlib.cut_html('heat_html'),
		onload: function(){
			jstab('heat_tab', {
				style: 'win7',
				tabs: {
					map: {
						label: 'Interrupções por núcleo', icon: 'table-heatmap', scroll: false,
						html: stdlib.cut_html('heat_tab_map'),
						onload: function(){
							var _ready = false;
							uajax('heat_engine', {
								anchor: 'heat_table', datatype: 'json',
								url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'heatmap' },
								interval: 2,
								onreply: function(_nid, _levels){
									if(!_ready){ _build(_levels); _ready = true; }
									for(var _irq in _levels)
										for(var _cpu in _levels[_irq]) stdlib.css('heat_'+_irq+'_'+_cpu, 'c'+_levels[_irq][_cpu]);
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

<style>
	.heat { width: 100%; border-spacing: 2px; border-collapse: separate; table-layout: fixed; }
	.heat th { font-size: 9px; font-weight: normal; }
	.heat td, .heat-scale span { height: 22px; transition: background-color .6s; }
	.heat td:hover { box-shadow: 0px 0px 0px 2px #333; }
	.heat-scale span { float: left; width: 26px; height: 12px; }
	.c0 { background-color: #cfe; } .c1 { background-color: #afa; } .c2 { background-color: #ffee9a; } .c3 { background-color: #ffda5f; } .c4 { background-color: #ffc73e; }
	.c5 { background-color: #ff6130; } .c6 { background-color: #f12700; } .c7 { background-color: #bb1920; } .c8 { background-color: #a00; } .c9 { background-color: #7a0d20; }
</style>
<div id="heat_html">
	<div style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"><div id="heat_tab"></div></div>
</div>
<div id="heat_tab_map">
	<div id="heat_table" style="margin:6px 14px;height:330px;"></div>
	<div class="heat-scale" style="margin-left:14px;font-size:10px;line-height:12px;">
		<div style="float:left;margin-right:6px;">Menor uso</div>
		<?php for($i=0; $i<10; $i++) echo '<span class="c',$i,'"></span>'; ?>
		<div style="float:left;margin-left:6px;">Maior uso</div>
	</div>
</div>

<!-- //@html-end -->
