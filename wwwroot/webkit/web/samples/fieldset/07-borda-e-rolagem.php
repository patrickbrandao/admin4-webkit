<?php
	// @title: Borda, altura fixa e rolagem
	// @description: Variações de admin4-entities/open: cor de borda própria, altura fixa com rolagem no miolo e fieldset sem nenhum estilo, em HTML e pelo componente.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _lines = '';
	for(var _i=1; _i<=30; _i++) _lines += 'Registro '+_i+'<br>';
	stdlib.set_html('fs_scroll_html', _lines);

	// o mesmo resultado pelo componente
	fieldset('fs_scroll_js', {
		icon: 'bell',
		label: 'Componente: altura fixa',
		width: 400, height: 140,
		style: { margin: 10, border: '1px solid #F00' },
		cstyle: { height: 115 },
		html: '<div style="height: 115px; overflow: auto;">'+_lines+'</div>'
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
	<fieldset style="border-color:#F00; height: 140px; width: 400px; margin: 10px;">
		<legend>
			<span class="uform_legend_icon sm-bell"></span>
			<span class="uform_legend_text">HTML: altura fixa</span>
		</legend>
		<div style="overflow: auto; height: 115px;" id="fs_scroll_html"></div>
	</fieldset>

	<div id="fs_scroll_js"></div>

	<div style="margin: 10px;">
		<fieldset>
			<legend>
				<span class="uform_legend_icon sm-home"></span>
				<span class="uform_legend_text">Sem estilo: ocupa a largura disponível</span>
			</legend>
			Conteúdo
		</fieldset>
	</div>
</div>

<!-- //@html-end -->
