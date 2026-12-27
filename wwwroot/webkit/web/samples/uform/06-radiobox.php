<?php
	// @title: Opções exclusivas (uform_radio)
	// @description: Variações de uform_radio: lista vertical com ícones (me), barra horizontal (vista) e estilo toolbar.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_nome, _item, _val){
		stdlib.set_html('rad_log', _nome + ' -> item=' + _item + ' value=' + _val);
	};

	// 1. vertical com icones (style: me)
	uform_radio('rad_idioma', {
		style: 'me',
		layout: 'vertical',
		selected: 'ptbr',
		menu: {
			ptbr: { label: 'Português (BR)', icon: 'flag-green', value: 'ptbr' },
			enus: { label: 'English (US)',   icon: 'flag-blue',  value: 'enus' },
			essa: { label: 'Español',        icon: 'flag-white', value: 'essa' }
		},
		onchange: function(_nid, _item, _obj, _val){ _log('rad_idioma', _item, _val); }
	});

	// 2. horizontal (style: vista)
	uform_radio('rad_modo', {
		style: 'vista',
		layout: 'horizontal',
		selected: 'auto',
		menu: {
			auto:   { label: 'Automático', value: 'auto' },
			manual: { label: 'Manual',     value: 'manual' },
			off:    { label: 'Desativado', value: 'off' }
		},
		onchange: function(_nid, _item, _obj, _val){ _log('rad_modo', _item, _val); }
	});

	// 3. estilo toolbar
	uform_radio('rad_visao', {
		style: 'toolbar',
		layout: 'horizontal',
		selected: 'grid',
		menu: {
			list: { label: 'Lista',  icon: 'list-check', value: 'list' },
			grid: { label: 'Grade',  icon: 'grid', value: 'grid' },
			tree: { label: 'Árvore', icon: 'node',             value: 'tree' }
		},
		onchange: function(_nid, _item, _obj, _val){ _log('rad_visao', _item, _val); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; flex-direction:column; gap:18px;">
	<div>
		<div style="font-size:11px; color:#666; margin-bottom:6px;">1. Vertical com ícones (style: me)</div>
		<div id="rad_idioma"></div>
	</div>

	<div>
		<div style="font-size:11px; color:#666; margin-bottom:6px;">2. Horizontal (style: vista)</div>
		<div id="rad_modo"></div>
	</div>

	<div>
		<div style="font-size:11px; color:#666; margin-bottom:6px;">3. Estilo toolbar</div>
		<div id="rad_visao"></div>
	</div>
</div>

<div id="rad_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
