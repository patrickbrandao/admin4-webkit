<?php
	// @title: Árvore clássica
	// @description: Mesmo menu e visual do jstree, com ícones de 16px, seleção e item pré-selecionado. O log mostra os eventos.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	function log(_text){
		document.getElementById('log1').innerHTML = _text;
	}

	jtree('jtree1', {
		title: 'Sistema de diretórios',
		icon: 'user-white',
		expand: true,
		onclick: function(_nid, _item_id, _item){
			log('onclick: ' + _item_id + ' (' + _item.label + ')');
		},
		onfolderclick: function(_nid, _item_id, _item){
			log('onfolderclick: ' + _item_id);
			// retornar false impede a pasta de abrir/fechar
			return (_item_id!='c');
		},
		menu: {
			a:  {label: 'Pasta A'},
			b:  {label: 'Pasta B', icon: 'internet'},
			c:  {label: 'Pasta C (não fecha pelo nome)'},

			a1: {label: 'Sub-pasta A1', parent: 'a'},
			x1: {label: 'Arquivo X1', parent: 'a1', start_selected: 1},
			x2: {label: 'Arquivo X2 (sem destaque)', parent: 'a1', select: false},
			a2: {label: 'Arquivo A2', parent: 'a', description: 'Dica do arquivo A2'},

			b1: {label: 'Arquivo B1', parent: 'b'},
			b2: {label: 'Arquivo B2', parent: 'b', icon: 'user'},

			c1: {label: 'Arquivo C1', parent: 'c'}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-tree"><div id="jtree1"></div></div>
<p class="demo-output">Evento: <span id="log1">-</span></p>

<!-- //@html-end -->
