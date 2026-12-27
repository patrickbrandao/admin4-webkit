<?php
	// @title: Estilos de cor
	// @description: Mesma grade semanal exibida nos estilos blue, red e green.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jwtable('wtable_sample_01', {
		style: 'blue',
		value: "100000000111111111110001:100000001100000000001110:011000001000000000000011:001100001111000001100011:000110000000011111000010:000011100000000000000110:000000010011111111111100:100000000000000000000011"
	});

	jwtable('wtable_sample_02', {
		style: 'red',
		value: "100000000111111111110001:100000001100000000001110:011000001000000000000011:001100001111000001100011:000110000000011111000010:000011100000000000000110:000000010011111111111100:100000000000000000000011"
	});

	jwtable('wtable_sample_03', {
		style: 'green',
		value: "100000000111111111110001:100000001100000000001110:011000001000000000000011:001100001111000001100011:000110000000011111000010:000011100000000000000110:000000010011111111111100:100000000000000000000011"
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-flow">
	<div class="demo-card demo-scroll">
		<p class="demo-label">blue</p>
		<div id="wtable_sample_01"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">red</p>
		<div id="wtable_sample_02"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">green</p>
		<div id="wtable_sample_03"></div>
	</div>
</div>

<!-- //@html-end -->
