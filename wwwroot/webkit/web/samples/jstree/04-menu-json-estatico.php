<?php
	// @title: Menu no formato JSON
	// @description: Árvore estática com o mesmo formato de menu devolvido pelo endpoint JSON.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jstree("tree6", {
		title: 'Menu: quinto',
		icon: 'user-medical',
		style: 'simple',
		onclick: function(nid, item_id, item_obj){},
		menu: {
			"users":{"icon":"eye"},
			"groups":{"icon":"groups"},
			"sublinks":{"icon":"internet"},
			"qcmrmprscr":{"parent":"users"},
			"ckvd":{"parent":"users"},
			"d128_u64":{"xicon":"group","parent":"groups"},
			"d128_u64_1":{"parent":"d128_u64","label":"Member 1","icon":"user-medical"},
			"d128_u64_2":{"parent":"d128_u64","label":"Member 2","icon":"user-medical"},
			"clientes_128k":{"xicon":"group","parent":"groups"},
			"clientes_64k":{"xicon":"group","parent":"groups"},
			"clientes_64k_1":{"parent":"clientes_64k","label":"Member 1","icon":"user-medical"},
			"clientes_512k":{"xicon":"group","parent":"groups"},
			"clientes_512k_1":{"parent":"clientes_512k","label":"Member 1","icon":"user-medical"},
			"cortesia":{"xicon":"group","parent":"groups"},
			"Contabilidade":{"icon":"link","parent":"sublinks"},
			"Funcionários":{"icon":"link","parent":"sublinks"},
			"Administração":{"icon":"link","parent":"sublinks"},
			"Cortesia":{"icon":"link","parent":"sublinks"},
			"Financeiro":{"icon":"link","parent":"sublinks"},
			"Clientes":{"icon":"link","parent":"sublinks"}
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-tree"><div id="tree6"></div></div>

<!-- //@html-end -->
