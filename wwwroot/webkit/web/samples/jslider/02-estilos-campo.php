<?php
	// @title: Estilos e campo vinculado
	// @description: Sliders nos estilos iblack, simple, grayset e graysetr que gravam o valor num input (setid).
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _r2 = jslider("s2", {
		"style": "iblack",
		"value": 20,
		"min": 0,
		"max": 100,
		"width": 260,
		"interval": 10,
		"xicon": "half",
		"setid": 'slider_ev'
	});

	var _r3 = jslider("s3", {
		"style": "simple",
		"value": 20,
		"min": 0,
		"max": 100,
		"width": 260,
		"interval": 10,
		"xicon": "half",
		"setid": 'slider_ev'
	});

	var _r6 = jslider("s6", {
		"style": "grayset",
		"value": 20,
		"min": 0,
		"max": 100,
		"width": 260,
		"interval": 10,
		"setid": 'slider_ev'
	});

	var _r7 = jslider("s7", {
		"style": "graysetr",
		"value": 20,
		"min": 0,
		"max": 100,
		"width": 260,
		"interval": 10,
		"setid": 'slider_ev'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<form class="demo-card demo-form" id="frm1" name="frm1" style="max-width: 520px;">
	<label for="slider_ev">Valor do slider</label>
	<div><input disabled type="text" id="slider_ev" name="slider_ev" value=""></div>
	<code>iblack</code>
	<div id="s2" style="min-height: 34px;"></div>
	<code>simple</code>
	<div id="s3" style="min-height: 34px;"></div>
	<code>grayset</code>
	<div id="s6" style="min-height: 34px;"></div>
	<code>graysetr</code>
	<div id="s7" style="min-height: 34px;"></div>
</form>

<!-- //@html-end -->
