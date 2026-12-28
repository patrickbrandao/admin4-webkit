<?php
	// @title: Diagrama de composição
	// @description: Poucas células grandes, com nome e valor, e a principal em brasa. Reproduz o diagrama do formato de arquivo do Basalt. Os textos diminuem para caber na célula.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	jheatmap('pack', {
		style: 'diagram',
		type: 'label',
		columns: 4,
		height: 'auto',
		title: 'Dentro do pacote',
		subtitle: '121,2 GiB',
		cells: [
			{label: 'Embeddings', text: '50,7 GiB'},
			{label: 'Experts roteados', text: '63,3 GiB', active: true},
			{label: 'Pesos densos', text: '6,4 GiB'},
			{label: 'Rascunhador', text: '0,8 GiB'},
			{label: 'Visão', text: '0,9 GiB'},
			{label: 'Metadados', text: '17,1 MiB'},
			{label: 'Utilitários', text: '192 KiB'}
		]
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="max-width:900px;"><div id="pack"></div></div>

<!-- //@html-end -->
