<?php
	// @title: Confirmação
	// @description: Diálogo do tipo confirm com ícone e callbacks onclick, onconfirm e oncancel.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	ubuttons("botoes", {
		style: 'win7',
		menu: {
			'confirm': {
				label: "CONFIRMAÇÃO",
				icon: 'info',
				description: "uDialog de informação",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'confirm',
						icon: 'cart',
						title: 'Carrinho finalizado!',
						text: 'Seu carrinho foi finalizado com sucesso, você pode tornar a usá-lo novamente!',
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
