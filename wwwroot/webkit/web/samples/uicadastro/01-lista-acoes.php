<?php
	// @title: Lista com barra de ações
	// @description: O molde mais usado do Admin4: janela com guia, barra de botões que liga e desliga conforme a linha selecionada e tabela atualizada a cada 3 segundos. O duplo clique abre a edição, carregada sob demanda com jrpc().
	// @stage: 460
	// Tela de origem: admin4-admin, jrpc/users.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// tela de edicao: o servidor devolve HTML + <script>, que o jrpc() executa
	var _user_open = function(_id){
		jrpc({
			url: '/web/samples/uicadastro/jrpc-usuario.php',
			data: { id: _id }
		});
	};

	// registro selecionado, false se nenhum
	var _selected = function(){
		var _reg = jtable_getselect('users_list');
		return _reg.count ? _reg.row : false;
	};

	wide('users', {
		title: 'Usuários do sistema (logado como: <b>helena</b>, nível 20)',
		icon: 'user-worker-boss',
		width: 860, height: 340,
		html: '<div id="users_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){

			jstab('users_tab', {
				style: 'win7',
				tabs: {
					users: {
						label: 'Usuários',
						icon: 'user-worker-boss',
						html:
							'<div id="users_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>'+
							'<div class="jtable_frame" style="top:26px;"><div id="users_list"></div></div>',
						onload: function(){

							ubuttons('users_btns', {
								style: 'win7',
								menu: {
									add: {
										label: 'Novo usuário', icon: 'user-plus',
										onclick: function(){ _user_open(0); }
									},
									edit: {
										label: 'Editar', icon: 'user-edit', status: 'disabled',
										onclick: function(){
											var _row = _selected();
											if(_row) _user_open(_row.id);
										}
									},
									passwd: {
										label: 'Trocar senha', icon: 'key', status: 'disabled', margin_left: 40,
										onclick: function(){
											var _row = _selected();
											if(_row) udialog({clear: true, type: 'info', title: 'Trocar senha', text: 'Abriria a troca de senha de <b>'+_row.user+'</b>.'});
										}
									},
									remove: {
										label: 'Remover', icon: 'minus', status: 'disabled',
										separator: 'before', align: 'right',
										onclick: function(){
											var _row = _selected();
											if(!_row) return;
											udialog({
												clear: true, type: 'confirm',
												title: 'Remover usuário', text: 'Remover o usuário <b>'+_row.user+'</b>?',
												onconfirm: function(){ jtable_refresh('users_list'); }
											});
										}
									}
								}
							});

							jtable('users_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'json', url: '/web/samples/uicadastro/json-uicadastro.php',
								data: { console: 'users' },
								interval: 3, selmode: 1,
								index: 'id', orderby: 'user',

								// as permissoes de cada botao vem no proprio registro
								onselect: function(_nid, _value, _count){
									var _row = (_count && _value) ? _selected() : false;
									ubuttons_setstatus('users_btns', 'edit',   _row ? stdlib.tobool(_row.allow_edit) : false);
									ubuttons_setstatus('users_btns', 'passwd', _row ? stdlib.tobool(_row.allow_passwd) : false);
									ubuttons_setstatus('users_btns', 'remove', _row ? stdlib.tobool(_row.allow_delete) : false);
								},
								onrowdblclick: function(_nid, _idx, _row){ _user_open(_row.id); },

								cols: {
									id: { visible: false },
									user: { label: 'Usuário', icon: 'user-worker-boss', width: 110 },
									status: {
										label: 'Situação', width: 100,
										values: { 0: 'Desativado', 1: 'Ativo' },
										images: { 0: 'ball-red', 1: 'tick' }
									},
									umode: {
										label: 'Perfil', icon: 'eye', width: 140,
										values: { 0: 'Administrador', 1: 'Suporte', 2: 'Visualizador' },
										images: { 0: 'king', 1: 'geek', 2: 'eye' }
									},
									level: { label: 'Nível', icon: 'king', width: 80, align: 'center' },
									comment: { label: 'Comentário', icon: 'chat-ballon-pb' }
								},
								celltemplate: {
									// o icone depende de duas colunas
									user: function(_nid, _row_id, _row){
										var _icon = { 0: 'user-detective', 1: 'user', 2: 'user-white' }[_row.umode];
										if(!stdlib.toint(_row.status)) _icon = 'user-silhouette';
										return '<span class="jtable_icon '+stdlib.icon_class(_icon, 'sm')+' jtable_text">'+_row.user+'</span>';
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

<p class="demo-note">Selecione uma linha para habilitar os botões ou dê um duplo clique para editar.</p>

<!-- //@html-end -->
