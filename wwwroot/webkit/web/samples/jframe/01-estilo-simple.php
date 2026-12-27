<?php
	// @title: Estilo simple
	// @description: Quadros no estilo simple (divisor de 4px com alça, estilo padrão), lado a lado e um sobre o outro.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// dois quadros lado a lado; arraste o divisor para mudar a largura
	jframe('jf_v', {
		style: 'simple',
		layout: 'vertical',
		width: '100%', height: 240,
		frames: {
			menu: { width: '30%', min_width: 120, html: '<div style="padding: 12px;">Menu</div>' },
			palco: { min_width: 200, html: '<div style="padding: 12px;">Conteúdo</div>' }
		}
	});

	// um quadro sobre o outro
	jframe('jf_h', {
		style: 'simple',
		layout: 'horizontal',
		width: '100%', height: 240,
		frames: {
			lista: { height: '40%', min_height: 60, html: '<div style="padding: 12px;">Lista</div>' },
			ficha: { min_height: 60, html: '<div style="padding: 12px;">Ficha do item</div>' }
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
	<p class="demo-label">Lado a lado (layout: vertical)</p>
	<div id="jf_v"></div>
</div>
<div class="demo-card">
	<p class="demo-label">Um sobre o outro (layout: horizontal)</p>
	<div id="jf_h"></div>
</div>

<!-- //@html-end -->
