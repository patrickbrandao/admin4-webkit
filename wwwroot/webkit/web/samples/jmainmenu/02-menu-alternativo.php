<?php
	// @title: Menu alternativo
	// @description: O mesmo componente carregando outra árvore JSON (sistema, helpdesk, treinamento, ajuda).
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	admin = {
		datasource: '/web/samples/jmainmenu/json-jmainmenu.php',
		dataset: '/web/samples/dataset.php',
		jrpc: '/web/samples/jrpc.php',
		winparts: '/web/samples/winparts.php'
	};

	jmainmenu('jmm_menu', {
		style: 'like',
		loadmethod: 'json',
		url: '/web/samples/jmainmenu/json-jmainmenu-01.php'
		//url: '/web/samples/jmainmenu/json-jmainmenu.php'
	});

	// Mudar background
	var b = document.getElementById('mainbody');
	b.className = 'bg-grid-020';
	//b.style.backgroundImage = "url('/web/assets/ui/bg_apple_dark.gif')";

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="jmm_menu" style="padding-top: 10px; padding-left: 7px;"></div>

<!-- //@html-end -->
