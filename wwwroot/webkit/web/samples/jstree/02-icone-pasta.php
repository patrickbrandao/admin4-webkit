<?php
	// @title: Ícone de pasta
	// @description: Árvore estática com ícone personalizado nas pastas (icon) e tratamento de clique em pasta.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jstree('tree2', {
		title: 'Sistema de diretórios',
		icon: 'user-white',
		onclick: function(nid, item_id, item_obj){},
		style: 'simple',
		onfolderclick: function(nid, item_id, _obj){
			stdlib.debug(stdlib.debugobj(_obj), true);
			return(false);
		},
		menu: {
			a: {label: 'Pasta A', icon: 'internet'},
			b: {label: 'Pasta B', icon: 'internet'},
			c: {label: 'Pasta C', icon: 'internet'},
			/*
			d: {label: 'Pasta D' },
			e: {label: 'Pasta E' },
			*/
			sa1: {label: 'Sub-pasta A1', parent: 'a'},

			as1: {label: 'Arquivo AS1', parent: 'sa1'},
			as2: {label: 'Arquivo AS2', parent: 'sa1'},
			as3: {label: 'Arquivo AS3', parent: 'sa1'},

			a1: {label: 'Arquivo A1', parent: 'a'},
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

<div class="demo-card demo-tree"><div id="tree2"></div></div>

<!-- //@html-end -->
