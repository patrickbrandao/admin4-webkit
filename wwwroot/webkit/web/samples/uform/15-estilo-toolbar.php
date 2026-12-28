<?php
	// @title: Estilo toolbar
	// @description: Campos do uform que aceitam o estilo toolbar: opções exclusivas em forma de barra de botões e caixas de marcar em forma de botão.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_name, _value){ stdlib.set_html('uf_log', _name + ' = ' + _value); };

	// barra com icone e texto
	uform_radio('uf_view', {
		style: 'toolbar', layout: 'horizontal', value: 'grade',
		menu: { lista: { label: 'Lista', icon: 'list-check', value: 'lista' }, grade: { label: 'Grade', icon: 'grid', value: 'grade' }, arvore: { label: 'Árvore', icon: 'node', value: 'arvore' } },
		onchange: function(_nid, _item){ _log('visão', _item); }
	});

	// so' texto
	uform_radio('uf_period', {
		style: 'toolbar', layout: 'horizontal', value: 'dia',
		menu: { hora: { label: 'Hora', value: 'hora' }, dia: { label: 'Dia', value: 'dia' }, mes: { label: 'Mês', value: 'mes' } },
		onchange: function(_nid, _item){ _log('período', _item); }
	});

	// caixa de marcar em forma de botao liga/desliga
	uform_check('uf_check', { style: 'toolbar', label: 'Conta habilitada', value: 1, onchange: function(_nid, _status){ _log('conta', _status); } });
	uform_check('uf_check_icon', { style: 'toolbar', label: 'Exigir TLS', icon: 'lock', onchange: function(_nid, _status){ _log('tls', _status); } });

	// varias caixas num objeto so'
	uform_checklist('uf_list', {
		style: 'toolbar',
		menu: { ler: { label: 'Ler' }, gravar: { label: 'Gravar' }, remover: { label: 'Remover' } },
		value: { ler: 1, gravar: 1, remover: 0 }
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
		<span>Caixa de marcar</span>
		<div id="uf_check"></div>
		<span>Com ícone</span>
		<div id="uf_check_icon"></div>
		<span>Lista de caixas</span>
		<div id="uf_list"></div>
	</div>
	<div class="demo-output" id="uf_log">Altere um campo.</div>
</div>

<!-- //@html-end -->
