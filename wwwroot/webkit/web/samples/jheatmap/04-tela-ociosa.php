<?php
	// @title: Tela ociosa
	// @description: Sem nada para mostrar, um campo de colunas de pedra: a faixa de luz atravessa em 40 segundos e, de vez em quando, uma coluna acende e esfria. São só 8 quadros por segundo.
	// @layout: full
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('idle', {
		style: 'stone',
		type: 'field',
		height: 520,
		emblem: true
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="position:relative;background:#0E1114;">
	<div id="idle"></div>
	<p style="position:absolute;left:0;right:0;bottom:120px;margin:0;color:#A7B0B8;font-size:13px;text-align:center;">Nenhum modelo carregado</p>
</div>

<!-- //@html-end -->
