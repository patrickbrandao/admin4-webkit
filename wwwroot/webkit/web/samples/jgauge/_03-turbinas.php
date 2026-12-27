<?php
	// @title: Turbinas
	// @description: Os dois estilos de medidor circular (turbine1 e turbine2) atualizados a cada 1s via JSON.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jgauge('turbine1', {
		type: 'turbine1',
		url: '/web/samples/jgauge/json-jgauge.php',
		data: { console: 'turbine' },
		loadmethod: 'json',
		interval: 1
	});

	jgauge('turbine2', {
		type: 'turbine2',
		url: '/web/samples/jgauge/json-jgauge.php',
		data: { console: 'turbine' },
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

<div style="margin: 20px;">
	<div id="turbine1" style="margin: 4px; display: inline-block;"></div>
	<div id="turbine2" style="margin: 4px; display: inline-block;"></div>
</div>

<!-- //@html-end -->
