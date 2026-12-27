<?php
	// @title: Lucide via JSON
	// @description: Menu com ícones Lucide carregado de um endpoint JSON; o botão recarrega a árvore com jstree_refresh.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jstree('tree9', {
		title: 'Administração',
		icon: 'shield',
		icon_prefix: 'lu',
		style: 'simple',
		expand: true,
		loadmethod: 'json',
		method: 'GET',
		url: '/web/samples/jstree/json-jstree-lucide.php',
		interval: 0,
		onclick: function(nid, item_id, item_obj){}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-row"><button type="button" class="demo-button" onclick="jstree_refresh('tree9');">Recarregar</button></div>
<div class="demo-card demo-tree"><div id="tree9"></div></div>

<!-- //@html-end -->
