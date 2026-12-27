<?php
	// @title: Alerta, informação e erro
	// @description: Botões que abrem diálogos dos tipos alert, info, error e fatal (inclusive acesso negado com ícone).
	// @stage: 320
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	ubuttons("botoes", {
		style: 'win7',
		menu: {
			'alerta': {
				label: "ALERTA",
				icon: 'alert',
				status: 'default',
				description: "uDialog de alerta",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'alert',
						clear: true,
						title: 'Alerta!',
						text: 'Mensagem de alerta aqui',
						content: 'Texto de conteúdo aqui',
						onclick: function(){
							//alert('voce clicou no botao');
						}
					});
				}
			},
			'info': {
				label: "INFORMAÇÃO",
				icon: 'info',
				description: "uDialog de informação",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'info',
						clear: true,
						title: 'Informativo',
						text: 'Mensagem de informação aqui',
						content: 'Texto de conteúdo aqui',
						onclick: function(){
							//alert('voce clicou no botao');
						}
					});
				}
			},

			'fatal': {
				label: "FATAL",
				icon: 'error',
				description: "uDialog de erro fatal",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'fatal',
						clear: true,
						title: 'Erro FATAL',
						text: 'Mensagem de erro fatal aqui',
						content: 'Texto de conteúdo aqui',
						onclick: function(){
							//alert('voce clicou no botao');
						}
					});
				}
			},

			'fatal_denied': {
				label: "FATAL NEGADO",
				icon: 'ball-red',
				description: "uDialog de erro fatal para acesso negado",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'fatal',
						clear: true,
						title: 'Acesso negado',
						icon: 'fingerpring-round',
						text: 'Seu nível de acesso é inferior ao necessário para acessar ou editar a informação desejada.',
						content: 'Seu nível de acesso: 20. Nível de acesso requerido: 23',
						onclick: function(){
							//alert('voce clicou no botao');
						}
					});
				}
			},

			'error': {
				label: "ERROR",
				icon: 'error',
				description: "uDialog de erro fatal",
				onclick: function(nid, btn_id, btn_obj){
					udialog('qualquer_nome', {
						type: 'error',
						clear: true,
						title: 'Erro',
						text: 'Mensagem de erro comum aqui',
						content: 'Texto de conteúdo aqui',
						onclick: function(){
							//alert('voce clicou no botao');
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
