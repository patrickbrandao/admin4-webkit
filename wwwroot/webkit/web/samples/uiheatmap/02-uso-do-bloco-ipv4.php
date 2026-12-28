<?php
	// @title: Uso de um bloco IPv4
	// @description: Os 256 endereços de um /24 em linhas de 32. O brilho é o tráfego, o contorno é endereço livre e a ficha ao lado acompanha o mouse. Clique para fixar um endereço.
	// @stage: 520
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _names = {0: 'Cliente', 1: 'Reservado', 2: 'Roteador', 3: 'Rede e difusão'};
	var _fixed = false;

	var _show = function(_index, _cell){
		stdlib.set_html('block_ip', '198.51.100.' + _index);
		stdlib.set_html('block_kind', _cell.kind === false ? 'Livre' : _names[_cell.kind]);
		stdlib.set_html('block_rate', _cell.rate ? _cell.rate + ' Mbps' : '-');
		stdlib.set_html('block_line', '198.51.100.' + (_index - _index % 32) + '/27');
	};

	wide('block', {
		title: 'Bloco 198.51.100.0/24', icon: 'network',
		width: 860, height: 400, min_width: 640, min_height: 320,
		html: stdlib.cut_html('block_html'),
		onload: function(){
			jheatmap('block_map', {
				style: 'glass', height: '100%', columns: 32,
				title: 'Endereços',
				kinds: {
					0: {label: 'Cliente'},
					1: {label: 'Reservado'},
					2: {label: 'Roteador', color: '#A3B84B', mark: true},
					3: {label: 'Rede e difusão'}
				},
				legend_format: function(_kind, _share){ return _share; },
				loadmethod: 'json',
				url: '/web/samples/uiheatmap/json-uiheatmap.php', data: {console: 'block'},
				interval: 2,
				onreply: function(){
					var _index = (_fixed === false ? 1 : _fixed);
					if(!stdlib.getdom('block_map').matches(':hover')) _show(_index, jheatmap_cell('block_map', _index));
				},
				ontip: function(_nid, _index){ return '198.51.100.' + _index; },
				onmouseover: function(_nid, _index, _cell){ _show(_index, _cell); },
				oncellclick: function(_nid, _index){
					_fixed = _index;
					stdlib.set_html('block_note', 'Fixado: 198.51.100.' + _index);
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="block_html">
	<style>
		.block-side { position: absolute; top: 0; right: 0; bottom: 0; width: 200px; box-sizing: border-box; padding: 18px; border-left: 1px solid #262E36; color: #E9ECEE; }
		.block-side dt { margin-top: 16px; color: #7E8993; font-size: 12px; }
		.block-side dd { margin: 3px 0 0 0; font: 500 15px/1.3 ui-monospace, Menlo, Consolas, monospace; }
		.block-side dl { margin: 0; }
	</style>
	<div style="position:absolute;top:0;left:0;right:0;bottom:0;background:#0E1114;">
		<div id="block_map" style="position:absolute;top:0;left:0;right:200px;bottom:0;"></div>
		<div class="block-side">
			<dl>
				<dt style="margin-top:0;">Endereço</dt><dd id="block_ip">-</dd>
				<dt>Uso</dt><dd id="block_kind">-</dd>
				<dt>Tráfego</dt><dd id="block_rate">-</dd>
				<dt>Sub-rede</dt><dd id="block_line">-</dd>
			</dl>
			<div id="block_note" style="margin-top:24px;color:#7E8993;font-size:12px;">Clique para fixar</div>
		</div>
	</div>
</div>

<!-- //@html-end -->
