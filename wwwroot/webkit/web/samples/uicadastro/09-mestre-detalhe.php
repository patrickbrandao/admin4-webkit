<?php
	// @title: Mestre e detalhe na mesma janela
	// @description: Lista de interfaces à esquerda e ficha do item selecionado à direita, em dois quadros fieldset, com os botões no rodapé da janela. A tabela começa com a primeira linha selecionada e não permite ficar sem seleção.
	// @stage: 520
	// Tela de origem: admin4-network, jrpc/nics.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// preencher a ficha com o registro selecionado
	var _show = function(_row){
		['dev', 'mac', 'model', 'speed', 'ip', 'comment'].forEach(function(_field){
			stdlib.set_html('nics_info_'+_field, _row[_field]);
		});
		stdlib.set_html('nics_info_rx', stdlib.int_sep(_row.rx)+' bytes');
		stdlib.set_html('nics_info_tx', stdlib.int_sep(_row.tx)+' bytes');
	};

	wide('nics', {
		title: 'Interfaces de rede', icon: 'network-ethernet',
		width: 800, height: 360,
		html: stdlib.cut_html('nics_html'),
		onload: function(){

			fieldset('nics_info', { label: 'Informações', icon: 'info', html: stdlib.cut_html('nics_info'), style: { margin: 10 } });
			fieldset('nics_traffic', { label: 'Tráfego', icon: 'monitor-system', html: stdlib.cut_html('nics_traffic'), style: { margin: 10 } });

			ubuttons('nics_btns', {
				style: 'win7',
				menu: {
					add: { label: 'Adicionar', icon: 'add' },
					del: { label: 'Remover', icon: 'remove', status: 'disabled' }
				}
			});

			jtable('nics_list', {
				style: 'win7', show_selector: false,
				loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
				data: { console: 'nics' },
				interval: 3, selmode: 1, index: 'id',
				autoselect: true, unselect: false,
				cols: {
					id: { visible: false },	// o indice precisa ser uma coluna
					dev: { label: 'Interface', icon: 'network-ethernet', width: 180 }
				},
				celltemplate: {
					dev: function(_nid, _row_id, _row){
						var _icon = { 0: 'network-ethernet-off', 1: 'network-ethernet', 2: 'network-wire' }[_row.hwstatus];
						return '<span class="sm-label-with-icon '+stdlib.icon_class(_icon, 'sm')+'">'+_row.dev+'</span>';
					}
				},
				onselect: function(_nid, _value, _count, _row){
					ubuttons_setstatus('nics_btns', 'del', (_count && _value) ? true : false);
					if(_row && _row.dev) _show(_row);
				},
				// contadores novos do item que ja estava selecionado
				onfill: function(_nid){
					var _sel = jtable_getselect(_nid);
					if(_sel.count && jtable_list[_nid].list[_sel.value]) _show(jtable_list[_nid].list[_sel.value]);
				}
			});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="nics_html">
	<div class="jtable_frame" style="top:4px;left:0px;width:200px;bottom:30px;"><div id="nics_list"></div></div>
	<div class="jtable_frame" style="top:4px;left:210px;right:0px;bottom:30px;">
		<div id="nics_info">
			<table width="100%" cellpadding="3">
				<tr><td width="110" align="right">Interface:</td><td><b id="nics_info_dev"></b></td></tr>
				<tr><td align="right">Endereço MAC:</td><td id="nics_info_mac"></td></tr>
				<tr><td align="right">Modelo:</td><td id="nics_info_model"></td></tr>
				<tr><td align="right">Velocidade:</td><td id="nics_info_speed"></td></tr>
				<tr><td align="right">Endereço IP:</td><td id="nics_info_ip"></td></tr>
				<tr><td align="right">Uso:</td><td id="nics_info_comment"></td></tr>
			</table>
		</div>
		<div id="nics_traffic">
			<table width="100%" cellpadding="3">
				<tr><td width="110" align="right">Recebidos:</td><td id="nics_info_rx"></td></tr>
				<tr><td align="right">Enviados:</td><td id="nics_info_tx"></td></tr>
			</table>
		</div>
	</div>
	<div id="nics_btns" style="position:absolute;bottom:0px;left:0px;right:0px;height:24px;"></div>
</div>

<!-- //@html-end -->
