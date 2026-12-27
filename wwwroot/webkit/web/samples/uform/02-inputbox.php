<?php
	// @title: Campo de texto (uform_input)
	// @description: Uso isolado de uform_input com validação por tipo (fullname, email, date) e tema MinUI, exibindo valor e erro em tempo real.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_label, _nid, _val){
		var _err = uform_input_error(_nid);
		stdlib.set_html('inp_log', _label + ' -> valor="' + stdlib.htmlentities(_val) + '" | erro=' + _err);
	};

	// 1. nome completo (validacao fullname, estilo me)
	uform_input('inp_nome', {
		style: 'me',
		type: 'fullname',
		icon: 'user',
		width: 240,
		placeholder: 'Digite nome e sobrenome',
		oninput: function(_nid, _val){ _log('nome', _nid, _val); }
	});

	// 2. e-mail (validacao email, estilo web)
	uform_input('inp_email', {
		style: 'web',
		type: 'email',
		icon: 'mail',
		width: 240,
		placeholder: 'usuario@dominio.com',
		oninput: function(_nid, _val){ _log('email', _nid, _val); }
	});

	// 3. data com calendario popup (type: 'date')
	uform_input('inp_data', {
		style: 'me',
		type: 'date',
		icon: 'calendar',
		width: 150,
		onchange: function(_nid, _val){ _log('data', _nid, _val); }
	});

	// 4. campo de texto no tema minui-dark
	uform_input('inp_minui', {
		style: 'minui-dark',
		type: 'text',
		placeholder: 'Pesquisar ou filtrar...',
		oninput: function(_nid, _val){ _log('minui-dark', _nid, _val); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div style="display:flex; flex-direction:column; gap:14px; max-width:440px;">
	<div>
		<div style="font-size:11px; color:#666; margin-bottom:4px;">1. fullname (style: me)</div>
		<div id="inp_nome"></div>
	</div>
	<div>
		<div style="font-size:11px; color:#666; margin-bottom:4px;">2. email (style: web)</div>
		<div id="inp_email"></div>
	</div>
	<div>
		<div style="font-size:11px; color:#666; margin-bottom:4px;">3. date com calendário (style: me)</div>
		<div id="inp_data"></div>
	</div>
	<div style="background:#0c0c0e; border-radius:12px; padding:14px 16px;">
		<div style="font-size:11px; color:#8e8e94; margin-bottom:6px;">4. text (style: minui-dark)</div>
		<div id="inp_minui"></div>
	</div>
</div>

<div id="inp_log" style="margin:16px 0 0 0; font-family:monospace; font-size:11px; color:#666;"></div>

<!-- //@html-end -->
