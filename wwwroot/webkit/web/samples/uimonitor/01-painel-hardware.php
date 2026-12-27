<?php
	// @title: Painel de uso do servidor
	// @description: Janela escura com um medidor vertical por núcleo, média, carga em três barras, swap e uma barra de memória empilhada com legenda. Um único uajax por segundo atualiza todas as medidas.
	// @stage: 560
	// Tela de origem: admin4-system, jrpc/global.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _colors = ['#00b392', '#a64dff', '#00ccff', '#ffd633', '#ff00ff', '#ff5c33', '#00ff99', '#ff8c1a'];
	var _ram_parts = { used: '#f30', cached: '#f90', buffer: '#aa0', shared: '#0aa' };
	var _kb = function(_value){ return stdlib.number_format(_value, 0, ',', '.')+' kB'; };

	wide('hw', {
		title: 'Uso geral do servidor', icon: 'dashboard',
		style: 'sblack',
		bstyle: 'background-color:#14181d;color:#ccc;',
		width: 780, height: 420,
		resizable: false, scroll: false,
		html: stdlib.cut_html('hw_html'),
		onload: function(){

			// um medidor por nucleo
			for(var _i=0; _i<8; _i++)
				jgauge('hw_cpu_'+_i, { type: 'vgauge', width: 80, height: 130, show_value: false, color: { border: _colors[_i], fill: _colors[_i] } });
			jgauge('hw_avg', { type: 'vgauge', width: 40, height: 130, color: { border: '#af0', fill: '#af0', label: '#af0' } });
			jgauge('hw_swap', { type: 'vgauge', width: 40, height: 130, color: { border: '#900', fill: '#f00', label: '#f66' } });

			// um unico motor para a tela inteira; anchor encerra junto com a janela
			uajax('hw_engine', {
				anchor: 'hw_ram', datatype: 'json',
				url: '/web/samples/uimonitor/json-uimonitor.php', data: { console: 'hardware' },
				interval: 1,
				onreply: function(_nid, _json){
					if('object'!=typeof(_json.cpu)) return;
					for(var _i=0; _i<8; _i++) jgauge_set('hw_cpu_'+_i, { total: 100, value: _json.cpu[_i] });
					jgauge_set('hw_avg', { total: 100, value: _json.average });
					jgauge_set('hw_swap', { total: _json.swap.total, value: _json.swap.used });

					// carga: tres barras montadas so com css
					for(var _l=0; _l<3; _l++) stdlib.getdom('hw_load_'+_l).style.height = _json.load[_l]+'%';

					// memoria: partes lado a lado, em porcentagem do total
					for(var _k in _ram_parts){
						stdlib.getdom('hw_ram_'+_k).style.width = ((_json.ram[_k] * 100) / _json.ram.total)+'%';
						stdlib.set_html('hw_txt_'+_k, _kb(_json.ram[_k]));
					}
					stdlib.set_html('hw_txt_free', _kb(_json.ram.free));
					stdlib.set_html('hw_txt_total', _kb(_json.ram.total));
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
	.hw-title { font-size: 10px; margin: 8px 0px 4px 0px; }
	.hw-box { border: 1px solid #555; padding: 8px; box-sizing: border-box; }
	.hw-col { float: left; margin-right: 14px; }
	.hw-load { position: relative; width: 40px; height: 130px; border: 1px solid #900; }
	.hw-load div { position: absolute; bottom: 0px; width: 12px; background-color: #f40; transition: height .5s; }
	.hw-ram { height: 44px; border: 1px solid #777; background-color: #113911; overflow: hidden; }
	.hw-ram div { float: left; height: 44px; transition: width .5s; box-shadow: inset -1px 0px 0px #14181d; }
	.hw-legend td { font-size: 10px; height: 15px; }
	.hw-legend i { display: block; width: 8px; height: 8px; }
</style>
<div id="hw_html">
	<div style="padding:0px 14px;">
		<div class="hw-title">Núcleos do processador</div>
		<div class="hw-box" style="height:150px;">
			<?php for($i=0; $i<8; $i++) echo '<span id="hw_cpu_',$i,'" style="float:left;width:80px;height:130px;margin:0px 5px;"></span>'; ?>
		</div>

		<div class="hw-col"><div class="hw-title">Média</div><div class="hw-box" style="height:168px;"><div id="hw_avg"></div></div></div>
		<div class="hw-col"><div class="hw-title">Carga</div><div class="hw-box" style="height:168px;">
			<div class="hw-load"><div id="hw_load_0" style="left:1px;"></div><div id="hw_load_1" style="left:14px;"></div><div id="hw_load_2" style="left:27px;"></div></div>
		</div></div>
		<div class="hw-col"><div class="hw-title">Swap</div><div class="hw-box" style="height:168px;"><div id="hw_swap"></div></div></div>

		<div style="overflow:hidden;">
			<div class="hw-title">Memória RAM</div>
			<div class="hw-box" style="height:168px;">
				<div class="hw-ram" id="hw_ram">
					<div id="hw_ram_used" style="background-color:#f30;"></div>
					<div id="hw_ram_cached" style="background-color:#f90;"></div>
					<div id="hw_ram_buffer" style="background-color:#aa0;"></div>
					<div id="hw_ram_shared" style="background-color:#0aa;"></div>
				</div>
				<table class="hw-legend" style="margin-top:6px;color:#ccc;">
					<tr><td width="16"><i style="background-color:#f30;"></i></td><td width="110">Usada</td><td align="right" width="110" id="hw_txt_used" style="color:#f63;"></td></tr>
					<tr><td><i style="background-color:#f90;"></i></td><td>Cache</td><td align="right" id="hw_txt_cached" style="color:#f90;"></td></tr>
					<tr><td><i style="background-color:#aa0;"></i></td><td>Buffer</td><td align="right" id="hw_txt_buffer" style="color:#cc2;"></td></tr>
					<tr><td><i style="background-color:#0aa;"></i></td><td>Compartilhada</td><td align="right" id="hw_txt_shared" style="color:#0cc;"></td></tr>
					<tr><td><i style="background-color:#113911;outline:1px solid #363;"></i></td><td>Livre</td><td align="right" id="hw_txt_free" style="color:#5fa;"></td></tr>
					<tr><td></td><td>Total</td><td align="right" id="hw_txt_total" style="color:#eee;"></td></tr>
				</table>
			</div>
		</div>
	</div>
</div>

<!-- //@html-end -->
