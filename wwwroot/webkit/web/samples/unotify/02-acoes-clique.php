<?php
	// @title: Ações no clique
	// @description: Ícones fixos que abrem uma janela wide ou um udialog ao serem clicados.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// gerenciador de chat
	unotify('chat', {
		icon: 'balloon-buzz',
		tips: 'Comunicador',
		type: 'fixed',
		show: true,
		onclick: function(){
			wide('chatctn', {
				title: 'Chat Contacts'
			});
		}
	});

	// contas a pagar
	unotify('x', {
		icon: 'fingerprint',
		tips: 'Contas',
		type: 'fixed',
		onclick: function(){
			udialog('x', {
				title: 'Falha de comunicação',
				text: '',
				content: ''
				
			});
		}
	});

	// informacoes sobre o sistema
	unotify('copyright', {
		icon: 'info',
		type: 'fixed',
		tips: 'Licença e copyright',
		onclick: function(){
			udialog("copyright", {type: 'info', title: 'Copyright', text: 'TMSoft Soluções - Todos os direitos reservados'});
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-note" style="max-width: 620px;">Clique nos ícones no canto superior direito.</p>

<!-- //@html-end -->
