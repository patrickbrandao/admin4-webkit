<?php
	// @title: Slider básico
	// @description: Slider no estilo iblue de 0 a 100 com valor inicial 90.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _r1 = jslider("s1", {
		"style": "iblue",
		"value": 90,
		"min": 0,
		"max": 100,
		"width": 260,
		"interval": 10
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<form class="demo-card demo-form" id="frm1" name="frm1" style="max-width: 520px;">
	<code>iblue</code>
	<div id="s1" style="min-height: 34px;"></div>
</form>

<!-- //@html-end -->
