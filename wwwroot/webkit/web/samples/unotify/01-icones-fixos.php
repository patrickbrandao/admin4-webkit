<?php
	// @title: Ícones fixos com dicas
	// @description: Adiciona ícones fixos (type fixed) na barra de notificação do canto superior direito, cada um com sua dica (tips).
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// gerenciador de alertas
	unotify('alert', {
		icon: 'alert',
		tips: 'Alertas do sistema',
		type: 'fixed'
	});
	//unotify_add('alert', false, {icon: 'error', title: '$error', text: 'Aconteceu um erro aqui...' });

	// assistente
	unotify('geek', {
		icon: 'geek',
		tips: 'Assistente',
		type: 'fixed'
	});

	// alerta
	unotify('mtg', {
		icon: 'cofe',
		type: 'fixed',
		tips: 'Reunião'
	});

	unotify('lk', {
		icon: 'license-key',
		type: 'fixed',
		tips: 'Licença'
	});

	unotify('chat-new', {
		icon: 'balloon',
		tips: 'Nova mensagem',
		type: 'fixed'
	});

	unotify('msg', {
		icon: 'mail-share',
		tips: 'Mensagem',
		type: 'fixed'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-note" style="max-width: 620px;">Passe o mouse sobre os ícones no canto superior direito para ver as dicas.</p>

<!-- //@html-end -->
