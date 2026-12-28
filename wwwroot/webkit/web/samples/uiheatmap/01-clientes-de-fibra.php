<?php
	// @title: Clientes de fibra por porta
	// @description: Cada célula é um cliente da porta e o calor é o tráfego do momento. Contorno vazio é posição livre, lilás é sinal fraco e vermelho está fora do ar. Troque de porta na lista e clique em um cliente para ver a ficha.
	// @stage: 540
	// Tela de origem: nenhuma, criada para mostrar o jheatmap
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	wide('onus', {
		title: 'Concentrador óptico: olt-1.example.com', icon: 'network',
		width: 820, height: 440, min_width: 520, min_height: 320,
		html: stdlib.cut_html('onus_html'),
		onload: function(){
			jheatmap('onus_map', {
				type: 'heat', height: '100%',
				title: 'Porta 1', subtitle: 'tráfego por cliente',
					kinds: {
					0: {label: 'No ar'},
					2: {label: 'Sinal fraco', color: '#9A86E0', solid: true},
					3: {label: 'Fora do ar', color: '#D93A5B', solid: true}
				},
				legend_format: function(_kind, _share){ return _share; },
				loadmethod: 'json',
				url: '/web/samples/uiheatmap/json-uiheatmap.php', data: {console: 'onus', port: 1},
				interval: 2,
				oncellclick: function(_nid, _index, _cell){
					if(!_cell.name) return;
					udialog({
						clear: true, type: 'info', title: _cell.name,
						text: 'Posição ' + _cell.position + '<br>Sinal: ' + _cell.signal + '<br>Tráfego: ' + stdlib.number_format(_cell.rate, 1, ',', '.') + ' Mbps'
					});
				}
			});

			// trocar de porta: mesmos ajustes, outra consulta
			stdlib.getdom('onus_port').onchange = function(){
				jheatmap_refresh('onus_map', {title: 'Porta ' + this.value, data: {console: 'onus', port: this.value}});
			};
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="onus_html">
	<div style="position:absolute;top:0;left:0;right:0;bottom:0;background:#090B0D;">
		<div id="onus_map" style="position:absolute;top:0;left:0;right:0;bottom:0;"></div>
		<select id="onus_port" aria-label="Porta" style="position:absolute;top:10px;right:16px;padding:3px 6px;border:1px solid #1E252B;border-radius:6px;background:#12161A;color:#E9ECEE;font-size:12px;">
			<option value="1">Porta 1</option><option value="2">Porta 2</option><option value="3">Porta 3</option><option value="4">Porta 4</option>
			<option value="5">Porta 5</option><option value="6">Porta 6</option><option value="7">Porta 7</option><option value="8">Porta 8</option>
		</select>
	</div>
</div>

<!-- //@html-end -->
