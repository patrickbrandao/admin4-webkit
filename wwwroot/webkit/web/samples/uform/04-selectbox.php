<?php
	// @title: Seletor (uform_select)
	// @description: Seletores uform_select nos estilos me (com ícones), web, minui-light (padrão e variante faint) e minui-dark com popup flutuante no body.
	// @stage: 260
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_nome, _item, _obj){
		stdlib.set_html('sel_log', _nome + ' -> value=' + _obj.value + ' (' + _obj.label + ')');
	};

	// 1. estilo me com icones
	uform_select('sel_me', {
		style: 'me',
		icon: 'user-group',
		width: 220,
		autoselect: true,
		menu: {
			1: { label: 'Somente leitura', icon: 'lock',          value: 1 },
			2: { label: 'Operador',        icon: 'user',          value: 2 },
			3: { label: 'Administrador',   icon: 'user-business', value: 3 }
		},
		onchange: function(_nid, _it, _obj){ _log('me', _it, _obj); }
	});

	// 2. estilo web
	uform_select('sel_web', {
		style: 'web',
		show_icon: false,
		width: 220,
		value: 'br',
		menu: {
			br: 'Brasil',
			pt: 'Portugal',
			us: 'Estados Unidos'
		},
		onchange: function(_nid, _it, _obj){ _log('web', _it, _obj); }
	});

	// 3. tema minui-light (modelo + esforco com variante faint)
	uform_select('sel_minui_l', {
		style: 'minui-light',
		value: 'opus55',
		menu: {
			opus55:   'Claude Opus 5.5',
			sonnet45: 'Claude Sonnet 4.5',
			gpt52:    'GPT-5.2'
		},
		onchange: function(_nid, _it, _obj){ _log('minui-light', _it, _obj); }
	});

	// 4. tema minui-dark (variante faint)
	uform_select('sel_minui_d', {
		style: 'minui-dark',
		variant: 'faint',
		value: 'high',
		menu: {
			low:    'Low',
			medium: 'Medium',
			high:   'High',
			max:    'Max'
		},
		onchange: function(_nid, _it, _obj){ _log('minui-dark', _it, _obj); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; gap:18px; flex-wrap:wrap; align-items:flex-start;">
	<div>
		<div style="font-size:11px; color:#666; margin-bottom:4px;">1. style: me</div>
		<div id="sel_me"></div>
	</div>

	<div>
		<div style="font-size:11px; color:#666; margin-bottom:4px;">2. style: web</div>
		<div id="sel_web"></div>
	</div>

	<div style="background:#f3f3f1; border:1px solid rgba(0,0,0,0.08); border-radius:12px; padding:12px 16px;">
		<div style="font-size:11px; color:#85858e; margin-bottom:6px;">3. style: minui-light</div>
		<div id="sel_minui_l"></div>
	</div>

	<div style="background:#1a1a1d; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:12px 16px;">
		<div style="font-size:11px; color:#6a6a70; margin-bottom:6px;">4. style: minui-dark (faint)</div>
		<div id="sel_minui_d"></div>
	</div>
</div>

<div id="sel_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
