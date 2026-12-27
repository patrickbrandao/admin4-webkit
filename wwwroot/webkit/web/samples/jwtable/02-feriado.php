<?php
	// @title: Com linha de feriado
	// @description: Grade semanal com a linha extra de feriado (holiday: true) nos três estilos.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jwtable('wtable_sample_04', {
		style: 'blue', holiday: true,
		value: "100000000111111111110001:100000001100000000001110:011000001000000000000011:001100001111000001100011:000110000000011111000010:000011100000000000000110:000000010011111111111100:100000000000000000000011"
	});

	jwtable('wtable_sample_05', {
		style: 'red', holiday: true,
		value: "100000000111111111110001:100000001100000000001110:011000001000000000000011:001100001111000001100011:000110000000011111000010:000011100000000000000110:000000010011111111111100:100000000000000000000011"
	});

	jwtable('wtable_sample_06', {
		style: 'green', holiday: true,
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
		<div id="wtable_sample_04"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">red</p>
		<div id="wtable_sample_05"></div>
	</div>
	<div class="demo-card demo-scroll">
		<p class="demo-label">green</p>
		<div id="wtable_sample_06"></div>
	</div>
</div>

<!-- //@html-end -->
