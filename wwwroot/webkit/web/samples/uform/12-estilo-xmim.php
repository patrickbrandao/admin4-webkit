<?php
	// @title: Estilo xmim
	// @description: Campos do uform que aceitam o estilo xmim: campos de texto e seletor para fundos escuros.
	// @stage: 560
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_name, _value){ stdlib.set_html('uf_log', _name + ' = ' + _value); };

	// campo de texto, com validacao por tipo
	uform_input('uf_mail', {
		style: 'xmim', type: 'email',
		icon: 'mail',
		width: 240, placeholder: 'usuario@example.com',
		oninput: function(_nid, _value){ _log('e-mail', stdlib.htmlentities(_value)); }
	});

	// campo com erro de validacao e campo somente leitura
	uform_input('uf_ip', { style: 'xmim', type: 'ipv4', width: 240, value: '192.0.2.300' });
	uform_input('uf_off', { style: 'xmim', width: 240, value: 'Somente leitura', readonly: true });

	// data com calendario e texto longo
	uform_input('uf_date', { style: 'xmim', type: 'date', width: 140 });
	uform_input('uf_text', { style: 'xmim', type: 'textarea', width: 300, height: 60, resize: false, placeholder: 'Observações' });

	// seletor
	uform_select('uf_select', {
		style: 'xmim', width: 240, value: 'operador',
		menu: {
			leitura: { label: 'Somente leitura', icon: 'lock' },
			operador: { label: 'Operador', icon: 'user' },
			admin: { label: 'Administrador', icon: 'user-business' }
		},
		onchange: function(_nid, _item, _obj){ _log('perfil', _obj.value); }
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card demo-dark" style="max-width: 560px;">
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
	</div>
	<div class="demo-output" id="uf_log">Altere um campo.</div>
</div>

<!-- //@html-end -->
