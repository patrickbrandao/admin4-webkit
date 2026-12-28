<?php
	// @title: Estilo glass
	// @description: Os seis tipos de diálogo no estilo glass (caixa translúcida, botões win7): info, alert, error, fatal, confirm e banner.
	// @stage: 420
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	var _log = function(_text){ stdlib.set_html('dlg_log', _text); };

	// um dialogo de cada tipo; o icone padrao vem do tipo
	var _dialogs = {
		info: { title: 'Atualização instalada', text: 'O sistema já está na versão nova.' },
		alert: { title: 'Disco quase cheio', text: 'Restam 3% de espaço livre.', content: '/dev/sda1: 485 GB usados de 500 GB' },
		error: { title: 'Falha ao salvar', text: 'O servidor não respondeu a tempo. Tente novamente.' },
		fatal: { title: 'Serviço interrompido', text: 'O banco de dados foi encerrado de forma inesperada.', content: 'Código: DB-5001' },
		confirm: {
			title: 'Remover o registro?', text: 'Esta ação não pode ser desfeita.',
			onconfirm: function(){ _log('confirm: confirmado'); },
			oncancel: function(){ _log('confirm: cancelado'); }
		},
		banner: {
			title: 'Bem-vindo', text: 'O banner não tem botão padrão: declare os seus em menu.',
			menu: { comecar: { label: 'Começar', status: 'default' }, depois: { label: 'Depois' } }
		}
	};

	var _menu = {};
	for(var _type in _dialogs) _menu[_type] = { label: _type };

	ubuttons('dlg_buttons', {
		style: 'win7',
		menu: _menu,
		onclick: function(_nid, _type){
			var _config = stdlib.objcopy(_dialogs[_type]);
			_config.style = 'glass';
			_config.type = _type;
			_config.clear = true;		// fecha o dialogo anterior, se houver
			_log('aberto: ' + _type);
			udialog('dlg_style', _config);
		}
	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<div class="demo-card">
	<p class="demo-label">Abrir um diálogo do tipo</p>
	<div id="dlg_buttons"></div>
</div>
<div class="demo-output" id="dlg_log">Nenhum diálogo aberto.</div>

<!-- //@html-end -->
