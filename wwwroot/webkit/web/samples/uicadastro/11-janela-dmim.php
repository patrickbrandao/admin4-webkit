<?php
	// @title: Chaves de acesso em janela dmim
	// @description: O mesmo conjunto guia, botões e tabela dentro de uma janela compacta no estilo dmim. As chaves são geradas no navegador e a situação muda pelos botões só com ícone.
	// @stage: 420
	// Tela de origem: admin4-admin, jrpc/user_tokens.php
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// chave ficticia de 16 letras e numeros
	var _new_token = function(){
		var _ret = '', _chars = 'abcdefghjkmnpqrstuvwxyz23456789';
		for(var _i=0; _i<16; _i++) _ret += _chars.charAt(stdlib.rrandom(0, _chars.length - 1));
		return _ret;
	};
	var _tokens = {
		1: { id: 1, token: _new_token(), src: 'Qualquer', status: 1, comment: 'Integração com o financeiro' },
		2: { id: 2, token: _new_token(), src: '192.0.2.0/24', status: 0, comment: 'Painel antigo' }
	};
	var _next_id = 3;

	var _change = function(_fnc){
		var _sel = jtable_getselect('tokens_list');
		if(!_sel.count) return;
		_fnc(_sel.value);
		jtable_update('tokens_list', _tokens);
	};

	wide('tokens', {
		title: 'Chaves de acesso - <b>helena</b>', icon: 'wand',
		style: 'dmim',
		width: 700, height: 240,
		html: '<div id="tokens_tab" style="position:absolute;top:0px;left:0px;right:0px;bottom:0px;"></div>',
		onload: function(){
			jstab('tokens_tab', {
				style: 'win7',
				tabs: {
					tokens: {
						label: 'Chaves', icon: 'wizard',
						html:
							'<div id="tokens_btns" style="position:absolute;top:0px;left:0px;right:0px;height:24px;"></div>'+
							'<div class="jtable_frame" style="top:26px;"><div id="tokens_list"></div></div>',
						onload: function(){
							ubuttons('tokens_btns', {
								style: 'win7',
								menu: {
									add: {
										label: 'Gerar chave', icon: 'key-add',
										onclick: function(){
											var _id = _next_id++;
											_tokens[_id] = { id: _id, token: _new_token(), src: 'Qualquer', status: 1, comment: '' };
											jtable_update('tokens_list', _tokens);
										}
									},
									enable: {
										label: '', icon: 'ticked', description: 'Ativar', status: 'disabled', margin_left: 20,
										onclick: function(){ _change(function(_id){ _tokens[_id].status = 1; }); }
									},
									disable: {
										label: '', icon: 'cancel-disabled', description: 'Desativar', status: 'disabled',
										onclick: function(){ _change(function(_id){ _tokens[_id].status = 0; }); }
									},
									remove: {
										label: 'Excluir', icon: 'minus', status: 'disabled', align: 'right',
										onclick: function(){ _change(function(_id){ delete _tokens[_id]; }); }
									}
								}
							});
							jtable('tokens_list', {
								style: 'win7', show_selector: false,
								loadmethod: 'list', list: _tokens, selmode: 1, index: 'id', orderby: 'id',
								onselect: function(_nid, _value, _count){
									var _on = (_count && _value) ? true : false;
									['enable', 'disable', 'remove'].forEach(function(_btn){ ubuttons_setstatus('tokens_btns', _btn, _on); });
								},
								cols: {
									id: { visible: false },
									token: { label: 'Chave', icon: 'wand', fix_image: 'key-solid', width: 170 },
									src: { label: 'Origem permitida', icon: 'ip', width: 150 },
									status: {
										label: 'Situação', width: 110,
										values: { 0: 'Bloqueada', 1: 'Ativa' },
										images: { 0: 'keyblock', 1: 'key' }
									},
									comment: { label: 'Comentário', icon: 'chat-ballon-pb' }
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

<p class="demo-note">Janela no estilo dmim, usada nas telas auxiliares do Admin4.</p>

<!-- //@html-end -->
