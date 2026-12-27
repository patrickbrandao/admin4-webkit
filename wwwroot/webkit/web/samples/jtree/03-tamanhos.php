<?php
	// @title: Comparar tamanhos
	// @description: A mesma árvore com ícones de 16, 18, 20, 24 e 32px.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _menu = {
		rede:     {label: 'Rede',     icon: 'lu:network'},
		roteador: {label: 'Roteador', icon: 'lu:router',   parent: 'rede'},
		servidor: {label: 'Servidor', icon: 'lu:server',   parent: 'rede'},
		banco:    {label: 'Banco',    icon: 'lu:database', parent: 'servidor'},
		png:      {label: 'PNG 64px', icon: 'bi:add',      parent: 'servidor'},
		wifi:     {label: 'Wi-Fi',    icon: 'lu:wifi'}
	};

	var _sizes = [16, 18, 20, 24, 32];
	for(var _i=0; _i<_sizes.length; _i++){
		jtree('jtree3_' + _sizes[_i], {
			title: _sizes[_i] + 'px',
			icon: 'lu:building',
			icon_prefix: 'lu',
			icon_size: _sizes[_i],
			expand: true,
			menu: _menu
		});
	}

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-flow">
	<div id="jtree3_16"></div>
	<div id="jtree3_18"></div>
	<div id="jtree3_20"></div>
	<div id="jtree3_24"></div>
	<div id="jtree3_32"></div>
</div>

<!-- //@html-end -->
