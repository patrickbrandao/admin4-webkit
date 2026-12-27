<?php
	// @title: Carga via JSON
	// @description: Três árvores carregadas via GET de um endpoint JSON que gera usuários, grupos e links aleatórios.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jstree("tree3", {
		title: 'Menu: segundo',
		onclick: function(nid, item_id, item_obj){},
		loadmethod: 'json',
		xicon: 'user',
		style: 'simple',
		method: 'GET',
		url: '/web/samples/jstree/json-jstree.php',
		interval: 0,
		data: {
			list: "users"
		}
	});

	jstree("tree4", {
		title: 'Menu: Terceiro',
		onclick: function(nid, item_id, item_obj){},
		loadmethod: 'json',
		xicon: 'clock',
		style: 'simple',
		method: 'GET',
		url: '/web/samples/jstree/json-jstree.php',
		interval: 0,
		data: {
			list: "users"
		}
	});

	jstree("tree5", {
		title: 'Menu: quarto',
		onclick: function(nid, item_id, item_obj){},
		loadmethod: 'json',
		xicon: 'box',
		style: 'simple',
		method: 'GET',
		url: '/web/samples/jstree/json-jstree.php',
		interval: 0,
		data: {
			list: "users"
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-flow">
	<div class="demo-card demo-tree"><div id="tree3"></div></div>
	<div class="demo-card demo-tree"><div id="tree4"></div></div>
	<div class="demo-card demo-tree"><div id="tree5"></div></div>
</div>

<!-- //@html-end -->
