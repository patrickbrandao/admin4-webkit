<?php
	// @title: Estilo web
	// @description: Menu de site no estilo web: itens em lista, sem ícone, com status default e disabled e abertura de endereço.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// o estilo web monta uma lista (nav/ul) em vez de botoes e nao desenha icones
	ubuttons('ub_web', {
		style: 'web',
		menu: {
			inicio: { label: 'Início', status: 'default' },
			produtos: { label: 'Produtos' },
			suporte: { label: 'Suporte' },
			projeto: { label: 'Projeto', url: 'https://github.com/patrickbrandao/admin4-webkit', description: 'Abre em outra janela' },
			restrito: { label: 'Restrito', status: 'disabled' }
		},
		onclick: function(_nid, _bid, _obj){
			stdlib.set_html('ub_log', 'clique: ' + _bid + ' (' + _obj.label + ')');
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-scroll" style="min-height: 80px;"><div id="ub_web"></div></div>
<div class="demo-output" id="ub_log">Clique em um item.</div>

<!-- //@html-end -->
