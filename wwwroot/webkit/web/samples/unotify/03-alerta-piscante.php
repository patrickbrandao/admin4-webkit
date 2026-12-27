<?php
	// @title: Alerta piscante
	// @description: Ícone de alerta que pisca (blink) e abre uma janela com a lista de alertas ao ser clicado.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// alerta
	unotify('alert', {
		icon: 'alert',
		blink: true,
		tips: 'Alerta geral',
		onclick: function(){
			wide('chatctn', {
				title: 'Lista de alertas',
				style: 'emim',
				html: 'Lista aqui'
			});
		}
	});

	// var x = unotify_add('alert', false, {icon: 'error', title: '$error', text: 'Aconteceu um erro aqui...' });
	// stdlib.logit("X="+x);

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-note" style="max-width: 620px;">Clique no ícone piscante no canto superior direito para ver a lista de alertas.</p>

<!-- //@html-end -->
