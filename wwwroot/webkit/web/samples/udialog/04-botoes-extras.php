<?php
	// @title: Botões extras
	// @description: Diálogo info com botões adicionais (extra) e callbacks de clique, confirmação e cancelamento.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	ubuttons("botoes", {
		style: 'win7',
		menu: {
			'ex_cart': {
				label: "Exemplo CART",
				icon: 'info',
				description: "uDialog de banner com menu",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'info',
						icon: 'cart-full',
						title: 'Componente de dialog finalizado',
						text: 'Agora deu certo, depois de terminar não esqueça a documentação, ela é muito importante para a equipe.',

						extra: {
							'a': {label: 'Voltar a loja', icon: 'box-share'},
							'b': {label: 'Limpar carrinho', icon: 'clean'}
						},

						onclick: function(_nid, _itid, _itobj){
							stdlib.debug("CLICK nid="+_nid+" itid="+_itid+" itemobj="+stdlib.debugobj(_itobj), true);

						},
						onconfirm: function(_nid, _itid, _itobj){
							stdlib.debug("CONFIRM nid="+_nid+" itid="+_itid+" itemobj="+stdlib.debugobj(_itobj), true);
						},
						oncancel: function(_nid, _itid, _itobj){
							stdlib.debug("CANCEL nid="+_nid+" itid="+_itid+" itemobj="+stdlib.debugobj(_itobj), true);
						}
					});
				}
			}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="botoes"></div>

<!-- //@html-end -->
