<?php
	// @title: Estilo minui-light
	// @description: Campos do uform que aceitam o estilo minui-light: campos de texto, seletor e textos de apoio no tema claro.
	// @stage: 560
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_name, _value){ stdlib.set_html('uf_log', _name + ' = ' + _value); };

	// campo de texto, com validacao por tipo
	uform_input('uf_mail', {
		style: 'minui-light', type: 'email',
		width: 240, placeholder: 'usuario@example.com',
		oninput: function(_nid, _value){ _log('e-mail', stdlib.htmlentities(_value)); }
	});

	// campo com erro de validacao e campo somente leitura
	uform_input('uf_ip', { style: 'minui-light', type: 'ipv4', width: 240, value: '192.0.2.300' });
	uform_input('uf_off', { style: 'minui-light', width: 240, value: 'Somente leitura', readonly: true });

	// data com calendario e texto longo
	uform_input('uf_date', { style: 'minui-light', type: 'date', width: 140 });
	uform_input('uf_text', { style: 'minui-light', type: 'textarea', width: 300, height: 60, resize: false, placeholder: 'Observações' });

	// seletor
	uform_select('uf_select', {
		style: 'minui-light', width: 240, value: 'operador',
		menu: {
			leitura: { label: 'Somente leitura', icon: 'lu:lock' },
			operador: { label: 'Operador', icon: 'lu:user' },
			admin: { label: 'Administrador', icon: 'lu:shield' }
		},
		onchange: function(_nid, _item, _obj){ _log('perfil', _obj.value); }
	});

	// textos de apoio nas variantes hint, muted, mono e pill
	uform_text('uf_hint', { style: 'minui-light', variant: 'hint', label: 'Enter para salvar' });
	uform_text('uf_muted', { style: 'minui-light', variant: 'muted', icon: 'info', label: 'Alterado há 2 minutos' });
	uform_text('uf_mono', { style: 'minui-light', variant: 'mono', label: '/etc/hosts' });
	uform_text('uf_pill', { style: 'minui-light', variant: 'pill', icon: 'terminal', label: 'sessão ativa' });

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card" style="max-width: 560px;">
	<div class="demo-form">
		<span>E-mail</span>
		<div id="uf_mail"></div>
		<span>IPv4 inválido</span>
		<div id="uf_ip"></div>
		<span>Somente leitura</span>
		<div id="uf_off"></div>
		<span>Data</span>
		<div id="uf_date"></div>
		<span>Texto longo</span>
		<div id="uf_text"></div>
		<span>Seletor</span>
		<div id="uf_select"></div>
		<span>Texto hint</span>
		<div id="uf_hint"></div>
		<span>Texto muted</span>
		<div id="uf_muted"></div>
		<span>Texto mono</span>
		<div id="uf_mono"></div>
		<span>Texto pill</span>
		<div id="uf_pill"></div>
	</div>
	<div class="demo-output" id="uf_log">Altere um campo.</div>
</div>

<!-- //@html-end -->
