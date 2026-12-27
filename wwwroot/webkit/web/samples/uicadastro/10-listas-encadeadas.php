<?php
	// @title: Duas listas encadeadas
	// @description: A lista da esquerda escolhe o conjunto e a da direita mostra os itens dele. Ao trocar a seleção, a segunda tabela é destruída e recriada com novos parâmetros, e a barra de botões dela só funciona com um conjunto escolhido.
	// @stage: 500
	// Telas de origem: admin4-dns, jrpc/views.php e acls.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// tabela filha: _acl_id 0 = nenhum conjunto selecionado
	var _rules_open = function(_acl_id){
		ubuttons_setstatus('acls_rules_btns', 'add', _acl_id ? true : false);
		ubuttons_setstatus('acls_rules_btns', 'edit', false);
		ubuttons_setstatus('acls_rules_btns', 'remove', false);

		jtable_destroy('acls_rules');
		var _props = {
			style: 'win7', show_selector: false, selmode: 1, index: 'id', orderby: 'id', ordenable: false,
			loadmethod: 'list', list: {},
			onselect: function(_nid, _value, _count){
				var _on = (_count && _value) ? true : false;
				ubuttons_setstatus('acls_rules_btns', 'edit', _on);
				ubuttons_setstatus('acls_rules_btns', 'remove', _on);
			},
			cols: {
				id: { label: 'Ordem', icon: 'sort-1to9', width: 80, align: 'center' },
				action: {
					label: 'Ação', icon: 'magic-simple', width: 110,
					values: { 0: 'Ignorar', 1: 'Permitir', 2: 'Descartar' },
					images: { 0: 'navigation-000-white', 1: 'check-good', 2: 'exclamation2' }
				},
				prefix: { label: 'Prefixo', icon: 'flask', width: 160 },
				status: {
					label: 'Situação', icon: 'asterisk-gold', width: 110,
					values: { 0: 'Desativada', 1: 'Ativa' },
					images: { 0: 'ball-black', 1: 'asterisk-gold' }
				},
				comment: { label: 'Comentário', icon: 'chat-ballon-pb' }
			}
		};
		if(_acl_id){
			_props.loadmethod = 'json';
			_props.url = '/web/samples/uicadastro/json-uicadastro.php';
			_props.data = { console: 'acl_rules', acl_id: _acl_id };
			_props.interval = 3;
		}
		jtable('acls_rules', _props);
	};

	wide('acls', {
		title: 'Listas de acesso', icon: 'eye',
		width: 980, min_width: 800,
		height: 320, min_height: 240,
		html: '<div id="acls_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('acls_tab', {
				style: 'win7',
				tabs: {
					acls: {
						label: 'Listas de acesso', icon: 'eye',
						html: stdlib.cut_html('acls_html'),
						onload: function(){

							ubuttons('acls_btns', { style: 'win7', menu: {
								add: { label: 'Nova', icon: 'eye-add' },
								remove: { label: 'Excluir', icon: 'eye-del', status: 'disabled' }
							}});
							ubuttons('acls_rules_btns', { style: 'win7', menu: {
								add: { label: 'Nova regra', icon: 'flask-add', status: 'disabled' },
								edit: { label: 'Editar regra', icon: 'flask-edit', status: 'disabled' },
								remove: { label: 'Excluir regra', icon: 'minus', status: 'disabled', align: 'right' }
							}});

							jtable('acls_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
								data: { console: 'acls' },
								interval: 5, selmode: 1, index: 'id', orderby: 'name',
								onselect: function(_nid, _value, _count){
									var _id = (_count && _value) ? stdlib.toint(_value) : 0;
									ubuttons_setstatus('acls_btns', 'remove', _id ? true : false);
									_rules_open(_id);
								},
								cols: {
									id: { visible: false },
									name: { label: 'Lista', icon: 'eye', fix_image: 'eye' },
									rules: { label: 'Regras', icon: 'flask', width: 80, align: 'right' }
								}
							});
							_rules_open(0);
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

<div id="acls_html">
	<!-- conjunto -->
	<div id="acls_btns" style="position:absolute;top:0px;left:0px;width:260px;height:24px;"></div>
	<div class="jtable_frame" style="top:26px;left:0px;width:260px;bottom:0px;"><div id="acls_list"></div></div>
	<!-- itens do conjunto -->
	<div id="acls_rules_btns" style="position:absolute;top:0px;left:270px;right:0px;height:24px;"></div>
	<div class="jtable_frame" style="top:26px;left:270px;right:0px;bottom:0px;"><div id="acls_rules"></div></div>
</div>

<!-- //@html-end -->
