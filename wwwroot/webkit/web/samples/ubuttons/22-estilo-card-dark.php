<?php
	// @title: Estilo card-dark
	// @description: Cartões verticais no tema escuro, com ícone, subtítulo e rodapé de ação, inclusive desativado e estático.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// 1. cartoes: subtitle abaixo do label e footer como chamada para a acao
	ubuttons('ub_card', {
		style: 'card-dark',
		align: 'center',
		menu: {
			docs: { label: 'Documentação', subtitle: 'Guia de instalação', icon: 'book-open', footer: 'Abrir', footer_icon: 'external-link' },
			imagem: { label: 'Container', subtitle: 'Imagem oficial', icon: 'container', footer: 'Copiar comando', footer_icon: false },
			celular: { label: 'Celular', subtitle: 'Em breve', icon: 'smartphone', footer: 'Baixar', status: 'disabled' }
		},
		onclick: function(_nid, _bid, _obj){
			stdlib.set_html('ub_log', 'clique: ' + _bid + ' (' + _obj.label + ')');
		}
	});

	// 2. HTML de um cartao avulso
	stdlib.set_html('ub_static', ubuttons_static('card-dark', 'Linux', 'os:linux', "stdlib.set_html('ub_log', 'clique: cartao estatico')", { subtitle: '.deb e .AppImage', footer: 'Baixar' }));

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="padding: 32px 16px; background: #0a0a0a;">
	<div id="ub_card"></div>
	<div id="ub_static" style="width: fit-content; margin: 24px auto 0 auto;"></div>
</div>
<div class="demo-output" id="ub_log" style="margin: 16px 20px;">Clique em um cartão.</div>

<!-- //@html-end -->
