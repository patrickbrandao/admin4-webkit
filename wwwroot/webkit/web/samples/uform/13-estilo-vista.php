<?php
	// @title: Estilo vista
	// @description: Campos do uform que aceitam o estilo vista: caixas de marcar e opções exclusivas.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_name, _value){ stdlib.set_html('uf_log', _name + ' = ' + _value); };

	// caixa de marcar: comum, com icone e somente leitura
	uform_check('uf_check', { style: 'vista', label: 'Conta habilitada', value: 1, onchange: function(_nid, _status){ _log('conta', _status); } });
	uform_check('uf_check_icon', { style: 'vista', label: 'Exigir TLS', icon: 'lock', onchange: function(_nid, _status){ _log('tls', _status); } });
	uform_check('uf_check_off', { style: 'vista', label: 'Política fixa', value: 1, readonly: true });

	// varias caixas num objeto so'
	uform_checklist('uf_list', {
		style: 'vista',
		menu: { ler: { label: 'Ler' }, gravar: { label: 'Gravar' }, remover: { label: 'Remover' } },
		value: { ler: 1, gravar: 1, remover: 0 }
	});

	// opcoes exclusivas, na horizontal e na vertical
	uform_radio('uf_radio_h', {
		style: 'vista', layout: 'horizontal', selected: 'auto',
		menu: { auto: { label: 'Automático', value: 'auto' }, manual: { label: 'Manual', value: 'manual' }, off: { label: 'Desligado', value: 'off' } },
		onchange: function(_nid, _item){ _log('modo', _item); }
	});
	uform_radio('uf_radio_v', {
		style: 'vista', layout: 'vertical', selected: 'ptbr',
		menu: { ptbr: { label: 'Português', icon: 'flag-green', value: 'ptbr' }, enus: { label: 'English', icon: 'flag-blue', value: 'enus' } },
		onchange: function(_nid, _item){ _log('idioma', _item); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 560px;">
	<div class="demo-form">
		<span>Caixa de marcar</span>
		<div id="uf_check"></div>
		<span>Com ícone</span>
		<div id="uf_check_icon"></div>
		<span>Somente leitura</span>
		<div id="uf_check_off"></div>
		<span>Lista de caixas</span>
		<div id="uf_list"></div>
		<span>Opções na horizontal</span>
		<div id="uf_radio_h"></div>
		<span>Opções na vertical</span>
		<div id="uf_radio_v"></div>
	</div>
	<div class="demo-output" id="uf_log">Altere um campo.</div>
</div>

<!-- //@html-end -->
