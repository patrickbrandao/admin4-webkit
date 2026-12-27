<?php
	// @title: MinUI: confirmação, banner e extras
	// @description: Estilos minui-light e minui-dark com confirmação, banner com menu próprio e botões extras, todos com ícones Lucide.
	// @stage: 420
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// mesmos dialogos nos dois temas: so muda a propriedade style
	var _make_buttons = function(_sid, _style){
		ubuttons(_sid, {
			style: _style,
			menu: {
				'confirm': {
					label: 'Confirmação', icon: 'circle-question-mark',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'confirm', clear: true,
							title: 'Publicar alterações?',
							text: 'As mudanças ficarão visíveis para todos os usuários.',
							onconfirm: function(){ stdlib.set_html('resultado', 'Confirmado'); },
							oncancel: function(){ stdlib.set_html('resultado', 'Cancelado'); }
						});
					}
				},
				'remove': {
					label: 'Excluir', icon: 'trash-2',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'error', clear: true,
							icon: 'trash-2',
							title: 'Excluir o backup?',
							text: 'Esta ação não pode ser desfeita.',
							menu: {
								'nao': { label: 'Manter', icon: 'undo-2', status: 'cancel' },
								'sim': { label: 'Excluir', icon: 'trash-2', status: 'default' }
							},
							onconfirm: function(){ stdlib.set_html('resultado', 'Excluído'); },
							oncancel: function(){ stdlib.set_html('resultado', 'Mantido'); }
						});
					}
				},
				'banner': {
					label: 'Banner', icon: 'megaphone',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'banner', clear: true,
							icon: 'rocket',
							title: 'Bem-vindo',
							text: 'Escolha por onde começar.',
							menu: {
								'sync': { label: 'Sincronizando', icon: 'refresh-cw', status: 'disabled' },
								'docs': { label: 'Documentação', icon: 'book-open' },
								'start': { label: 'Começar', icon: 'arrow-right', status: 'default' }
							},
							onclick: function(_nid, _btn_id){ stdlib.set_html('resultado', 'Banner: '+_btn_id); }
						});
					}
				},
				'extra': {
					label: 'Botões extras', icon: 'shopping-cart',
					onclick: function(){
						udialog('dlg_minui', {
							style: _style, type: 'info', clear: true,
							icon: 'shopping-cart',
							title: 'Carrinho atualizado',
							text: 'O produto foi adicionado ao seu carrinho.',
							content: '3 itens, total de R$ 249,90',
							extra: {
								'loja': { label: 'Voltar à loja', icon: 'store' },
								'limpar': { label: 'Limpar carrinho', icon: 'brush-cleaning' }
							},
							onclick: function(_nid, _btn_id){ stdlib.set_html('resultado', 'Carrinho: '+_btn_id); }
						});
					}
				}
			}
		});
	};
	_make_buttons('botoes_light', 'minui-light');
	_make_buttons('botoes_dark', 'minui-dark');

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="padding: 16px; border-radius: 12px; margin-bottom: 12px; background: #ececea; color: #3f3f46;">
	<p style="margin: 0 0 10px 0;">minui-light</p>
	<div id="botoes_light"></div>
</div>

<div style="padding: 16px; border-radius: 12px; margin-bottom: 12px; background: #26262a; color: #c4c4c9;">
	<p style="margin: 0 0 10px 0;">minui-dark</p>
	<div id="botoes_dark"></div>
</div>

<p>Última ação: <b id="resultado">nenhuma</b></p>

<!-- //@html-end -->
