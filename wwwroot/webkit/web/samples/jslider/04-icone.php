<?php
	// @title: Slider com ícone
	// @description: Slider grayset com ícone personalizado no marcador.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _r8 = jslider("s8", {
		style: "grayset",
		value: 20,
		min: 0,
		max: 100,
		width: 260,
		interval: 10,
		setid: 'slider_ev',
		icon: 'ball-black'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<form class="demo-card demo-form" id="frm1" name="frm1" style="max-width: 520px;">
	<label for="slider_ev">Valor do slider</label>
	<div><input disabled type="text" id="slider_ev" name="slider_ev" value=""></div>
	<code>grayset</code>
	<div id="s8" style="min-height: 34px;"></div>
</form>

<!-- //@html-end -->
