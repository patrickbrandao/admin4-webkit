<?php
	// @title: Lucide misturado com smallicons
	// @description: Família escolhida por item com 'lu:nome' e 'sm:nome'; sem prefixo vale o padrão da árvore (sm) e sem icon usa pasta/página.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jstree('tree8', {
		title: 'Rede',
		icon: 'lu:network',
		style: 'simple',
		expand: true,
		onclick: function(nid, item_id, item_obj){},
		menu: {
			lucide:   {label: 'Lucide (lu:)',        icon: 'lu:globe'},
			roteador: {label: 'Roteador',            icon: 'lu:router',   parent: 'lucide'},
			servidor: {label: 'Servidor',            icon: 'lu:server',   parent: 'lucide'},
			banco:    {label: 'Banco de dados',      icon: 'lu:database', parent: 'lucide'},
			wifi:     {label: 'Wi-Fi',               icon: 'lu:wifi',     parent: 'lucide'},

			small:    {label: 'Smallicons (sm:)',    icon: 'sm:internet'},
			grupo:    {label: 'Grupo',               icon: 'sm:group',    parent: 'small'},
			server2:  {label: 'Servidor sem prefixo', icon: 'server',     parent: 'small'},

			padrao:   {label: 'Sem ícone definido'},
			item1:    {label: 'Item 1', parent: 'padrao'},
			item2:    {label: 'Item 2', parent: 'padrao'}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-tree"><div id="tree8"></div></div>

<!-- //@html-end -->
