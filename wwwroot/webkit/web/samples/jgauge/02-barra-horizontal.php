<?php
	// @title: Barra horizontal
	// @description: Medidor hgauge largo atualizado a cada 1s via JSON.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jgauge('gv', {
		type: 'hgauge',
		width: 530,
		height: 40,
		color: { border: '#09B', fill: '#09F' },
		url: '/web/samples/jgauge/json-jgauge.php',
		data: { console: 'tst' },
		loadmethod: 'json',
		interval: 1
	});

//@script-end

	// Mudar background
	var b = document.getElementById('mainbody');
	b.style.backgroundImage = "url('/web/assets/ui/bg_apple_dark.gif')";

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div id="gv" style="display: inline-block; color: #cbd5e1;"></div>

<!-- //@html-end -->
