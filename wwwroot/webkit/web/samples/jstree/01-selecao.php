<?php
	// @title: Árvore com seleção
	// @description: Árvore estática expandida, com seleção de itens (use_selection) e item pré-selecionado.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jstree('tree1', {
		title: 'Sistema de diretórios',
		icon: 'user-white',
		expand: true,
		style: 'simple',
		use_selection: true,
		onclick: function(nid, item_id, item_obj){},
		onfolderclick: function(nid, item_id, _obj){
			stdlib.debug(stdlib.debugobj(_obj), true);
			return(false);
		},
		menu: {
			a: {label: 'Pasta A' },
			b: {label: 'Pasta B' },
			c: {label: 'Pasta C' },

			sa1: {label: 'Sub-pasta A1', parent: 'a'},

			as1: {label: 'Arquivo AS1', parent: 'sa1', select: true},
			as2: {label: 'Arquivo AS2', parent: 'sa1', select: false},
			as3: {label: 'Arquivo AS3', parent: 'sa1', select: false},

			a1: {label: 'Arquivo A1', parent: 'a', select: false},
			a2: {label: 'Arquivo A2', parent: 'a'},
			a3: {label: 'Arquivo A3', parent: 'a'},

			sa2: {label: 'Sub-pasta A2', parent: 'a'},
			ass1: {label: 'Arquivo AS1', parent: 'sa2'},


			b1: {label: 'Arquivo B1', parent: 'b'},
			b2: {label: 'Arquivo B2', parent: 'b'},

			sb1: {label: 'Sub-pasta B1', parent: 'b1'},

			b3: {label: 'Arquivo B3', parent: 'b'},

			c1: {label: 'Arquivo C1', parent: 'c'},
			c2: {label: 'Arquivo C2', parent: 'c'},
			c3: {label: 'Arquivo C3', parent: 'c'}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-tree"><div id="tree1"></div></div>

<!-- //@html-end -->
