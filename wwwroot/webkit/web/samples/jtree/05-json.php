<?php
	// @title: Carga via JSON
	// @description: Menu carregado de um endpoint JSON, com ícones Lucide de 20px; onreply pode alterar os dados antes da construção.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jtree('jtree5', {
		title: 'Administração',
		icon: 'shield',
		icon_prefix: 'lu',
		icon_size: 20,
		expand: true,
		loadmethod: 'json',
		method: 'GET',
		url: '/web/samples/jtree/json-jtree.php',
		onreply: function(_nid, _json){
			_json.ajuda = {label: 'Ajuda (via onreply)', icon: 'circle-question-mark'};
			return _json;
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-tree"><div id="jtree5"></div></div>

<!-- //@html-end -->
