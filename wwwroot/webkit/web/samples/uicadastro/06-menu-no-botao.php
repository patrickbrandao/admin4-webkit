<?php
	// @title: Botão com menu suspenso
	// @description: O botão Adicionar abre um jsmenu alinhado logo abaixo dele, com os tipos separados por grupo. A lista é local: ativar, desativar e excluir alteram o objeto e redesenham a tabela com jtable_update().
	// @stage: 540
	// Telas de origem: admin4-network, jrpc/tunnels.php; admin4-crypto, jrpc/privkeys.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _types = {
		1: ['PPTP', 'bamboo'], 2: ['L2TP', 'bamboo'],
		3: ['VXLAN', 'join'], 4: ['GENEVE', 'join'],
		5: ['IPv4 em IPv4', 'ipv4'], 6: ['IPv6 em IPv4', 'ipv6'],
		8: ['EoIP', 'box-close-blue'], 9: ['GRETAP', 'box-close-green']
	};
	var _type_values = {}, _type_images = {};
	for(var _t in _types){ _type_values[_t] = _types[_t][0]; _type_images[_t] = _types[_t][1]; }

	var _tunnels = {
		1: { id: 1, name: 'matriz', type: 3, info: '192.0.2.1 / 198.51.100.7', status: 1, comment: 'Ligação com a matriz' },
		2: { id: 2, name: 'filial01', type: 5, info: '192.0.2.1 / 203.0.113.15', status: 1, comment: '' },
		3: { id: 3, name: 'teste', type: 9, info: '192.0.2.1 / 203.0.113.99', status: 0, comment: 'Laboratório' }
	};
	var _next_id = 4;

	// alterar o tunel selecionado; _fnc recebe o id
	var _change = function(_fnc){
		var _sel = jtable_getselect('tunnels_list');
		if(!_sel.count) return;
		_fnc(_sel.value);
		jtable_update('tunnels_list', _tunnels);
	};

	wide('tunnels', {
		title: 'Túneis', icon: 'bamboos',
		width: 960, min_width: 700,
		height: 360, min_height: 240,
		html: '<div id="tunnels_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('tunnels_tab', {
				style: 'win7',
				tabs: {
					list: {
						label: 'Túneis', icon: 'bamboos',
						html: stdlib.cut_html('tunnels_html'),
						onload: function(){

							ubuttons('tunnels_btns', {
								style: 'win7',
								menu: {
									add: {
										label: 'Adicionar túnel', icon: 'bamboo-add',
										onclick: function(_nid, _btn_id, _btn){
											// o menu nasce encostado no botao
											jsmenu(_btn.domid, {
												position: _btn.domid,
												align: 'left', valign: 'bottom', style: 'win7',
												menu: {
													t1: { label: 'PPTP', icon: 'bamboo', value: 1 },
													t2: { label: 'L2TP', icon: 'bamboo', value: 2 },
													t3: { label: 'VXLAN', icon: 'join', value: 3, separator: 1 },
													t4: { label: 'GENEVE', icon: 'join', value: 4 },
													t5: { label: 'IPv4 em IPv4', icon: 'ipv4', value: 5, separator: 1 },
													t6: { label: 'IPv6 em IPv4', icon: 'ipv6', value: 6 },
													t8: { label: 'EoIP', icon: 'box-close-blue', value: 8, separator: 1 },
													t9: { label: 'GRETAP', icon: 'box-close-green', value: 9 }
												},
												onclick: function(_mnid, _menu_id, _item){
													var _id = _next_id++;
													_tunnels[_id] = { id: _id, name: 'tunel'+_id, type: _item.value, info: '-', status: 2, comment: 'Criado agora' };
													jtable_update('tunnels_list', _tunnels);
												}
											});
										}
									},
									on: {
										label: 'Ativar', icon: 'ball-green', status: 'disabled', margin_left: 60,
										onclick: function(){ _change(function(_id){ _tunnels[_id].status = 1; }); }
									},
									off: {
										label: 'Desativar', icon: 'ball-black', status: 'disabled',
										onclick: function(){ _change(function(_id){ _tunnels[_id].status = 0; }); }
									},
									del: {
										label: 'Excluir', icon: 'bamboo-delete', status: 'disabled', align: 'right',
										onclick: function(){ _change(function(_id){ delete _tunnels[_id]; }); }
									}
								}
							});

							jtable('tunnels_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'list', list: _tunnels,
								selmode: 1, index: 'id', orderby: 'name',
								onselect: function(_nid, _value, _count){
									var _on = (_count && _value) ? true : false;
									ubuttons_setstatus('tunnels_btns', 'on', _on);
									ubuttons_setstatus('tunnels_btns', 'off', _on);
									ubuttons_setstatus('tunnels_btns', 'del', _on);
								},
								cols: {
									id: { visible: false },
									name: { label: 'Nome', icon: 'network-cloud', width: 140 },
									type: { label: 'Tipo', icon: 'bamboo-properties', width: 140, values: _type_values, images: _type_images },
									info: { label: 'Origem / destino', icon: 'baggage-cart-box' },
									status: {
										label: 'Situação', icon: 'idea', width: 140,
										values: { 0: 'Desativado', 1: 'Ativo', 2: 'Sem configuração' },
										images: { 0: 'ball-black', 1: 'ball-green', 2: 'info-orange' }
									},
									comment: { label: 'Comentário', icon: 'chat-ballon-pb' }
								},
								celltemplate: {
									name: function(_nid, _row_id, _row){
										var _icon = (_row.status==1 ? 'network-status' : 'network-status-offline');
										return '<span class="jtable_icon '+stdlib.icon_class(_icon, 'sm')+' jtable_text">'+_row.name+'</span>';
									}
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

<div id="tunnels_html">
	<div id="tunnels_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>
	<div class="jtable_frame" style="top:26px;"><div id="tunnels_list"></div></div>
</div>

<!-- //@html-end -->
