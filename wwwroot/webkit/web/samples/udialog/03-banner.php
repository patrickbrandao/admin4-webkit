<?php
	// @title: Banner
	// @description: Diálogos do tipo banner: simples, com ícone e com menu de botões.
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	ubuttons("botoes", {
		style: 'win7',
		menu: {
			'banner': {
				label: "BANNER",
				icon: 'info',
				description: "uDialog de banner",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'banner',
						clear: true,
						title: 'Banner',
						text: 'Mensagem de banner aqui',
						content: 'Texto de conteúdo aqui',
						onclick: function(){
							//alert('voce clicou no botao');
						}
					});
				}
			},

			'banner_icon': {
				label: "BANNER ICON",
				icon: 'info',
				description: "uDialog de banner com ícone",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'banner',
						clear: true,
						icon: 'refresh',
						title: 'Banner com ícone refresh',
						text: 'Mensagem de banner aqui',
						content: 'Texto de conteúdo aqui',
						onclick: function(){
							//alert('voce clicou no botao');
						}
					});
				}
			},

			'banner_menu': {
				label: "BANNER MENU",
				icon: 'info',
				description: "uDialog de banner com menu",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'banner',
						ubtn_style: 'win7',
						title: 'Bem-vindo',
						clear: true,
						icon: 'web',
						content: 'texto aqui',
						menu: {
							'x': {label: jlang('loading'), status: 'disabled', icon: 'gif-loading-blue'},
							'y': {label: jlang('loading'), status: 'default', icon: 'gif-loading-green'},
							'z': {label: jlang('loading'), icon: 'gif-loading'}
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
