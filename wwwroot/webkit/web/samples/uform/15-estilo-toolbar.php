<?php
	// @title: Estilo toolbar
	// @description: Campos do uform que aceitam o estilo toolbar: opções exclusivas em forma de barra de botões.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_name, _value){ stdlib.set_html('uf_log', _name + ' = ' + _value); };

	// barra com icone e texto
	uform_radio('uf_view', {
		style: 'toolbar', layout: 'horizontal', selected: 'grade',
		menu: { lista: { label: 'Lista', icon: 'list-check', value: 'lista' }, grade: { label: 'Grade', icon: 'grid', value: 'grade' }, arvore: { label: 'Árvore', icon: 'node', value: 'arvore' } },
		onchange: function(_nid, _item){ _log('visão', _item); }
	});

	// so' texto
	uform_radio('uf_period', {
		style: 'toolbar', layout: 'horizontal', selected: 'dia',
		menu: { hora: { label: 'Hora', value: 'hora' }, dia: { label: 'Dia', value: 'dia' }, mes: { label: 'Mês', value: 'mes' } },
		onchange: function(_nid, _item){ _log('período', _item); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 560px;">
	<div class="demo-form">
		<span>Ícone e texto</span>
		<div id="uf_view"></div>
		<span>Só texto</span>
		<div id="uf_period"></div>
	</div>
	<div class="demo-output" id="uf_log">Altere um campo.</div>
</div>

<!-- //@html-end -->
