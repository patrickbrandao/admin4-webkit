<?php
	// @title: Estilo me
	// @description: Campos do uform que aceitam o estilo me: campos de texto, seletor, caixas e opções, no estilo padrão.
	// @stage: 560
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_name, _value){ stdlib.set_html('uf_log', _name + ' = ' + _value); };

	// campo de texto, com validacao por tipo
	uform_input('uf_mail', {
		style: 'me', type: 'email',
		icon: 'mail',
		width: 240, placeholder: 'usuario@example.com',
		oninput: function(_nid, _value){ _log('e-mail', stdlib.htmlentities(_value)); }
	});

	// campo com erro de validacao e campo somente leitura
	uform_input('uf_ip', { style: 'me', type: 'ipv4', width: 240, value: '192.0.2.300' });
	uform_input('uf_off', { style: 'me', width: 240, value: 'Somente leitura', readonly: true });

	// data com calendario e texto longo
	uform_input('uf_date', { style: 'me', type: 'date', width: 140 });
	uform_input('uf_text', { style: 'me', type: 'textarea', width: 300, height: 60, resize: false, placeholder: 'Observações' });

	// seletor
	uform_select('uf_select', {
		style: 'me', width: 240, value: 'operador',
		menu: {
			leitura: { label: 'Somente leitura', icon: 'lock' },
			operador: { label: 'Operador', icon: 'user' },
			admin: { label: 'Administrador', icon: 'user-business' }
		},
		onchange: function(_nid, _item, _obj){ _log('perfil', _obj.value); }
	});

	// caixa de marcar: comum, com icone e somente leitura
	uform_check('uf_check', { style: 'me', label: 'Conta habilitada', value: 1, onchange: function(_nid, _status){ _log('conta', _status); } });
	uform_check('uf_check_icon', { style: 'me', label: 'Exigir TLS', icon: 'lock', onchange: function(_nid, _status){ _log('tls', _status); } });
	uform_check('uf_check_off', { style: 'me', label: 'Política fixa', value: 1, readonly: true });

	// varias caixas num objeto so'
	uform_checklist('uf_list', {
		style: 'me',
		menu: { ler: { label: 'Ler' }, gravar: { label: 'Gravar' }, remover: { label: 'Remover' } },
		value: { ler: 1, gravar: 1, remover: 0 }
	});

	// opcoes exclusivas, na horizontal e na vertical
	uform_radio('uf_radio_h', {
		style: 'me', layout: 'horizontal', selected: 'auto',
		menu: { auto: { label: 'Automático', value: 'auto' }, manual: { label: 'Manual', value: 'manual' }, off: { label: 'Desligado', value: 'off' } },
		onchange: function(_nid, _item){ _log('modo', _item); }
	});
	uform_radio('uf_radio_v', {
		style: 'me', layout: 'vertical', selected: 'ptbr',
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
